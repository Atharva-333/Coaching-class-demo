import emailjs from '@emailjs/browser'

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export function isEmailConfigured() {
  return Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)
}

export async function sendDemoRequest(data) {
  if (!isEmailConfigured()) {
    throw new Error('EmailJS is not configured. Add VITE_EMAILJS_* keys to .env')
  }
  return emailjs.send(SERVICE_ID, TEMPLATE_ID, data, PUBLIC_KEY)
}
