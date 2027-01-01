import QRCode from "qrcode";
import { debugln } from "./logger";

export async function generateQRCode(toEncode) {
  if (toEncode == null || String(toEncode).trim().toLowerCase() == "") {
    debugln("Attempt to generate invalid QR code");
    return null;
  }

  return await QRCode.toDataURL(toEncode);
}
