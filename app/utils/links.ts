// QuiroFlow's own booking page: the "Quiroflow" clinic in the product,
// service "Demo de QuiroFlow" (a 30-minute video call with Raúl). It replaced
// the Google Calendar schedule so demos land in our own diary, with the
// confirmation, reminders and video link the product sends any patient.
// `type` opens the page on that service. Update here if the service is ever
// recreated with a new id.
export const BOOKING_URL = 'https://quiroflow.app.quiroflow.com/?type=28b8e6ca-2554-4c72-b0ab-e3549665acab'

// Self-service sign-up in the product itself. Every button that promises a
// 15-day trial points here; every button that promises a conversation points
// at BOOKING_URL. The two used to share one button labelled "Empezar prueba
// de 30 días" that opened the demo calendar -- which burned exactly the
// self-serve visitor who is cheapest to acquire.
export const SIGNUP_URL = 'https://app.quiroflow.com/signup'

// 60-90s product walkthrough. Empty until the video exists: VideoSection
// renders nothing in a production build while this is blank (and a marked
// placeholder in dev), so shipping the site before the recording is done
// never puts a "coming soon" box in front of a visitor. Set this to the
// embed URL (YouTube/Vimeo player URL, not the watch page) to switch it on.
export const PRODUCT_VIDEO_URL = ''

// The home's own walkthrough (HsVideo): a file under public/, not an embed,
// so it plays without a third-party player or its cookies. Empty until the
// video exists; the section renders nothing meanwhile. Set it to the .mp4
// (a .webm of the same name beside it is offered first).
export const HOME_VIDEO_URL = '/video/quiroflow-dia.mp4'
// The still shown before it plays.
export const HOME_VIDEO_POSTER = '/video/quiroflow-dia.jpg'

// How a clinic connects QuiroFlow to Claude (or any MCP assistant): the
// developer portal's guide, which also links the privacy terms. The directory
// listing itself is claude.ai/directory/connectors/quiroflow.
export const AI_ASSISTANTS_DOCS_URL = 'https://developers.quiroflow.com/ai-assistants'

// The help centre. It exists in Spanish and English; French readers get the
// English one, and the link says so.
export const helpUrl = (locale: string) => `https://learn.quiroflow.com/${locale === 'es' ? 'es/' : ''}`
