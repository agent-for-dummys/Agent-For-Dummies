export const defaultName = '小明';
export const defaultSchool = '哈哈佛大学';

// A bounded teaching model for the displayed Student example, not a Java compiler.
export function createStudentModel() {
  return class Student {
    static school = defaultSchool;
    name = '';
    introduce() { return this.name; }
    static showSchool() { return this.school; }
  };
}

export function instanceCode(name) {
  return `Student s = new Student();\ns.name = ${JSON.stringify(name)};\n\ns.introduce();`;
}
export function staticCode(school) {
  return (school === defaultSchool ? '' : `Student.school = ${JSON.stringify(school)};\n`) + 'Student.showSchool();';
}

export function javaTokens(code) {
  const pattern = /"(?:\\.|[^"\\])*"|\b(?:public|class|static|void|new)\b|\b(?:Student|String)\b|\b(?:introduce|showSchool)(?=\()|\b(?:name|school)\b/g;
  const tokens = [];
  let position = 0;
  for (const match of code.matchAll(pattern)) {
    if (match.index > position) tokens.push({text: code.slice(position, match.index), tone: ''});
    const value = match[0];
    const tone = value.startsWith('"') ? 'string' : /^(public|class|static|void|new)$/.test(value) ? 'keyword' : /^(Student|String)$/.test(value) ? 'type' : /^(name|school)$/.test(value) ? 'field' : 'method';
    tokens.push({text: value, tone});
    position = match.index + value.length;
  }
  if (position < code.length) tokens.push({text: code.slice(position), tone: ''});
  return tokens;
}
