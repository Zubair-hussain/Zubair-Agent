// Answers for the "website audit" chat on the Sightline site (sightaud.com).
//
// This only runs when the widget says it is open on an audit site (context "audit").
// Every other conversation, including the portfolio, never reaches this file.
//
// Everything stated here comes from Sightline's own README and website: nothing is
// invented. Where something is unknown (a price, a turnaround), the AI hands the
// question to Zubair instead of guessing.
import config from "../config.js";
import { extractSiteHost } from "../lib/sanitize.js";
import { normalize } from "./intentEngine.js";

const { productName: NAME, appUrl: APP, homeUrl: HOME, repoUrl: REPO } = config.audit;
const replyTime = () => config.chat.replyTimeLabel;

export const AUDIT_GREETING =
  `Hi! 👋 How can we audit your website?\n\nPaste your site address and I'll point you to the free ${NAME} audit, or tell me what you'd like checked: SEO, speed, security, accessibility or broken links.`;

const intro = () =>
  `Happy to help you audit your website. 🔎 ${NAME} is a free, open-source tool that checks:\n` +
  `• SEO and hreflang\n` +
  `• Broken links\n` +
  `• Website health: HTTPS, TLS and security headers\n` +
  `• Cloudflare and DNS\n` +
  `• Speed, Core Web Vitals and accessibility (in the desktop app)\n\n` +
  `Type your site address here, or open ${APP} and press **Audit**. No account needed.`;

const received = (host, online) =>
  `Got it: **${host}**. 🙌 Open ${APP}, paste the address and press **Audit**. It's free and needs no account. ` +
  `For speed, Core Web Vitals and accessibility scores, use the free desktop app from ${HOME}.\n\n` +
  `I've also sent **${host}** to **Zubair** in case you'd like help with the fixes. ` +
  (online ? `He's online now, so he may join this chat shortly.` : `He typically replies **${replyTime()}**.`) +
  `\n\nWhat matters most to you: SEO, speed, security or accessibility?`;

const noted = (host) =>
  `Noted, thanks. 👍 I've added that to your request for **${host}**, and **Zubair** will see it. Anything else you'd like checked?`;

const needsAddress = () =>
  `I'm not sure I caught that, but I can help with website audits. 🔎\n\nSend me your site address (for example **yourbusiness.com**), or ask what ${NAME} checks, whether it's free, or how to download it. You can also say **"talk to Zubair"** and I'll bring him into this chat.`;

