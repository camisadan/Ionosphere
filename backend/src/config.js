const savedVariables = {};

export function init() {
  const env = process.env;

  savedVariables.DATABASE_URL = env.DATABASE_URL;
}

export function getEnv(key, defaultValue = null) {
  return savedVariables[key] ?? defaultValue;
}
