import { bundledLanguages, codeToHtml } from "shiki";

// Posts arrive as two shapes: markdown run through `marked`, which emits
// <pre><code class="language-x">, and Quill HTML, which emits a bare
// <pre class="ql-syntax">. Both are matched here.
const PRE_BLOCK = /<pre([^>]*)>(?:\s*<code([^>]*)>)?([\s\S]*?)(?:<\/code>\s*)?<\/pre>/g;

// The code inside a <pre> is HTML-escaped; Shiki needs the original source.
// &amp; is decoded last so "&amp;lt;" doesn't turn into "<".
const ENTITIES: [RegExp, string][] = [
  [/&lt;/g, "<"],
  [/&gt;/g, ">"],
  [/&quot;/g, '"'],
  [/&#0?39;/g, "'"],
  [/&#x27;/gi, "'"],
  [/&nbsp;/g, " "],
  [/&amp;/g, "&"],
];

function decodeEntities(html: string): string {
  return ENTITIES.reduce((acc, [pattern, char]) => acc.replace(pattern, char), html);
}

// An unknown language makes Shiki throw, so anything not in the bundle falls
// back to unhighlighted plain text rather than taking the page down.
function detectLanguage(attrs: string): string {
  const match = /(?:language|lang)-([a-z0-9+#_-]+)/i.exec(attrs);
  const lang = match?.[1]?.toLowerCase();
  return lang && lang in bundledLanguages ? lang : "text";
}

/**
 * Replaces every <pre> block in a rendered post with Shiki-highlighted markup.
 * Emits both themes as CSS variables (--shiki-light / --shiki-dark) so the
 * existing .dark class switches them without a re-render — see blog-content.css.
 */
export async function highlightCodeBlocks(html: string): Promise<string> {
  // Array.from rather than spread: the project targets ES5, where iterating an
  // iterator needs downlevelIteration.
  const blocks = Array.from(html.matchAll(PRE_BLOCK));
  if (blocks.length === 0) return html;

  const highlighted = await Promise.all(
    blocks.map(async (block) => {
      const [, preAttrs = "", codeAttrs = "", body = ""] = block;
      const code = decodeEntities(body).replace(/\n+$/, "");

      try {
        return await codeToHtml(code, {
          lang: detectLanguage(`${codeAttrs} ${preAttrs}`),
          themes: { light: "github-light", dark: "github-dark" },
          defaultColor: false,
        });
      } catch {
        return block[0]; // keep the original block if highlighting fails
      }
    }),
  );

  let result = "";
  let cursor = 0;
  blocks.forEach((block, i) => {
    const start = block.index ?? 0;
    result += html.slice(cursor, start) + highlighted[i];
    cursor = start + block[0].length;
  });

  return result + html.slice(cursor);
}
