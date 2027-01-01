import { getEnv } from "#server/config";
import { getTimestamp } from "./date.js";
import path from "node:path";
import { inspect } from "node:util";

const RESET = "\x1b[0m";

const RED = "\x1b[31m";
const GREEN = "\x1b[32m";
const YELLOW = "\x1b[33m";
const BLUE = "\x1b[34m";
const MAGENTA = "\x1b[35m";
const CYAN = "\x1b[36m";
const GRAY = "\x1b[90m";

let debugEnabled = null;

function getCallerFile() {
  const stack = new Error().stack;
  if (!stack) return "unknown";

  const lines = stack.split("\n").slice(1);

  for (const line of lines) {
    const match = line.match(/at (?:.*?\s+\()?(.+?):(\d+):(\d+)\)?$/);

    if (!match) continue;

    const filePath = match[1];

    if (filePath.includes("/lib/logger.")) continue;

    if (filePath.startsWith("node:")) continue;

    return `${path.basename(filePath)}:${match[2]}`;
  }

  return "unknown";
}

function formatArgs(...args) {
  return args
    .map((arg) =>
      typeof arg === "string"
        ? arg
        : inspect(arg, { colors: false, depth: null }),
    )
    .join(" ");
}

function log(message, level) {
  // if the log level is debug
  if (level == "DEBUG") {
    // update debugEnabled value if its missing
    if (debugEnabled == null) {
      debugEnabled = getEnv("DEBUG");
    }

    // if debug is not true, do not log
    if (debugEnabled != true) {
      return;
    }
  }

  if (message == null || message === "") {
    console.log(); // empty line
    return;
  }

  const currentDate = Date.now();

  const timestamp = getTimestamp(currentDate);

  const caller = getCallerFile();

  const levelColour = {
    INFO: BLUE,
    WARN: YELLOW,
    ERROR: RED,
    CRITICAL: MAGENTA,
    DEBUG: GREEN,
  };

  const paddedLevel = level
    .padStart(level.length + Math.floor((10 - level.length) / 2))
    .padEnd(10, " ");

  console.log(
    `[${timestamp}${RESET}] [${levelColour[level]}${paddedLevel}${RESET}] [${CYAN}${caller}${RESET}]: ${message}`,
  );
}

export function println(...args) {
  log(formatArgs(...args), "INFO");
}

export function warnln(...args) {
  log(formatArgs(...args), "WARN");
}

export function criticalln(...args) {
  log(formatArgs(...args), "CRITICAL");
}

export function errorln(...args) {
  log(formatArgs(...args), "ERROR");
}

export function debugln(...args) {
  log(formatArgs(...args), "DEBUG");
}
