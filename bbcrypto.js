// AES-128-ECB for single 16-byte blocks using only WebCrypto (which has no ECB mode).
// Encrypt: AES-CBC with a zero IV; the first output block equals ECB(block).
// Decrypt: append C2 = ECB(pad ^ C) so the CBC padding check passes; the plaintext is then ECB^-1(C).
const KEY_HEX = "34522a5b7a6e492c08090a9d8d2a23f8"; // published BrandBase key
const IV0 = new Uint8Array(16);
let keyPromise;

export const hex = (b) => [...b].map((x) => x.toString(16).padStart(2, "0")).join(" ");
export const unhex = (s) => {
  const clean = s.replace(/[^0-9a-f]/gi, "");
  if (clean.length % 2) throw new Error("odd hex length");
  return new Uint8Array(clean.match(/../g)?.map((h) => parseInt(h, 16)) ?? []);
};

const key = () =>
  (keyPromise ??= crypto.subtle.importKey("raw", unhex(KEY_HEX), { name: "AES-CBC" }, false, ["encrypt", "decrypt"]));

export async function ecbEncrypt(block) {
  const out = await crypto.subtle.encrypt({ name: "AES-CBC", iv: IV0 }, await key(), block);
  return new Uint8Array(out).slice(0, 16);
}

export async function ecbDecrypt(block) {
  const c2 = await ecbEncrypt(block.map((b) => b ^ 16));
  const ct = new Uint8Array(32);
  ct.set(block);
  ct.set(c2, 16);
  return new Uint8Array(await crypto.subtle.decrypt({ name: "AES-CBC", iv: IV0 }, await key(), ct));
}

// Clear-text control frame: 00 'C' 'T' 'L' fwd back left right lights(0=on) speed, zero padded to 16.
export function ctlPlain({ fwd = false, back = false, left = false, right = false, lightsOn = false, speed = 80 }) {
  if (fwd && back) back = false;
  if (left && right) left = right = false;
  const p = new Uint8Array(16);
  p.set([0, 0x43, 0x54, 0x4c, +fwd, +back, +left, +right, lightsOn ? 0 : 1, Math.max(0, Math.min(255, speed | 0))]);
  return p;
}
