import {
  HTTP, HTTPS, MEDIA_TYPE_PARAMETER_SEPARATOR, QUERY_PREFIX, DOMAIN_SEPARATOR, IPV6_OPEN_BRACKET,
  HOST_PORT_SEPARATOR, METHOD, STATUS, PROTOCOL_SEPARATOR, MIN_STATUS_CODE, MAX_STATUS_CODE,
  REDIRECT_MESSAGE_PREFIX, DECIMAL_RADIX
} from './constants.js'

const QUOTED_ETAG_PREFIX = /^(W\/)?"/

const VALID_CONTENT_LENGTH = /^[ \t]*\d+[ \t]*$/

/**
 * @ensures implies(!contentType, result === '')
 * @ensures implies(contentType !== undefined, contentType.startsWith(result))
 * @ensures implies(contentType === 'text/html; charset=utf-8', result === 'text/html')
 */
export function getMediaType (contentType: string | undefined): string {
  if (!contentType) return ''
  const index = contentType.indexOf(MEDIA_TYPE_PARAMETER_SEPARATOR)
  return index === -1 ? contentType : contentType.slice(0, index)
}

/**
 * @ensures result === 'http' || result === 'https'
 * @ensures (result === 'https') === (normalized === 'https')
 */
export function forwardedProtocol (normalized: string | undefined): 'http' | 'https' {
  return normalized === HTTPS || normalized === HTTP ? normalized : HTTP
}

/**
 * @ensures (result === null) === (str === '')
 * @ensures implies(str !== '', result === '?' + str)
 */
export function searchValue (str: string): string | null {
  return str === '' ? null : `${QUERY_PREFIX}${str}`
}

/**
 * @ensures hostname.startsWith(result)
 * @ensures result.length === hostname.length - (hostname.endsWith('.') ? 1 : 0)
 */
export function normalizeDomain (hostname: string): string {
  return hostname.endsWith(DOMAIN_SEPARATOR) ? hostname.slice(0, -1) : hostname
}

/**
 * @requires domain.length > 0
 * @ensures implies(!domain.startsWith('['), result === domain)
 * @ensures implies(domain.startsWith('[') && domain.length >= 2, result.length === domain.length - 2)
 */
export function ipLiteral (domain: string): string {
  return domain[0] === IPV6_OPEN_BRACKET ? domain.slice(1, -1) : domain
}

/**
 * @ensures host.startsWith(result)
 * @ensures implies(!host.includes(':'), result === host)
 * @ensures implies(host === 'example.org:8080', result === 'example.org')
 */
export function hostWithoutPort (host: string): string {
  const port = host.indexOf(HOST_PORT_SEPARATOR)
  return port === -1 ? host : host.slice(0, port)
}

/** @ensures result === (method === 'GET' || method === 'HEAD') */
export function freshMethod (method: string): boolean {
  return method === METHOD.get || method === METHOD.head
}

/** @ensures result === ((status >= 200 && status < 300) || status === 304) */
export function freshStatus (status: number): boolean {
  return (status >= STATUS.ok && status < STATUS.multipleChoices) || status === STATUS.notModified
}

/**
 * @ensures result === protocol + '://' + host
 */
export function requestOrigin (protocol: string, host: string): string {
  return protocol + PROTOCOL_SEPARATOR + host
}

/** @ensures result === (code >= 100 && code <= 999) */
export function validStatus (code: number): boolean {
  return code >= MIN_STATUS_CODE && code <= MAX_STATUS_CODE
}

/**
 * @ensures implies(val.startsWith('"') || val.startsWith('W/"'), result === val)
 * @ensures implies(!val.startsWith('"') && !val.startsWith('W/"'), result === '"' + val + '"')
 */
export function formatETag (val: string): string {
  if (!QUOTED_ETAG_PREFIX.test(val)) val = `"${val}"`
  return val
}

/** @ensures result === 'Redirecting to ' + target + '.' */
export function redirectMessage (target: string): string {
  return `${REDIRECT_MESSAGE_PREFIX}${target}.`
}

/**
 * @ensures implies(len === '', result === undefined)
 * @ensures implies(len === '0', result !== undefined)
 * @ensures implies(len === '-1' || len === '1.5', result === undefined)
 */
export function parseContentLength (len: string): number | undefined {
  if (len === '') return
  return VALID_CONTENT_LENGTH.test(String(len)) ? Number.parseInt(len, DECIMAL_RADIX) : undefined
}
