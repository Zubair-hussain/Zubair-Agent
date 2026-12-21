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

// The npm package and the pages that describe it (sightaud.com/package and /news).
const PKG = "@zubair-hussain/sightline";
const VERSION = "1.1.2";
const NPX = `npx ${PKG} https://your-site.com`;
const ISSUES = `${REPO}/blob/main/docs/ISSUES.md`;
const page = (path) => `${HOME}${path}`;

export const AUDIT_GREETING =
  `Hi! 👋 How can we audit your website?\n\nPaste your site address and I'll point you to the free ${NAME} audit, or tell me what you'd like checked: SEO, speed, security, accessibility or broken links.`;

const intro = () =>
  `Happy to help you audit your website. 🔎 ${NAME} is a free, open-source tool that checks:\n` +
  `• SEO and hreflang\n` +
  `• Broken links\n` +
  `• Website health: HTTPS, TLS and security headers\n` +
  `• Cloudflare and DNS\n` +
  `• Speed, Core Web Vitals and accessibility (in the desktop app)\n` +
  `• Low-value "AI slop" content\n\n` +
  `Type your site address here, or open ${APP} and press **Audit**. No account needed. ` +
  `Developers can also run it from the terminal with \`${NPX}\`.`;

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
    // Before "bug" and "report": someone asking where to report a problem, not about PDF reports.
    test: /\b(report (a |an |the )?(problem|issue|bug)s?|open (a |an )?issue|github issues?|known (problems|issues)|issue index|feature requests?|suggest a feature|request a feature)\b/,
    reply: () =>
      `Thanks for helping. 🙏 ${NAME} is an early release, so reports really help. Check the list of known problems first: ${ISSUES}\n\n` +
      `If yours is already there, add a 👍 to it. If not, open a new issue at ${REPO}/issues/new/choose (there's a form for npm package problems, bugs, wrong results and feature ideas). You can also tell me here and I'll pass it to **Zubair**.`,
  },
  {
    test: /\b(bug|bugs|crash\w*|glitch|not working|doesn t work|isn t working|broke|broken app)\b/,
    reply: () =>
      `Sorry about that. 🙏 Tell me what happened and which site address you were auditing, and I'll pass it to **Zubair**. You can also report it on GitHub: ${REPO}/issues (known problems and workarounds: ${ISSUES})`,
  },
  {
    // Before "report": the weekly email is not a report export.
    test: /\b(weekly|every week|each week|email reports?|report by email|scheduled|schedule|monitor\w*|track\w* my site)\b/,
    reply: () =>
      `The free **weekly report** audits your site every week and emails you the results. You choose the weekday and the time; the time is rounded to the nearest hour in your time zone (5:20 becomes 5:00, 5:40 becomes 6:00). Sign up at ${page("/weekly-report")}`,
  },
  {
    // Before "memory": the unused code finder reads source code; browser coverage is the desktop app.
    test: /\b(unused|dead code|never used|unused code finder)\b/,
    reply: () =>
      `The **unused code finder** reads your source code and lists what's written but never used: functions, variables, exports, classes and CSS in TypeScript, JavaScript, Rust, Java and CSS, with the file and line of each. Run \`npx ${PKG} unused ./src\`. A name used even once anywhere is not reported, so treat the list as a starting point and check before you delete.\n\n` +
      `Unused JavaScript and CSS *on a live page* (browser coverage) is a separate test in the free desktop app: ${HOME}`,
  },
  {
    test: /\b(memory|iphone|ipad|ios|safari|coverage)\b/,
    reply: () =>
      `Memory-leak, iPhone and iPad (iOS Safari) and unused JavaScript/CSS coverage tests need a real browser engine, so they run in the free desktop app: ${HOME}`,
  },
  {
    test: /\b(secret|secrets|api key|api keys|token|tokens|credentials?|env|git history)\b/,
    reply: () =>
      `The exposed-secrets scanner looks for 51 kinds of API keys, tokens, private keys and database passwords in your page, scripts and public source maps, plus leaked .env and .git files. Start with an audit at ${APP}, or from the terminal: \`${NPX}\`.`,
  },
  {
    test: /\b(mcp|cursor|vs code|vscode|claude|windsurf|ai assistant|ai assistants|ai app|ai apps|ai editor|ai editors)\b/,
    reply: () =>
      `${NAME} includes an MCP server with 14 tools, so AI editors such as Cursor, VS Code and Claude can run audits for you. Add \`npx -y --package=${PKG} sightline-mcp\` to your AI app's MCP settings; copy-ready settings are on ${page("/package")}. The desktop app also has **Settings → Connect AI apps**.`,
  },
  {
    test: /\b(npm|npx|node|package|packages|cli install|install the cli|terminal install)\b/,
    reply: () =>
      `Yes, ${NAME} is on npm as **${PKG}** (version ${VERSION}), free and MIT-licensed. Run an audit with nothing to install:\n\`${NPX}\`\n\n` +
      `Or install it once with \`npm install -g ${PKG}\` and run \`sightline https://your-site.com\`. It needs Node.js 20 or later. Every feature is explained on ${page("/news")} and the setup is on ${page("/package")}.\n\n` +
      `It's an early release, so if something doesn't work, please tell me or check ${ISSUES}.`,
  },
  {
    test: /\b(version|latest|what s new|whats new|what is new|new features?|changelog|release|releases|updates)\b/,
    reply: () =>
      `The latest version is **${VERSION}**. New recently: the npm package, the unused code finder, the "AI slop" content check, a LinkedIn preview and "built with" detection in the Open Graph checker, and a weekly report on the day and time you choose. Read about them on ${page("/news")}, or see the changelog in ${REPO}`,
  },
  {
    test: /\b(ai slop|slop|ai content|ai generated|ai written|chatgpt content|thin content|low quality content|low value content|content quality|helpful content)\b/,
    reply: () =>
      `The **AI slop check** flags the habits of low-effort, mass-produced content that search engines push down: stock phrases like "unlock the power of", flat sentence rhythm, no numbers, names or first-hand detail, generic headings, no author or sources, and heavy ads. It shows the phrases it found and how to fix them.\n\n` +
      `It doesn't claim to detect who wrote a page, so treat the score as an estimate. It runs as part of the SEO audit at ${APP}, or with \`${NPX}\`.`,
  },
  {
    test: /\b(open graph|og|og image|og tags?|social preview|share preview|link preview|linkedin|facebook preview|twitter card|x card|wordpress|wp theme|theme|built with|tech stack|stack|cms|shopify|wix|webflow|squarespace)\b/,
    reply: () =>
      `The free **Open Graph checker** shows how a link looks when shared on LinkedIn, Facebook and X, and checks the title, description, image size (1200×630), alt text and twitter:card. It also shows what the site is built with: the platform, WordPress theme and version, page builders and plugins. Try it at ${page("/tools/og-checker")}`,
  },
  {
    test: /\b(sitemap generator|generate (a |my )?sitemap|create (a |my )?sitemap|make (a |my )?sitemap|build (a |my )?sitemap|sitemap tool)\b/,
    reply: () =>
      `The free **sitemap generator** crawls your domain, shows its structure and writes a sitemap.xml you can download, with setup steps for your platform. Try it at ${page("/tools/sitemap-generator")}. (The SEO audit also checks an existing sitemap.)`,
  },
  {
    test: /\b(ranking intelligence|impressions?|impression check|search lab)\b/,
    reply: () =>
      `Two free beta tools help with search visibility: **Ranking Intelligence** (${page("/tools/ranking-intelligence")}) and the **Impression check** (${page("/tools/search-lab")}). They're in beta, so results may change as they improve.`,
  },
  {
    test: /\b(free tools?|other tools|which tools|what tools|tools)\b/,
    reply: () =>
      `Free tools on ${HOME}, no account needed:\n` +
      `• Website audit: ${APP}\n` +
      `• Open Graph checker: ${page("/tools/og-checker")}\n` +
      `• Sitemap generator: ${page("/tools/sitemap-generator")}\n` +
      `• Weekly report by email: ${page("/weekly-report")}\n` +
      `• Ranking Intelligence and Impression check (beta): ${page("/tools/ranking-intelligence")}\n` +
      `• Command line and MCP server on npm: ${page("/package")}`,
  },
  {
    test: /\b(free|price|pricing|cost|how much|pay|paid|subscription|account|sign ?up|limits?|licen[sc]e|open source|mit)\b/,
    reply: () =>
      `${NAME} is free: it's open source (MIT licence) and needs no account. The public web version has a fair-use hourly limit, and the npm package and desktop app have none. Run an audit now at ${APP}.`,
  },
  {
    test: /\b(download|install|desktop|windows|macos|mac|macbook|linux|dmg|exe)\b/,
    reply: () =>
      `The desktop app runs every audit and works on Windows 10/11, macOS 11+ (Apple Silicon and Intel) and Linux. Use the download buttons on ${HOME}.\n\nThe web version at ${APP} needs no install and runs the server-side audits: SEO, broken links, hreflang, website health and Cloudflare & DNS. Developers can use the npm package: \`${NPX}\`.`,
  },
  {
    test: /\b(cli|command line|ci|pipeline|pipelines|github actions|gitlab|terminal)\b/,
    reply: () =>
      `Run it from the terminal or CI with npm: \`${NPX} --fail-under 80 --html report.html\` fails the build when the overall score drops below 80 and writes an HTML report. In GitHub Actions, add \`actions/setup-node\` with Node.js 20, then that one line. Details: ${page("/package")} and ${REPO}`,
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
