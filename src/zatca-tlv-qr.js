/**
 * Saudi ZATCA Phase-1 Simplified Tax Invoice TLV-Base64 QR Encoder (UTF-8 Safe)
 * Zero external dependencies. Live demo: https://dprime.org/docs/zatca-tlv-qr-code-open-source/
 */
export function encodeTlvField(tag, value) {
  const encoder = new TextEncoder();
  const valueBytes = encoder.encode(String(value));
  const field = new Uint8Array(2 + valueBytes.length);
  field[0] = tag;
  field[1] = valueBytes.length;
  field.set(valueBytes, 2);
  return field;
}

export function generateZatcaBase64({ sellerName, vatNumber, timestampIso, totalWithVat, vatAmount }) {
  const fields = [
    encodeTlvField(1, sellerName),
    encodeTlvField(2, vatNumber),
    encodeTlvField(3, timestampIso),
    encodeTlvField(4, Number(totalWithVat).toFixed(2)),
    encodeTlvField(5, Number(vatAmount).toFixed(2)),
  ];
  const totalLen = fields.reduce((acc, f) => acc + f.length, 0);
  const merged = new Uint8Array(totalLen);
  let offset = 0;
  for (const f of fields) {
    merged.set(f, offset);
    offset += f.length;
  }
  let binary = "";
  for (let i = 0; i < merged.length; i++) binary += String.fromCharCode(merged[i]);
  return btoa(binary);
}
