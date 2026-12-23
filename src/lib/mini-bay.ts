export type MiniBayAction = { label: string; href: string }
export type MiniBayAnswer = { text: string; actions: MiniBayAction[]; source: 'guide' | 'ai' }
const scan = { label: 'Start a LawnBrain scan', href: '/scan' }
const guide = { label: 'Read LawnGuide', href: '/lawn-guide' }
const calculator = { label: 'Open treatment calculator', href: '/lawn-calculator' }
const quote = { label: 'Request a free quote', href: '/#contact' }
const packages = { label: 'Compare maintenance packages', href: '/#packages' }
const products = { label: 'Explore products', href: '/#products' }
const academy = { label: 'Visit Lawn Lad Academy', href: 'https://academy.lawnladco.com.au' }
const answer = (text: string, actions: MiniBayAction[] = []): MiniBayAnswer => ({ text, actions, source: 'guide' })
export const opening = answer("G'day! I'm LawnBay, your virtual lawn care mate from Lawn Lad Co. Ask me about your lawn or choose a shortcut below. Let's get your lawn looking its best!")
export const suggestions = [
  'What’s wrong with my lawn?',
  'Get a quote',
  'Compare lawn care packages',
  'Calculate treatment quantities',
  'Lawn care tips',
]
export function miniBayGuide(input: string): MiniBayAnswer | undefined {
  const q = input.toLowerCase().trim()
  if (/\b(poison|poisoned|swallowed|ingest|eye exposure|chemical burn|emergency)\b/.test(q)) return answer('If a person or animal may have been exposed to a lawn chemical, stop using it and follow the emergency instructions on the product label. Contact emergency services or a medical or veterinary professional as appropriate. I cannot give medical advice.')
  if (/\b(calculat|quantity|quantities|application rate|mixing rate|spray rate|how much (fertili[sz]er|herbicide|insecticide)|dose|dosage|millilit|gram[s]? per|square met|m²)\b/.test(q) || /calculat/.test(q)) return answer('Our calculator works with your measured lawn area and the application rate printed on the current Australian product label. Enter the label rate and correct units; never guess a rate or exceed it. It also lets you build a non-binding treatment estimate.', [calculator, quote])
  if (/\b(chemical|pesticide|insecticide|herbicide|acelepryn|zeus|weedkiller|spray|mix|grubs?|fungicide|mushrooms?|fertili[sz]er|fertili[sz]e[ds]?|fertili[sz]ing|weeds?|pests?|bugs?)\b/.test(q)) return answer('The right treatment depends on your turf type and the actual cause of the problem. Identify it before treating, check the current Australian product label for suitability, restrictions and safety directions, and use the calculator only with the label rate. Never improvise chemical mixes or rates.', [scan, calculator, quote])
  if (/\b(quote|book|booking|price|prices|cost|pricing|payment|invoice|availability|schedule)\b/.test(q)) return answer('Happy to help! Lawn Lad Co. handles local mowing, lawn care and renovations. The cost depends on the lawn size, condition and work required, so use the quote form to send your details to the team. They will confirm pricing and availability personally.', [quote, packages])
  if (/\b(package|packages|essential|premium|plus|maintenance)\b/.test(q)) return answer('Essential covers regular mowing and tidying; Plus adds ongoing lawn-care support; Premium is the most comprehensive maintenance and treatment program. Compare the current options on the website and ask the team for a confirmed quote for your property.', [packages, quote])
  if (/\b(lawnbrain|scan|photo|photos|diagnos|identify|brown|patch|patches|yellow|dying|disease|wrong|unhealthy|bare|grass type)\b/.test(q)) return answer('Let’s work out what is happening before spending money on treatments. Check for dry or waterlogged soil, damaged roots, shade, recent mowing and changes in the affected area. LawnBrain can help assess photos and suggest next steps; it is not a substitute for a site inspection.', [scan, guide, quote])
  if (/\b(academy|course|courses|training|learn|certificate)\b/.test(q)) return answer('Lawn Lad Academy teaches practical lawn care. Start with the free LawnGuide or explore the Academy for structured lessons and activities.', [academy, guide])
  if (/\b(shop|product|products|lawnfuel|buy|stock|delivery)\b/.test(q)) return answer('The Lawn Lad product range is in development. View the website for the currently advertised range and the existing shop; I can’t promise that a product is in stock or suitable for your lawn.', [products, {label:'Visit the shop',href:'/shop'}, scan])
  if (/\b(robot|robotic|lawnbot)\b/.test(q)) return answer('LawnBot is Lawn Lad Co.’s planned robotic mowing service. Check the LawnBot page for the latest information.', [{label:'Explore LawnBot',href:'/lawnbot'}])
  if (/\b(league|rating|score|competition)\b/.test(q)) return answer('Lawn League helps you track improvement and compare your Lawn Rating. Visit the dedicated page to explore it.', [{label:'Explore Lawn League',href:'/lawn-league'}])
  if (/\b(where|area|suburb|servic(e|es)|bargara|innes park|bundaberg|headlands)\b/.test(q)) return answer('Lawn Lad Co. provides lawn maintenance, lawn care and renovation services across Innes Park, Bargara, Headlands and the wider local Bundaberg area. The team can confirm your address and availability.', [quote, packages])
  if (/\b(mow|mowing|blade|blades|stripes|cut|cutting|height)\b/.test(q)) return answer('For routine mowing, keep blades sharp, mow dry grass when practical and avoid taking off more than about a third of the leaf. Match your height to your grass type and raise it during heat stress.', [guide, quote])
  if (/\b(water|watering|irrigation|dry|drought|rain|summer)\b/.test(q)) return answer('Check soil moisture before watering. Established lawns generally benefit from watering that reaches the root zone rather than frequent shallow sprinkles. Water early when needed, and adjust to rainfall, drainage and local restrictions.', [guide, scan])
  if (/\b(renovat(?:e|es|ed|ing|ion|ions)|dethatch(?:ing|ed)?|scarif(?:y|ies|ied|ying|ication)|aerat(?:e|es|ed|ing|ion)|topdress(?:ing|ed)?|compaction)\b/.test(q)) return answer('Only renovate for a diagnosed issue. Aeration, scarifying and topdressing suit different conditions; major work is usually best timed for active healthy growth and suitable weather. Let us tailor a renovation plan to your turf.', [guide, quote])
  if (/\b(tip|tips|guide|care|routine|seasonal)\b/.test(q)) return answer('Start with the basics: identify and measure your turf, mow with sharp blades, check soil moisture, and photograph changes before treating. The free LawnGuide covers the fundamentals, while LawnBrain helps personalise your next steps.', [guide, scan])
  if (/^(hi|hello|hey|g'day|gday|thanks|thank you|who (are you|is lawnbay)|what is lawnbay)[?!. ]*$/.test(q)) return opening
  return undefined
}
export function fallbackAnswer(): MiniBayAnswer {
  return answer("I’m still learning! I can guide you to the right Lawn Lad resource, but I’m not confident enough to answer that one. Try the LawnGuide, start a scan, or ask our team.", [guide, scan, quote])
}
export function isPersonalDetails(text: string) {
  return /[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:\+?61|0)[\s().-]*[234578]\d(?:[\s().-]*\d){7}/i.test(text)
}
