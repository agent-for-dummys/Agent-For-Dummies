export function dockerPracticeCards(md) {
  md.block.ruler.before('fence', 'docker_practice_card', (state, start, end, silent) => {
    const line = index => state.src.slice(state.bMarks[index] + state.tShift[index], state.eMarks[index]).trim();
    const sql = /^::: sql-practice ([a-z0-9-]+)$/.exec(line(start));
    const match = sql || /^::: (docker|linux|git)-practice ([12])$/.exec(line(start));
    if (!match || start + 1 >= end) return false;
    let close = start + 1;
    if (sql) while (close < end && line(close) !== ':::') close++;
    if (close >= end || line(close) !== ':::') return false;
    if (silent) return true;

    const token = state.push('docker_practice_card', '', 0);
    token.block = true;
    token.map = [start, close + 1];
    token.content = sql ? sql[1] : match[2];
    token.meta = sql ? 'sql' : match[1];
    state.line = close + 1;
    return true;
  }, { alt: ['paragraph', 'reference', 'blockquote', 'list'] });

  md.renderer.rules.docker_practice_card = (tokens, index) =>
    tokens[index].meta === 'sql' ? `<SqlPracticeCard id="${tokens[index].content}" />\n` :
    `<DockerPracticeCard subject="${tokens[index].meta}" :level="${tokens[index].content}" />\n`;
}