// Topic → answer. First match wins, so the more specific topics come first.
const TOPICS = [
  {
    test: /\b(bug|bugs|crash\w*|glitch|not working|doesn t work|isn t working|broke|broken app)\b/,
    reply: () =>
      `Sorry about that. 🙏 Tell me what happened and which site address you were auditing, and I'll pass it to **Zubair**. You can also report it on GitHub: ${REPO}/issues`,
  },
  {
    test: /\b(memory|iphone|ipad|ios|safari|coverage|unused)\b/,
    reply: () =>
      `Memory-leak, iPhone and iPad (iOS Safari) and unused JavaScript/CSS coverage tests need a real browser engine, so they run in the free desktop app: ${HOME}`,
  },
  {
    test: /\b(secret|secrets|api key|api keys|token|tokens|credentials?|env|git history)\b/,
    reply: () =>
      `The exposed-secrets scanner looks for 51 kinds of API keys, tokens, private keys and database passwords in your page, scripts and public source maps, plus leaked .env and .git files. Start with an audit at ${APP}, or see ${REPO} for the command line.`,
  },
  {
    test: /\b(free|price|pricing|cost|how much|pay|paid|subscription|account|sign ?up|limits?|licen[sc]e|open source|mit)\b/,
    reply: () =>
      `${NAME} is free: it's open source (MIT licence) and needs no account. The public web version has a fair-use hourly limit. Run an audit now at ${APP}.`,
  },
  {
    test: /\b(download|install|desktop|windows|macos|mac|macbook|linux|dmg|exe)\b/,
    reply: () =>
      `The desktop app runs every audit and works on Windows 10/11, macOS 11+ (Apple Silicon and Intel) and Linux. Use the download buttons on ${HOME}.\n\nThe web version at ${APP} needs no install and runs the server-side audits: SEO, broken links, hreflang, website health and Cloudflare & DNS.`,
  },
  {
    test: /\b(cli|command line|ci|pipeline|pipelines|github actions|terminal)\b/,
    reply: () =>
      `There's a command-line tool for CI pipelines. For example \`sightline https://your-site.com --fail-under 80 --html report.html\` fails the build when the overall score drops below 80 and writes an HTML report. Setup and a GitHub Actions example: ${REPO}`,
  },
  {
    test: /\b(mcp|cursor|vs code|vscode|ai assistant|ai assistants|ai app|ai apps|ai editor)\b/,
    reply: () =>
      `${NAME} includes an MCP server, so AI assistants and code editors such as Cursor and VS Code can run audits for you. In the desktop app, open **Settings → Connect AI apps** and copy the snippet into your AI app's MCP configuration. Details: ${REPO}`,
  },
  {
    test: /\b(report|reports|pdf|export|client report|branded|white label)\b/,
    reply: () =>
      `Reports export as PDF, HTML or JSON. By default they're styled like the audited website (its colours, fonts and logo) and include a score summary with "Fix these first", desktop and iPhone screenshots, every finding and a launch-day test plan.`,
  },
  {
    test: /\b(speed|slow|fast|performance|lighthouse|core web vitals|vitals|lcp|cls|tbt|ttfb|pagespeed|page speed|load time)\b/,
    reply: () =>
      `Speed checks (Lighthouse-style scores, Core Web Vitals such as LCP, CLS and TBT, page weight and unused code) need a real browser engine, so they run in the free desktop app: ${HOME}. The scores use Lighthouse's published curves, so expect close numbers rather than identical ones.`,
  },
  {
    test: /\b(accessib\w*|axe|wcag|a11y|screen reader)\b/,
    reply: () =>
      `Accessibility is checked with the axe-core engine as part of the Lighthouse-style scores in the free desktop app (${HOME}). The free web version at ${APP} also covers accessibility basics in its website-health audit.`,
  },
  {
    test: /\b(localhost|staging|logged in|login|behind a login|password protected)\b/,
    reply: () => `Localhost and staging sites can be audited in the desktop app. Pages behind a login are on the roadmap.`,
  },
  {
    test: /\b(broken links?|links?|404|redirects?)\b/,
    reply: () =>
      `The broken-link check tests every link for 404 and 5xx errors, redirect chains, empty and javascript: links, missing link text and unsafe target=_blank. It runs free in the web version: ${APP}`,
  },
  {
    test: /\b(security|secure|https|ssl|tls|hsts|headers?|csp|cloudflare|dns|dmarc|spf)\b/,
    reply: () =>
      `The website-health audit covers HTTPS, TLS expiry and version, HSTS, CSP, clickjacking protection, cookies, compression, caching, HTTP/3 and mixed content. The Cloudflare & DNS audit adds proxy detection, DNSSEC, CAA, SPF and DMARC. Both run free in the web version: ${APP}`,
  },
  {
    test: /\b(seo|rank\w*|sitemap|robots|canonical|meta|hreflang|schema|structured data|indexing|google|traffic)\b/,
    reply: () =>
      `The SEO audit checks titles, meta descriptions, headings, canonical tags, robots.txt, noindex, your XML sitemap, JSON-LD, Open Graph and duplicate titles across a crawl. The hreflang audit verifies language codes, x-default and return tags. Both run free in the web version: ${APP}`,
  },
  {
    test: /\b(fix|fixes|help me|hire|consult\w*|developer|agency|expert|implement)\b/,
    reply: () =>
      `${NAME} tells you what's wrong, why it matters and how to fix it. If you'd like a hand making the fixes, say **"talk to Zubair"** and I'll bring him into this chat.`,
  },
];

/**
 * @param {string} message  already-sanitised visitor text
 * @param {{ intent?: string, adminOnline?: boolean, auditUrl?: string }} state
 * @returns {{ reply: string, auditUrl?: string }}
 */
export const auditReply = (message, { intent, adminOnline, auditUrl } = {}) => {
  const host = extractSiteHost(message);
  if (host) return { reply: received(host, Boolean(adminOnline)), auditUrl: host };

  const text = normalize(message);
  for (const topic of TOPICS) if (topic.test.test(text)) return { reply: topic.reply() };

  if (intent === "greeting") return { reply: AUDIT_GREETING };
  if (/\b(what|how|tell me|about|do|does|can)\b/.test(text) && !auditUrl) return { reply: intro() };
  return { reply: auditUrl ? noted(auditUrl) : needsAddress() };
};
