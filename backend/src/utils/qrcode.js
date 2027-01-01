import QRCode from "qrcode";
import { warnln } from "./logger";

export async function generateQRCode(toEncode) {
  if (toEncode == null || String(toEncode).trim().toLowerCase() == "") {
    warnln("Attempt to generate invalid QR code");
    return null;
  }

  return await QRCode.toDataURL(toEncode);
}
