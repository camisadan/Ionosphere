export function getTimestamp(datestamp) {
    const date = new Date(datestamp ?? Date.now());

    const pad = String(n).padStart(2, "0");

    return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${String(date.getFullYear()).slice(-2)} ${pad(date.getHours())}:${pad(date.getMinutes())}.${pad(date.getSeconds())}`;
}
