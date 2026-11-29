// Split only at safe Markdown boundaries. Never truncate an inline token or list item.
export function splitCredentialDescription(value, limit = 340) {
  const text = (value ?? '').replace(/\r\n/g, '\n').trim();
  if (text.length <= limit) return { preview: text, rest: '' };
  const blocks = text.split(/\n\s*\n/);
  const first = blocks[0];
  if (first.length <= limit) {
    let count = 1;
    while (count < blocks.length && blocks.slice(0,count+1).join('\n\n').length <= limit) count++;
    return { preview: blocks.slice(0,count).join('\n\n'), rest: blocks.slice(count).join('\n\n') };
  }
  // Preserve a single long prose paragraph's Markdown tokens. Complex multiline
  // blocks are kept intact in the expanded area rather than risk changing syntax.
  if (!first.includes('\n') && !/^\s*(?:[-*]|\d+\.) /.test(first)) {
    const tokens = [...first.matchAll(/`([^`\n]+)`|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*|\[([^\]\n]+)\]\(([^)\s]+)\)/g)];
    let cut = 0;
    for (const m of first.matchAll(/\s+/g)) {
      const at=m.index;
      if (at>limit) break;
      if (!tokens.some(t=>at>t.index && at<t.index+t[0].length)) cut=at;
    }
    if (cut>0) return { preview:first.slice(0,cut).trim(), rest:[first.slice(cut).trim(),...blocks.slice(1)].join('\n\n') };
  }
  return { preview:'', rest:text };
}
