// UTF-8 safe fake encryption and decryption
export function encryptData(data) {
  const text = String(data);
  const utf8Bytes = new TextEncoder().encode(text + "_salt");
  const base64 = btoa(String.fromCharCode(...utf8Bytes));
  return base64;
}

export function decryptData(base64) {
  const binary = atob(base64);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  const decoded = new TextDecoder().decode(bytes);
  return decoded.replace("_salt", "");
}
