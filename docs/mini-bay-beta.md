# LawnBay Beta

LawnBay is a global, responsive chat guide on the Lawn Lad Co. website. The existing routes, quote form, LawnBrain link, calculator and automation sweep are unchanged.

## Behaviour
- Recognised questions use local, curated lawn guidance; this requires no model call.
- Unsupported questions use the Netlify serverless AI endpoint when enabled. Otherwise, or if it is unavailable, customers get a clear fallback and links to LawnGuide, LawnBrain and the quote form.
- The assistant gives general guidance, not diagnosis, chemical application rates, bookings, inventory promises or final prices. Treatment quantities are calculated only using the existing label-rate calculator.
- Chat history is kept in the current page session, not in a database. The last six messages can be sent to the AI endpoint. The UI discourages personal details and rejects email/phone patterns. No transcript is logged by our function. An AI provider processes model requests; do not enter sensitive information.
- No new Base44 integration or data collection; the existing LawnBrain /scan redirect is used.

## Deploy and review
The model uses Netlify AI Gateway through the OpenAI SDK (server only). In a team-login protected deploy preview, a verified Netlify team user can test AI when Gateway credentials are available. Public AI is OFF by default. After the owner approves ongoing AI credit usage, set `MINI_BAY_AI_ENABLED=true` in the Functions scope for production and redeploy. Optional `MINI_BAY_AI_MODEL` overrides the default verified gateway model. Leave this off if the team has not reviewed the credit budget. Rate limit is eight requests per minute per IP at the endpoint, with short request and output limits. Rate limiting is not a global spend cap; review team usage and configure Netlify billing limits before public AI rollout. Confirm the rate limit works on the actual deployment.

## Verify
Run `pnpm run build` and `node --test tests/mini-bay.test.mts` (Node 22+). On the deploy preview, test opening and closing the panel on desktop and mobile, then check all shortcut links, AI availability, error fallback, and the actual rate limit. Do not publish until the owner approves the preview.

## Voice dictation
The microphone uses browser speech recognition (including the WebKit-prefixed variant), set to Australian English. Customers must explicitly start it, grant access if prompted, and review/edit the transcript before sending. Audio is not sent to the LawnBay endpoint; browser speech recognition may use the browser vendor's remote service. Browsers without recognition can still use their keyboard dictation or type. Closing or resetting chat cancels recording; a second tap stops listening. No new AI or transcription service is configured by Lawn Lad Co. Test helper: `node --test tests/mini-bay-dictation.test.mts`.
