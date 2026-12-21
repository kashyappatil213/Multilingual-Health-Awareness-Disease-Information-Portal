export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English', subLabel: 'Continue in English' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिंदी', subLabel: 'हिंदी में जारी रखें' },
  { code: 'mr', label: 'Marathi', nativeLabel: 'मराठी', subLabel: 'मराठीत पुढे जा' }
];

export const DEFAULT_LANGUAGE = 'en';

export const PLACEHOLDER_PATTERNS = [
  'example.com',
  'your-site',
  'your-domain',
  'placeholder',
  'changeme',
  'netlify-url',
  'vercel-url'
];

export function isLocalHostname(hostname = '') {
  const lower = hostname.toLowerCase();
  return (
    !lower ||
    lower === 'localhost' ||
    lower === '127.0.0.1' ||
    lower === '0.0.0.0' ||
    lower === '::1' ||
    lower.endsWith('.local') ||
    /^10\./.test(lower) ||
    /^192\.168\./.test(lower) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(lower)
  );
}

/**
 * Validates that a candidate QR destination URL is a real public HTTPS (or non-local) URL,
 * never localhost, an IP on a private LAN, or a placeholder string.
 */
export function validateProductionUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return { valid: false, reason: 'missing', normalized: '' };
  }

  const trimmed = rawUrl.trim().replace(/\/+$/, '');
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, reason: 'invalid', normalized: '' };
  }

  if (parsed.protocol !== 'https:') {
    return { valid: false, reason: 'https_required', normalized: '' };
  }

  if (isLocalHostname(parsed.hostname)) {
    return { valid: false, reason: 'localhost', normalized: '' };
  }

  const lowerFull = trimmed.toLowerCase();
  if (PLACEHOLDER_PATTERNS.some((pattern) => lowerFull.includes(pattern))) {
    return { valid: false, reason: 'placeholder', normalized: '' };
  }

  return { valid: true, reason: 'ok', normalized: parsed.origin };
}

/**
 * Returns the configured single permanent QR destination URL:
 * 1. Explicit VITE_PRODUCTION_URL build environment variable (if valid)
 * 2. Current browser origin when deployed on a real public HTTPS domain
 * 3. Otherwise empty (QR download remains locked until configured)
 */
export function getConfiguredProductionUrl() {
  const envUrl = import.meta.env.VITE_PRODUCTION_URL || '';
  if (envUrl.trim()) {
    const check = validateProductionUrl(envUrl);
    if (check.valid) {
      return { url: check.normalized, source: 'env', validation: check };
    }
    return { url: '', source: 'env', validation: check };
  }

  if (typeof window !== 'undefined') {
    const originCheck = validateProductionUrl(window.location.origin);
    if (originCheck.valid) {
      return { url: originCheck.normalized, source: 'origin', validation: originCheck };
    }
    return { url: '', source: 'local', validation: originCheck };
  }

  return { url: '', source: 'local', validation: { valid: false, reason: 'missing', normalized: '' } };
}
