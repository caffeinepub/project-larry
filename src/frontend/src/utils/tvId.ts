export function tvIdToString(tvId: Uint8Array): string {
  return Array.from(tvId)
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join(':')
    .toUpperCase();
}

export function stringToTvId(str: string): Uint8Array {
  const cleaned = str.replace(/[:-]/g, '');
  const bytes = new Uint8Array(cleaned.length / 2);
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(cleaned.substr(i * 2, 2), 16);
  }
  return bytes;
}
