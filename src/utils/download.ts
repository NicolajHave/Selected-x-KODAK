/** Trigger a browser download of bytes. */
export function downloadBytes(bytes: Uint8Array, filename: string, type: string) {
  const blob = new Blob([bytes as BlobPart], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/* Letters that don't decompose into a base letter + accent. */
const SPELLED: Record<string, string> = { æ: 'ae', ø: 'oe', å: 'aa', ß: 'ss', Æ: 'Ae', Ø: 'Oe', Å: 'Aa' };

/** File-system-safe slug for file names. */
export function fileSlug(s: string): string {
  return s
    .replace(/[æøåßÆØÅ]/g, (c) => SPELLED[c])
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();
}
