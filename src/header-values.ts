import { HTTP, HTTPS, MEDIA_TYPE_PARAMETER_SEPARATOR, QUERY_PREFIX } from './constants.js'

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
