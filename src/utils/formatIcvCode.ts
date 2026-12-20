export const formatIcvCode = (slug?: string, vaccineDate?: string): string => {
  if (!slug) return '';
  if (/^E\d{2}-\d{9}$/.test(slug)) {
    return slug;
  }

  let yearSuffix = new Date().getFullYear().toString().slice(-2);
  if (vaccineDate) {
    const parsed = new Date(vaccineDate);
    if (!Number.isNaN(parsed.getTime())) {
      yearSuffix = parsed.getFullYear().toString().slice(-2);
    }
  }

  // Deterministic 9-digit zero-padded code (00XXXXXXX) so legacy slugs always map consistently
  let hash = 2166136261;
  for (let i = 0; i < slug.length; i++) {
    hash ^= slug.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const numericPart = (100000 + (Math.abs(hash) % 9899999)).toString().padStart(9, '0');
  return `E${yearSuffix}-${numericPart}`;
};

export const encodeIcvToken = (slug: string): string => {
  return btoa(`${slug}.icv`);
};

export const decodeIcvToken = (token: string): string => {
  try {
    const decoded = atob(token.trim());
    return decoded.replace(/\.icv$/i, '');
  } catch {
    return token.trim();
  }
};

export const getPatientDetailPath = (slug: string): string => {
  return `/?t=${encodeIcvToken(slug)}`;
};

export const getPatientDetailUrl = (slug: string): string => {
  return `${window.location.origin}${getPatientDetailPath(slug)}`;
};
