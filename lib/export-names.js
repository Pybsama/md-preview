export function cleanExportName(filename) {
  // Skip invisible letters such as Hangul fillers. Keep marks with their
  // base so removing a symbol like ❤️ also drops its variation selector.
  const parts = String(filename).match(
    /(?!\p{Default_Ignorable_Code_Point})[\p{L}\p{N}]\p{M}*|[_\s.-]+/gu
  );
  return parts?.join('').trim() || 'export';
}

export function slugifyFilename(filename) {
  return slugifyTitle(filename.replace(/\.[^.]+$/, ''));
}

export function slugifyTitle(title) {
  const slug = cleanExportName(title.toLowerCase()).replaceAll('.', '').replace(/\s+/g, '-');
  // Keep the limit without cutting a supplementary character in half.
  return [...slug].slice(0, 50).join('') || 'export';
}
