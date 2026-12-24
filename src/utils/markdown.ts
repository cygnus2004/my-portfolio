import { marked } from "marked";
import DOMPurify from "dompurify";
import hljs from "highlight.js";

const renderer = new marked.Renderer();

renderer.code = function ({ text, lang }: { text: string; lang?: string }) {
  const language = lang && hljs.getLanguage(lang) ? lang : "plaintext";
  const highlighted = hljs.getLanguage(language)
    ? hljs.highlight(text, { language }).value
    : hljs.highlightAuto(text).value;

  return `<div class="code-block my-3 rounded border border-[#22463d] bg-[#010a0b] p-3 text-xs font-mono text-[#d0e6df] overflow-x-auto"><div class="text-[9px] uppercase tracking-wider text-[#57e0bb] mb-1.5 font-bold flex items-center justify-between"><span>${language}</span><span class="text-[#426e63]">ENCRYPTED_STREAM</span></div><pre><code>${highlighted}</code></pre></div>`;
};

marked.setOptions({
  renderer,
  gfm: true,
  breaks: true,
});

export function renderMarkdown(content: string): string {
  if (!content) return "";
  const raw = marked.parse(content) as string;
  return DOMPurify.sanitize(raw);
}
