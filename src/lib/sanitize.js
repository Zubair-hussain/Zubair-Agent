// Input hygiene helpers. Chat text is stored as plain text and ALWAYS rendered
// as text by the clients (never innerHTML); these helpers add defence in depth.

/** Strip control characters (keeps \n and \t), trim, and cap the length. */
export const cleanText = (value, maxLength) => {
  if (typeof value !== "string") return "";
  return value
    // eslint-disable-next-line no-control-regex
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮⁦-⁩]/g, "")
    .replace(/\r\n?/g, "\n")
    .replace(/\n{4,}/g, "\n\n\n")
    .trim()
    .slice(0, maxLength);
};

/** Single-line variant — also blocks e-mail header injection (no CR/LF). */
export const cleanLine = (value, maxLength) => cleanText(value, maxLength).replace(/\s+/g, " ");

export const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const EMAIL_RE = /^[a-z0-9._%+-]{1,64}@[a-z0-9-]+(\.[a-z0-9-]+)+$/i;
export const isEmail = (value) => typeof value === "string" && value.length <= 160 && EMAIL_RE.test(value);

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
export const isUuid = (value) => typeof value === "string" && UUID_RE.test(value);

// Which kind of page the chat widget is open on. Only these values are accepted;
// anything else is stored as "" so a visitor can't inject arbitrary labels.
const CONTEXTS = new Set(["audit", "fenvyr", "general"]);
export const cleanContext = (value) => {
  const c = cleanLine(value, 24).toLowerCase();
  return CONTEXTS.has(c) ? c : "";
};

// Endings that are files, not websites ("app.js", "report.pdf", "index.html").
const FILE_ENDINGS = new Set([
  "js", "mjs", "cjs", "ts", "tsx", "jsx", "json", "css", "html", "htm", "php", "py", "md", "txt",
  "png", "jpg", "jpeg", "gif", "svg", "webp", "pdf", "zip", "exe", "mp4", "mp3", "doc", "docx",
  "xls", "xlsx", "csv", "yml", "yaml", "xml", "log", "sh", "rb", "sql", "env", "lock",
]);

const SITE_RE =
  /(?<![@\w.\-])(?:https?:\/\/)?(?:www\.)?((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24})(?![\w@-])/gi;

/**
 * First website address found in free text, reduced to a bare host
 * ("https://www.Example.com/shop?x=1" becomes "example.com"). Email addresses,
 * file names and IP addresses are ignored. The host is only ever displayed and
 * never fetched, so there is no request the visitor can aim at our network.
 */
export const extractSiteHost = (text) => {
  if (typeof text !== "string") return "";
  for (const match of text.slice(0, 2000).matchAll(SITE_RE)) {
    const host = match[1].toLowerCase();
    const tld = host.slice(host.lastIndexOf(".") + 1);
    if (host.length <= 253 && !FILE_ENDINGS.has(tld)) return host;
  }
  return "";
};
