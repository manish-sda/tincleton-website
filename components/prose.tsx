import type { ReactNode } from "react";
import { SmartLink } from "./ui";

/** Orange words in a heading: "Stop *overpaying* for energy". */
export function Highlight({ text }: { text: string }) {
  return text.split(/\*([^*]+)\*/).map((part, i) => (i % 2 ? <span key={i} className="text-sun">{part}</span> : part));
}

function inline(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)\s]+\))/).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    return m ? <SmartLink key={i} href={m[2]} className="prose-link">{m[1]}</SmartLink> : part;
  });
}

/** Renders the simple text format described in content/types.ts. */
export function Prose({ text }: { text: string }) {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (!list.length) return;
    const items = list;
    list = [];
    blocks.push(<ul key={blocks.length}>{items.map((t) => <li key={t}>{inline(t)}</li>)}</ul>);
  };
  for (const line of text.split("\n").map((l) => l.trim())) {
    if (line.startsWith("- ")) {
      list.push(line.slice(2));
      continue;
    }
    flush();
    if (line.startsWith("## ")) blocks.push(<h2 key={blocks.length}>{line.slice(3)}</h2>);
    else if (line) blocks.push(<p key={blocks.length}>{inline(line)}</p>);
  }
  flush();
  return <div className="article">{blocks}</div>;
}
