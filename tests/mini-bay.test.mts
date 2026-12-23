import assert from 'node:assert/strict'
import test from 'node:test'
import { miniBayGuide, fallbackAnswer, isPersonalDetails, opening } from '../src/lib/mini-bay.ts'
import handler, { config } from '../netlify/functions/mini-bay.mts'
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

test('LawnBay identity and everyday lawn-care wording', () => {
  assert.match(opening.text, /LawnBay/)
  assert.equal(miniBayGuide('Who is LawnBay?')?.text, opening.text)
  for (const q of ['How should I scarify my lawn?', 'How do I aerate my soil?', 'Do I need to dethatch my lawn?']) {
    assert(miniBayGuide(q)?.actions.some(a => a.href === '/lawn-guide'), q)
  }
  for (const q of ['How much should I fertilise my lawn?', 'How much fertilizer do I use?']) {
    assert(miniBayGuide(q)?.actions.some(a => a.href === '/lawn-calculator'), q)
  }
})
test('per-visitor rate-limit configuration survives bundling', () => {
  assert.deepEqual(config.rateLimit.aggregateBy, ['ip'])
  assert.equal(config.rateLimit.windowLimit, 8)
  assert.equal(config.rateLimit.windowSize, 60)
})
test('AI access is gated; authorised preview can return a mock model answer and recover from errors', async () => {
  const { createServer } = await import('node:http')
  let calls = 0
  let lastPayload: Record<string, unknown> = {}
  let fail = false
  const server = createServer(async (req, res) => {
    calls++
    let raw = ''
    for await (const chunk of req) raw += chunk
    lastPayload = JSON.parse(raw)
    res.setHeader('Content-Type', 'application/json')
    if (fail) { res.statusCode = 503; res.end(JSON.stringify({ error: { message: 'Simulated outage' } })); return }
    res.end(JSON.stringify({ id: 'resp_mock', object: 'response', status: 'completed', output: [{ type: 'message', id: 'msg_mock', role: 'assistant', status: 'completed', content: [{ type: 'output_text', text: 'Stolons are runners that spread across the ground.', annotations: [] }] }] }))
  })
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve))
  const { port } = server.address() as { port: number }
  const envKeys = ['OPENAI_BASE_URL', 'OPENAI_API_KEY', 'MINI_BAY_AI_ENABLED', 'MINI_BAY_AI_MODEL']
  const old = Object.fromEntries(envKeys.map(k => [k, process.env[k]]))
  Object.assign(process.env, { OPENAI_BASE_URL: `http://127.0.0.1:${port}/v1`, OPENAI_API_KEY: 'mock-test-key' })
  delete process.env.MINI_BAY_AI_ENABLED
  delete process.env.MINI_BAY_AI_MODEL
  const question = () => request(chat('What are stolons?'))
  const authorised = { deploy: { context: 'deploy-preview' }, user: { id: 'mock-team-user' } }
  try {
    assert.equal((await (await handler(question())).json()).source, 'guide')
    assert.equal((await (await handler(question(), { deploy: { context: 'deploy-preview' } })).json()).source, 'guide')
    assert.equal(calls, 0)
    const result = await (await handler(question(), authorised)).json()
    assert.equal(result.source, 'ai')
    assert.match(result.text, /Stolons/)
    assert.equal(calls, 1)
    assert.equal(lastPayload.store, false)
    assert.match(String(lastPayload.instructions), /You are LawnBay/)
    assert.equal((await handler(request(chat('example@example.com')), authorised)).status, 400)
    assert.equal(calls, 1)
    fail = true
    assert.equal((await (await handler(question(), authorised)).json()).source, 'guide')
    assert.equal(calls, 2)
  } finally {
    for (const k of envKeys) { if (old[k] === undefined) delete process.env[k]; else process.env[k] = old[k] }
    await new Promise<void>(resolve => server.close(() => resolve()))
  }
})
