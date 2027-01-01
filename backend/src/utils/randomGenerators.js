import crypto from "node:crypto";

export function randomString(length = 16, seed = null) {
  const random = seed
    ? crypto.createHash("sha256").update(seed).digest()
    : crypto.randomBytes(32);

  let result = "";

  while (result.length < length) {
    const hash = crypto
      .createHash("sha256")
      .update(random)
      .update(result)
      .digest("hex");

    result += hash;
  }

  return result.slice(0, length);
}
