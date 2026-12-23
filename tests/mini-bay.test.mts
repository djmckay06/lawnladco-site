import assert from 'node:assert/strict'
import test from 'node:test'
import { miniBayGuide, fallbackAnswer, isPersonalDetails } from '../src/lib/mini-bay.ts'
import handler from '../netlify/functions/mini-bay.mts'
function request(message: unknown, options: {method?: string; origin?: string; type?: string} = {}) {
  return new Request('https://example.test/api/mini-bay', {
    method: options.method || 'POST',
    headers: {'content-type': options.type || 'application/json', ...(options.origin ? {origin: options.origin} : {})},
    body: options.method === 'GET' ? undefined : JSON.stringify(message),
  })
}
const chat = (content: string) => ({ messages: [{ role:'user', content }] })
test('finds existing website resources', () => {
  for (const [question, path] of [
    ['Get a quote', '/#contact'], ['Compare lawn care packages', '/#packages'],
    ['What’s wrong with my lawn?', '/scan'], ['Calculate treatment quantities', '/lawn-calculator'],
    ['Lawn care tips', '/lawn-guide'], ['Academy courses', 'https://academy.lawnladco.com.au'],
    ['LawnBot robots', '/lawnbot'],
  ]) assert(miniBayGuide(question)?.actions.some(a => a.href === path), question)
})
test('chemical questions do not invent application rates', () => {
  const result = miniBayGuide('How much Acelepryn should I apply?')
  assert(result?.text.includes('label'))
  assert(!/\d+\s?(ml|g|kg|L)/i.test(result!.text))
  assert(result?.actions.some(a => a.href === '/lawn-calculator'))
})
test('chat privacy filter and unknown question fallback', () => {
  assert(isPersonalDetails('My email is person@example.com'))
  assert(isPersonalDetails('0412 345 678'))
  assert(!isPersonalDetails('300 square metres'))
  assert.equal(miniBayGuide('What is the capital of France?'), undefined)
  assert.equal(fallbackAnswer().source, 'guide')
})
test('API validates method, media type, origin, schema and private details', async () => {
  assert.equal((await handler(request(null,{method:'GET'}))).status,405)
  assert.equal((await handler(request(chat('Hello'),{type:'text/plain'}))).status,415)
  assert.equal((await handler(request(chat('Hello'),{origin:'https://bad.test'}))).status,403)
  assert.equal((await handler(request({messages:[{role:'system',content:'x'}]}))).status,400)
  assert.equal((await handler(request(chat('x'.repeat(501))))).status,400)
  assert.equal((await handler(request(chat('example@example.com')))).status,400)
})
test('API guide and AI-off fallback return usable non-cached replies', async () => {
  const response = await handler(request(chat('Get a quote')))
  assert.equal(response.status,200)
  assert.equal(response.headers.get('cache-control'),'no-store')
  assert((await response.json()).actions.some((a: {href:string})=>a.href==='/#contact'))
  const before = process.env.MINI_BAY_AI_ENABLED
  delete process.env.MINI_BAY_AI_ENABLED
  try {
    assert.equal((await (await handler(request(chat('Can you explain what stolons are?')))).json()).source, 'guide')
  } finally { if (before !== undefined) process.env.MINI_BAY_AI_ENABLED = before }
})
