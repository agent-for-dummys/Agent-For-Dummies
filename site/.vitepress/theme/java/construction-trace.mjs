export const constructionSource = `class Animal {
    int age = 99;

    Animal() {
        System.out.println("before sound");

        sound();

        System.out.println("after sound");
    }

    public void sound() {
        System.out.println("I am animal");
    }
}

public class Dog extends Animal {
    private int age = 3;

    public Dog(int age) {
        super(); // 隐式调用
        this.age = age;
        System.out.println("I am dog, age: " + this.age);
    }

    @Override
    public void sound() {
        System.out.println("I am dog, age: " + this.age);
    }

    public static void main(String[] args) {
        new Dog(2);
    }
}`;

export const constructionLines = constructionSource.split('\n');
const line = (text, start = 0) => {
  const index = constructionLines.findIndex((value, i) => i >= start && value.includes(text));
  if (index < 0) throw new Error('Missing source line: ' + text);
  return index + 1;
};
const constructorPrint = line('System.out.println("I am dog');
const overridePrint = line('System.out.println("I am dog', constructorPrint);

// Fixed execution trace for the displayed Java program; snapshots include only completed output.
export function createConstructionTrace() {
  let state = {animalAge: null, dogAge: null, argument: 2, output: []};
  const trace = [];
  function step(number, analysis, change = {}) {
    state = {...state, ...change, output: [...(change.output || state.output)]};
    trace.push({line: number, analysis, ...state});
  }
  function print(number, analysis, text) {
    step(number, analysis, {output: [...state.output, text]});
  }
  step(line('public static void main'), '从 main 方法开始执行');
  step(line('new Dog(2)'), '分配对象，Animal.age = 0，Dog.age = 0', {animalAge: 0, dogAge: 0});
  step(line('super();'), '进入父类构造过程，Dog 构造参数 age = 2');
  step(line('int age = 99'), '父类字段初始化，Animal.age = 99', {animalAge: 99});
  print(line('println("before sound")'), '执行 Animal 构造方法中的打印语句', 'before sound');
  step(line('        sound();'), '实际对象是 Dog，调用重写后的 Dog.sound()');
  print(overridePrint, 'Dog.age 还未初始化为 3，此时为 0', 'I am dog, age: ' + state.dogAge);
  print(line('println("after sound")'), '返回 Animal 构造方法，继续向下执行', 'after sound');
  step(line('private int age = 3'), '父类构造完成，初始化 Dog.age = 3', {dogAge: 3});
  step(line('this.age = age'), '将构造参数 2 赋给当前对象的 Dog.age', {dogAge: state.argument});
  print(constructorPrint, '执行 Dog 构造方法中的打印语句', 'I am dog, age: ' + state.dogAge);
  step(line('new Dog(2)'), '对象构造完成，返回 main 方法');
  return trace;
}

export function constructionTokens(source) {
  const pattern = /\/\/.*|"(?:\\.|[^"\\])*"|@\w+|\b(?:class|public|private|static|void|int|extends|new|this|super)\b|\b\d+\b|\b(?:Animal|Dog|String|System)\b/g;
  const tokens = [];
  let position = 0;
  for (const match of source.matchAll(pattern)) {
    if (match.index > position) tokens.push({text: source.slice(position, match.index), tone: ''});
    const text = match[0];
    const tone = text.startsWith('//') ? 'comment' : text.startsWith('"') ? 'string' : text.startsWith('@') ? 'annotation' : /^\d+$/.test(text) ? 'number' : /^(Animal|Dog|String|System)$/.test(text) ? 'type' : 'keyword';
    tokens.push({text, tone});
    position = match.index + text.length;
  }
  if (position < source.length) tokens.push({text: source.slice(position), tone: ''});
  return tokens;
}
