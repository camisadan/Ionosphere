const savedVariables = {};

function santize(value) {
  if (value === null || value === undefined) return null;

  const string = String(value).trim().toLowerCase();

  if (["true", "yes"].includes(string)) return true;
  if (["false", "no"].includes(string)) return false;

  if (string === "") return null;

  // convert valid numbers
  if (!isNaN(string) && string !== "") {
    return Number(string);
  }

  return value;
}

export function init() {
  const env = process.env;

  for (const [key, value] of Object.entries(env)) {
    savedVariables[key] = santize(value);
  }
}

export function getEnv(key, defaultValue = null) {
  return savedVariables[key] ?? defaultValue;
}
