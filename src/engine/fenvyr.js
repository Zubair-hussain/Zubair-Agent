// Answers for the chat on the Fenvyr website. Used only when the widget says
// data-context="fenvyr". Everything here comes from Fenvyr's README; anything
// else is handed to Zubair instead of guessed.
import { normalize } from "./intentEngine.js";

const SITE = "https://zubair-hussain.github.io/FENVYR/";
const DOCS = `${SITE}docs/`;
const REPO = "https://github.com/Zubair-hussain/FENVYR";

const about =
  `**Fenvyr** is a free, open-source coding assistant for Windows, macOS and Linux. It finds errors with your own compilers, ` +
  `repairs them with a model on your computer, and keeps a change only if the same check passes afterwards. Documentation: ${DOCS}`;

// First match wins.
const TOPICS = [
  [/\b(install\w*|download|set ?up|npm|windows|mac|macos|linux)\b/,
    `Install with one line.\nWindows (PowerShell): \`irm https://unpkg.com/fenvyr/install.ps1 | iex\`\nmacOS and Linux: \`curl -fsSL https://unpkg.com/fenvyr/install.sh | sh\`\nWith Node.js 18 or newer: \`npm install -g fenvyr\` then \`fenvyr setup\`.\nMore: ${DOCS}guides/`],
  [/\b(price|pricing|cost|free|pay|licen[cs]e)\b/,
    `Fenvyr is free and MIT licensed. No account, key or cloud service. Source: ${REPO}`],
  [/\b(offline|internet|privacy|private|my code|upload\w*|cloud)\b/,
    `Fenvyr sends your code nowhere and works without the internet after installation. Tools it starts for you, such as cargo, can still download your project's dependencies. (Messages in this chat do go to the chat server.)`],
  [/\b(memory|ram|disk|gpu|graphics|requirements?|computer do i need)\b/,
    `You need 8 GB of memory and 2 GB of disk space. Pictures, videos and chat need 16 GB of memory and 5.3 GB more disk. A graphics card is optional.`],
  [/\b(audit|sightaud|security|rules?)\b/,
    `\`/sightaud\` checks a project with 56 security rules and needs no model. A clean result does not prove a project is safe. Rules: ${DOCS}audit/`],
  [/\b(fix\w*|errors?|repair\w*|undo)\b/,
    `\`/errors\` finds errors, \`/fix\` repairs them, and \`/undo\` takes a change back. A fix that compiles can still be wrong, so read it first. Error guide: ${DOCS}errors/`],
  [/\b(commands?|options?|settings?|how (do i|to) use|docs?|documentation|tutorial)\b/,
    `Start with \`fenvyr path/to/your/project\`. Commands: ${DOCS}commands/ and settings: ${DOCS}settings/`],
  [/\b(languages?|rust|python|javascript|typescript|go|java|c\+\+)\b/,
    `Fenvyr works with Rust, Go, JavaScript, TypeScript, Python, C, C++ and Java, with different levels of checking: ${DOCS}languages/`],
  [/\b(bug|bugs|crash\w*|report|issue|not working|broken)\b/,
    `Sorry about that. Please open an issue at ${REPO}/issues, or say **"talk to Zubair"** and I'll bring him into this chat.`],
  [/\b(what is|who|about|fenvyr|hi|hello|hey)\b/, about],
];

export const fenvyrReply = (message) => {
  const text = normalize(message);
  const found = TOPICS.find(([test]) => test.test(text) || test.test(message.toLowerCase()));
  return found
    ? found[1]
    : `I'm not sure about that one. The documentation is at ${DOCS}, or say **"talk to Zubair"** and I'll bring him into this chat.`;
};
