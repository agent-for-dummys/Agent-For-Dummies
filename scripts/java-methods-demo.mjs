export function javaMethodsDemo(md) {
  md.block.ruler.before('fence', 'java_methods_demo', (state, start, end, silent) => {
    const line = i => state.src.slice(state.bMarks[i] + state.tShift[i], state.eMarks[i]).trim();
    const component = {'::: java-methods-demo': 'JavaMethodsDemo', '::: java-construction-demo': 'JavaConstructionDemo'}[line(start)];
    if (!component || start + 1 >= end || line(start + 1) !== ':::') return false;
    if (silent) return true;
    const token = state.push('java_methods_demo', '', 0);
    token.block = true;
    token.map = [start, start + 2];
    token.meta = {component};
    state.line = start + 2;
    return true;
  }, {alt: ['paragraph', 'reference', 'blockquote', 'list']});
  md.renderer.rules.java_methods_demo = (tokens, index) => `<${tokens[index].meta.component} />\n`;
}
