// Render the note's native directory tree while keeping general HTML disabled.
export function mavenDirectory(md) {
  md.block.ruler.before('fence', 'maven_directory', (state, start, end, silent) => {
    const line = i => state.src.slice(state.bMarks[i] + state.tShift[i], state.eMarks[i]).trim();
    if (line(start) !== '<details open>' || start + 1 >= end ||
        line(start + 1) !== '<summary><code>maven_firsttry/</code>：项目根目录</summary>') return false;
    let depth = 0;
    let stop = start;
    for (; stop < end; stop++) {
      depth += (line(stop).match(/<details(?: open)?>/g) || []).length;
      depth -= (line(stop).match(/<\/details>/g) || []).length;
      if (depth === 0) break;
    }
    if (stop === end) return false;
    const content = state.getLines(start, stop + 1, state.blkIndent, false);
    // Accept only the tree's plain structural tags, without custom attributes.
    const text = content.replace(/<details(?: open)?>|<\/?(?:details|summary|ul|li|code|p)>/g, '');
    if (/[<>]/.test(text)) return false;
    if (silent) return true;
    const token = state.push('maven_directory', '', 0);
    token.block = true;
    token.map = [start, stop + 1];
    token.content = content;
    state.line = stop + 1;
    return true;
  }, { alt: ['paragraph', 'reference', 'blockquote', 'list'] });
  md.renderer.rules.maven_directory = (tokens, index) =>
    `<div class="maven-directory" role="group" aria-label="Maven 项目目录">${tokens[index].content}</div>\n`;
}
