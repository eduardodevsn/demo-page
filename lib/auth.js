import crypto from 'crypto'
import { serialize, parse } from 'cookie'

const COOKIE_NAME = 'tc_session'
const SECRET = process.env.ADMIN_SESSION_SECRET || 'tutto-calcio-dev-secret-change-me'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'tuttocalcio2026'
const MAX_AGE = 60 * 60 * 8 // 8 horas

function sign(value) {
  const hmac = crypto.createHmac('sha256', SECRET).update(value).digest('hex')
  return `${value}.${hmac}`
}

function verify(signed) {
  if (!signed) return false
  const [value, hmac] = signed.split('.')
  if (!value || !hmac) return false
  const expected = crypto.createHmac('sha256', SECRET).update(value).digest('hex')
  try {
    return crypto.timingSafeEqual(Buffer.from(hmac), Buffer.from(expected)) && Number(value) > Date.now()
  } catch {
    return false
  }
}

export function checkPassword(password) {
  return password === ADMIN_PASSWORD
}

export function createSessionCookie() {
  const expires = Date.now() + MAX_AGE * 1000
  const token = sign(String(expires))
  return serialize(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: MAX_AGE,
  })
}

export function clearSessionCookie() {
  return serialize(COOKIE_NAME, '', {
    httpOnly: true,
    path: '/',
    maxAge: 0,
  })
}

export function isAuthenticated(req) {
  const cookies = parse(req.headers.cookie || '')
  return verify(cookies[COOKIE_NAME])
}
