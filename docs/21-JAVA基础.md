# Java 基础

Java 是一种基于 JVM（Java 虚拟机）的跨平台、面向对象的编程语言，具有自动垃圾回收机制，无需程序员手动释放普通对象所占用的内存。

Java 采用**编译与解释执行、即时编译相结合**的方式。Java 源代码首先经过 javac 编译器编译成与平台无关的字节码，再由不同平台上的 JVM 加载并执行。JVM 可以通过解释器执行字节码，也可以通过 JIT 即时编译器将热点代码编译为本地机器码，提高运行效率。

由于不同平台具有各自适配的 JVM，同一份字节码可以在兼容的平台上运行，从而实现**一次编写，到处运行（Write Once, Run Anywhere）**。

- **Java SE（标准版）** 是整个 Java 平台的基础，提供了 Java 的核心功能。
- **Java EE（企业版）** 在 Java SE 的基础上，提供了一系列用于企业级应用开发的标准和 API，现更名为**Jakarta EE**。
- **Java ME（微型版）** 是针对资源受限设备设计的轻量级 Java 平台，主要面向早期功能手机、嵌入式设备、工业控制设备等。

## 1. 程序结构

在常见的 Java 程序中：

- 包（Package）组织和管理类，需要避免类名冲突。

- 类（Class）中可以定义方法，类名通常以大写英文字母开头，不能以数字开头、不能使用关键字。

- 方法（Method）编写具体执行的语句，实现某个具体功能。

- 语句（Statement）执行具体操作。

下图以 `day01` 包中的 `Main` 类为例：

```java
package day01;

public class Main {

    public static void main(String[] args) {
        System.out.println("Hello"); // 输出 Hello
    }
}
```


![Java 程序中包、类、方法与语句的层级关系](../assets/java/program-structure.svg)

## 2. main 方法

这是程序的入口。以常见的 `public static void main(String[] args)` 写法为例：

![Java main 方法中 public、static、void、main 和参数的含义](../assets/java/main-method.svg)

### 2.1 public

`public` 是访问修饰符，表示这个方法是公开的，可以从类的外部访问。

### 2.2 static

`static` 表示这是一个静态方法，属于类本身，调用时不需要先创建这个类的对象。

### 2.3 void

`void` 是返回类型，表示方法执行后不返回结果。

### 2.4 main

`main` 是方法名。在这种启动写法中，Java 启动器会找到 main 方法，并从方法体中的第一条语句开始执行。

开发时，其他普通方法可以根据用途命名，例如 add、printMessage。

### 2.5 String[] args

`String[]` 表示字符串数组，`args` 是参数名，用来接收启动程序时传入的命令行参数。数组中可以保存多个字符串，args 这个名称可以更换，但通常沿用这个习惯写法。

例如，假设已经编译好当前目录下的 Main 类，下面的命令会把 Alice 和 20 这两个字符串传入 main 方法。

```bash
java Main Alice 20
```

此时 `args[0]` 是 `"Alice"`，`args[1]` 是 `"20"`。参数中的 20 仍然是字符串，不会自动变成整数。没有传入参数时，args 是长度为 0 的数组。

## 3. "Hello World"

JAVA 如何在控制台输出 `Hello World`呢？

### 3.1 准备 JDK

JDK（Java Development Kit）是开发 Java 程序的工具包，提供编译器 `javac`、启动程序的 `java` 命令等工具。可以从 [JDK 官方下载页](https://www.oracle.com/java/technologies/downloads/)选择适合自己操作系统的安装包。

安装后重新打开终端，分别查看 Java 和编译器的版本。

```bash
java -version
javac -version
```

如果提示找不到命令，需要检查 JDK 是否安装成功，以及环境变量 PATH 中是否包含 JDK 的 `bin` 目录。

### 3.2 安装 IDE

本文使用 [IntelliJ Idea](https://www.jetbrains.com/idea/)

### 3.3 编写源代码

创建一个文件夹，如图组织文件，用 UTF-8 编码保存。Java 源文件以 `.java` 结尾，这里的文件名需要**与公开类名 `Main` 保持一致**，**大小写也要相同**。

![第一个 Java 程序的源文件示例](../assets/java/first-program.png)

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}
```

- `public class Main`：定义一个公开的 Main 类，大括号中是类的内容。
- `public static void main(String[] args)`：程序的入口方法。
- `System.out.println("Hello World");`：输出 Hello World。

如果是在 Windows 中，需要确认完整文件名是 `Main.java`，避免文本编辑器自动加上 `.txt` 后缀。

### 3.4 编译

在终端进入 `Main.java` 所在的文件夹，然后使用 `javac` 编译源文件。

```bash
javac Main.java
```

编译成功时，终端通常没有额外输出，当前文件夹中会生成 `Main.class`。这个文件保存的是 Java 字节码，接下来由 Java 虚拟机执行。

### 3.5 运行

使用 `java` 启动 Main 类。

```bash
java Main
```

这个时候就能看到终端输出：

```bash
Hello World
```

### 3.6 运行原理

- **JDK（Java Development Kit）**：开发 Java 程序所需的工具包，包含编译器以及运行程序所需的组件。
- **JRE（Java Runtime Environment）**：运行 Java 程序所需的环境，主要包括 JVM 和核心类库。
- **JVM（Java Virtual Machine）**：Java 虚拟机，负责加载并执行字节码，通过解释执行、即时编译等方式让程序在当前系统上运行。

对这个程序来说，`javac` 将 `Main.java` 编译成 `Main.class`，`java Main` 启动 JVM，加载 Main 类并调用 main 方法，最后执行打印语句。


## 4. 数据类型

### 4.1 基本数据类型

- **byte**：字节型，适合保存范围较小的整数。
- **short**：短整型，能保存的整数范围比 byte 大。
- **int**：整型，是日常最常用的整数类型。
- **long**：长整型，适合较大的整数，字面量常加 L，例如 `100L`。
- **float**：单精度浮点型，保存近似的小数值，字面量加 F，例如 `3.5F`。
- **double**：双精度浮点型，精度高于 float，是常用的小数类型。
- **char**：字符型，例如 `'A'`、`'中'`，使用单引号。
- **boolean**：布尔型，只有 `true` 和 `false`，用于条件判断。

八种基本类型的大小与范围如下，浮点数列出近似的有限值范围。

| 数据类型      | 字节数      | 取值范围                                           |
| --------- | -------- | ---------------------------------------------- |
| `byte`    | 1        | -128～127                                       |
| `short`   | 2        | -32,768～32,767                                 |
| `int`     | 4        | -2,147,483,648～2,147,483,647                   |
| `long`    | 8        | $[-2^{63}, 2^{63}-1]$                          |
| `float`   | 4        | 约 $-3.4 \times 10^{38}$～$3.4 \times 10^{38}$   |
| `double`  | 8        | 约 $-1.8 \times 10^{308}$～$1.8 \times 10^{308}$ |
| `char`    | 2        | 0～65,535，表示一个 UTF-16 代码单元                      |
| `boolean` | 未规定固定字节数 | `true` 或 `false`                               |

### 4.2 引用数据类型

引用类型的变量保存对象的引用，可以通过引用访问对象，也可以用 `null` 表示没有引用对象。Java 不允许像 C 指针那样直接运算或操作内存地址。

- **String**：字符串类型，保存一段文字，使用双引号，例如 `"Hello"`。
- **数组**：保存多个同类型的元素，例如 `int[]` 保存一组整数。
- **自定义类**：通过 class 定义的类型，用来描述学生、商品等对象。

### 4.3 包装类型

包装类属于引用类型，用来将基本类型的值作为对象使用。八种对应关系如下：

- **Byte**：对应 `byte`。
- **Short**：对应 `short`。
- **Integer**：对应 `int`。
- **Long**：对应 `long`。
- **Float**：对应 `float`。
- **Double**：对应 `double`。
- **Character**：对应 `char`。
- **Boolean**：对应 `boolean`。

- **装箱**：基本类型转为包装类型。
- **拆箱**：包装类型转为基本类型，Java 可以自动完成。

### 4.4 类型转换

- **自动转换**：常见路径为 `byte → short → int → long → float → double`，即由小转大。char 可以自动转为 int 及后续类型。
- **强制转换**：写成 `(目标类型) 值`，例如 `(int) 3.9` 得到 3，可能丢失精度或超出范围。
- **字符串转数值**：使用解析方法，例如 `Integer.parseInt("42")` 得到整数 42。
- boolean 不参与数值类型转换。

### 4.5 var 类型推断

Java 10 起，可以用 `var` 推断带初始值的局部变量类型。例如，假设 Animal 是一个普通的具体类，可以把：
```java
Animal c = new Animal();
```

变成：

```java
var c = new Animal();
```

编译器会推断出变量 `c` 的类型是 `Animal`，推断后类型不再改变。普通字段、方法返回类型和普通方法参数不能用 var，`var c = null;` 也无法推断类型。

## 5. 循环语句

循环常见的三种写法：

- **for**：把初始化、条件判断和变量更新写在一起，适合次数或范围比较明确的循环。
- **while**：先判断条件，成立才执行循环体，适合根据条件持续处理的情况。
- **do while**：先执行一次循环体，再判断条件，因此循环体至少执行一次。

循环条件必须是 boolean 表达式。

### 5.1 for

`for (初始化; 条件; 更新) { 循环体 }`。

```java
for (int i = 1; i <= 3; i++) {
    System.out.println(i);
}
```

运行结果：

```bash
1
2
3
```


### 5.2 while

`while (条件) { 循环体 }`。


```java
int i = 1;
while (i <= 3) {
    System.out.println(i);
    i++;
}
```

运行结果：

```bash
1
2
3
```


### 5.3 do while

`do { 循环体 } while (条件);`。条件判断在循环体后，末尾需要加分号。

```java
int i = 4;
do {
    System.out.println(i);
    i++;
} while (i <= 3);
```

运行结果：

```bash
4
```

## 6. 分支语句

分支常见写法：

- **if**：条件成立时执行一段代码。
- **if else**：条件成立和不成立时，分别执行不同的代码。
- **if、else if、else**：按顺序检查多个条件，执行第一个成立的分支。
- **switch**：根据一个表达式的值，匹配对应的 case，适合星期、菜单编号等固定选项。

条件判断常用 `==` 表示相等、`!=` 表示不等、`>=` 表示大于或等于。

`=` 是赋值运算符，不能用来进行相等判断。

### 6.1 if

`if (条件) { 条件成立时的代码 }`。

```java
int age = 20;
if (age >= 18) {
    System.out.println("已成年");
}
```

运行结果：

```bash
已成年
```

### 6.2 if else

```java
int age = 16;
if (age >= 18) {
    System.out.println("已成年");
} else {
    System.out.println("未成年");
}
```

运行结果：

```bash
未成年
```

### 6.3 else if

```java
int score = 85;
if (score >= 90) {
    System.out.println("优秀");
} else if (score >= 60) {
    System.out.println("及格");
} else {
    System.out.println("不及格");
}
```

运行结果：

```bash
及格
```

### 6.4 switch

switch 计算括号里的表达式，再查找匹配的 case。

使用传统的 `case 值:` 写法，每个分支末尾用 break 结束当前 switch；default 处理没有匹配到任何 case 的情况。

```java
int day = 2;
switch (day) {
    case 1:
        System.out.println("星期一");
        break;
    case 2:
        System.out.println("星期二");
        break;
    case 3:
        System.out.println("星期三");
        break;
    default:
        System.out.println("其他日期");
}
```

运行结果：

```bash
星期二
```

在这种 case 写法中，如果省略 break，执行可能继续进入后续分支。只需要执行一个分支时，用 break 结束当前 switch。

## 7. String

字符串类型`String`是引用数据类型，具有不可变性。

### 7.1 字符串基本特点

**字符串拼接**

可以使用`+`连接任意字符串和其他数据类型（并且会将其他数据类型先自动转型为字符串，再连接）。


**字符串不可变性**

String 对象一旦创建，其内容就不可改变。

例如：

```java
String s = "Hello";
s = s + " World";
```

"Hello"这个字符串内容没有改变，变量`s`从指向"Hello"变为指向"Hello World"。

**字符串比较**

```java
String a = new String("Hello");
String b = new String("Hello");

System.out.println(a == b);      // false
System.out.println(a.equals(b)); // true
```

- `==`：比较两个引用是否指向同一个对象。

- `equals()`：比较两个字符串的内容是否相同。

### 7.2 常见转义字符

常见的转义字符包括：

| 转义字符     | 含义                   |
| -------- | -------------------- |
| `\"`     | 双引号                  |
| `\'`     | 单引号                  |
| `\\`     | 反斜杠                  |
| `\n`     | 换行符                  |
| `\r`     | 回车符                  |
| `\t`     | 水平制表符（Tab）           |
| `\b`     | 退格符                  |
| `\f`     | 换页符                  |
| `\uXXXX` | Unicode 转义，X 为十六进制数字 |

### 7.3 常用方法

假设：

```java
String s = "Hello World";
```

| 方法                                  | 作用          | 示例结果                |
| ----------------------------------- | ----------- | ------------------- |
| `s.length()`                        | 获取长度        | `11`                |
| `s.charAt(0)`                       | 获取指定位置字符    | `'H'`               |
| `s.equals("Hello")`                 | 比较内容        | `false`             |
| `s.equalsIgnoreCase("hello world")` | 忽略大小写比较     | `true`              |
| `s.contains("World")`               | 判断是否包含      | `true`              |
| `s.indexOf("World")`                | 查找首次出现的位置   | `6`                 |
| `s.lastIndexOf("l")`                | 查找最后出现的位置   | `9`                 |
| `s.substring(0,5)`                  | 截取字符串，左闭右开  | `"Hello"`           |
| `s.replace("World","Java")`         | 替换内容        | `"Hello Java"`      |
| `s.toUpperCase()`                   | 转大写         | `"HELLO WORLD"`     |
| `s.toLowerCase()`                   | 转小写         | `"hello world"`     |
| `s.startsWith("Hello")`             | 判断开头        | `true`              |
| `s.endsWith("World")`               | 判断结尾        | `true`              |
| `s.split(" ")`                      | 分割字符串       | `["Hello","World"]` |
| `s.trim()`                          | 去除首尾传统空白字符  | `"Hello World"`     |
| `s.isEmpty()`                       | 判断字符串长度是否为0 | `false`             |
| `s.toCharArray()`                   | 转换为字符数组     | `char[]`            |

### 7.4 String 与其他类型的转换

| 转换方向            | 方法                           |
| --------------- | ---------------------------- |
| int → String    | `String.valueOf(123)`        |
| double → String | `String.valueOf(3.14)`       |
| String → int    | `Integer.parseInt("123")`    |
| String → double | `Double.parseDouble("3.14")` |
| String → char[] | `s.toCharArray()`            |
| char[] → String | `new String(chars)`          |
## 8. 数组


用于存储多个相同类型元素的引用数据类型，使用 `类型[]` 声明。

Java 数组的特点：

- 数组可以通过动态初始化或静态初始化创建。

- 动态初始化时，数组元素会自动获得对应数据类型的默认值。

- 数组一旦创建，其长度就不可改变，但元素内容可以修改。

- 数组索引从 `0` 开始，通过 `arr[index]` 访问元素。

- 通过 `arr.length` 获取数组长度。

- 数组属于引用数据类型，数组变量存储的是数组对象的引用。

- 访问超出索引范围的元素会抛出 `ArrayIndexOutOfBoundsException` 异常。

### 8.1 初始化

数组创建时必须确定大小，但不一定需要显式指定长度。

#### 8.1.1 动态初始化

指定数组长度，元素自动赋予默认值。

```java
int[] arr = new int[5];
```

#### 8.1.2 静态初始化

直接指定元素内容，由编译器确定数组长度。

```java
int[] arr = {10, 20, 30, 40, 50};
```


### 8.2 数组元素的默认值

| 元素类型                        | 默认值             |
| --------------------------- | --------------- |
| `byte`、`short`、`int`、`long` | `0`             |
| `float`、`double`            | `0.0`           |
| `boolean`                   | `false`         |
| `char`                      | `'\u0000'`（空字符） |
| 引用类型，如 `String`             | `null`          |

### 8.3 多维数组

Java 的多维数组是“数组的数组”。声明时用 `int[][]` 表示二维数组，各行的长度可以不同。

下面分别创建一个两行三列的数组，以及一个每行长度不同的数组。

```java
int[][] matrix = new int[2][3];
int[][] rows = {{1, 2}, {3, 4, 5}};
```

## 9. 面向对象

### 9.1 类和对象

以下各小节中的同名类是独立示例，尝试时分开编译。零散语句放进 main 方法，方法定义放在类中。

类是抽象的模板，对象是根据模板创建出来的具体实例。

- **属性 Field**：成员变量或字段，即对象有什么。
- **方法 Method**：定义对象能做什么。
- **构造方法 Constructor**：创建对象时调用，初始化对象状态。
- **内部类 Inner Class**：类里面再定义一个类

假设我们要开发一个学生管理系统，记录每个学生的姓名、成绩等。那么，我们就可以定义一个 `Student` 类，规定学生应该具有哪些属性和行为，例如：

![Student 类与 s1、s2、s3 三个学生对象的关系](../assets/java/class-and-objects.svg)

下面先用只包含 name、age 两个属性的简化版本说明类的写法：
```java
public class Student {

    // 属性
    String name;
    int age;

    // 构造方法
    public Student(String name, int age) {
        this.name = name;
        this.age = age;
    }

    // 普通方法
    public void introduce() {
        System.out.println("我叫" + name);
    }
}
```

这里的 `this` 表示当前对象。`this.name` 是对象自己的属性，等号右侧的 `name` 是构造方法接收到的参数。

![this.name 是对象属性，name 是构造方法传入的参数](../assets/java/this-and-parameter.svg)


比方说，定义完刚刚的 `Student` 类，我们可以创建对象：
```java
Student s1 = new Student("小明", 21);
Student s2 = new Student("小红", 20);

s1.introduce();
s2.introduce();
```

输出：
```bash
我叫小明
我叫小红
```

### 9.2 修饰符

#### 9.2.1 访问修饰符

**访问修饰符决定其他代码有没有权限访问这个属性或方法。**

- `private`：作用范围是定义该成员的类内部
- 默认（不写访问修饰符）：仅限同一包内访问，不能给字段或方法写 default 作为访问修饰符
- `protected`：作用范围包括同一包内的类以及不同包中的子类
- `public`：作用范围对任何类开放

|修饰符|当前类|同一个包|不同包的子类|其他包非子类|
|---|---|---|---|---|
|`private`|✓|✗|✗|✗|
|默认（不写）|✓|✓|✗|✗|
|`protected`|✓|✓|✓|✗|
|`public`|✓|✓|✓|✓|

表中按普通独立类说明。成员内部类还能访问外部类的 private 成员；跨包子类访问 protected 实例成员时，还要遵守接收对象类型的限制。

#### 9.2.2 其他修饰符

- `static`：声明为静态字段。属于类，由对象共享。

- `final`：变量只能赋值一次。修饰引用变量时，引用不能改变，但对象内部的数据仍可能修改。

**修饰符可以组合使用**，例如：

![类属性声明中的修饰符、数据类型和变量名](../assets/java/class-field.svg)

### 9.3 类属性

#### 9.3.1 类属性

- **普通属性**：每创建一个对象，这个对象就拥有自己的一份普通属性。
- **static 静态属性**：无论创建多少个对象，静态属性都由这个类共享，不需要创建对象也能访问。



**static 静态属性**

普通属性属于对象，static 属性属于类

先看没有 `static` 的情况：

```java
public class Student {
    String name;
    int age;
    String school = "哈哈佛大学";
}
```

假如创建了三个学生对象，每个学生都会拥有自己的 `name`、`age` 和 `school` 属性。

但是，如果所有学生都属于同一所学校，那么我们可以使用 `static` 让所有对象共享学校属性。

```java
public class Student {
    String name;
    int age;

    static String school = "哈哈佛大学";
}
```

访问普通属性：

```java
System.out.println(s1.name);
System.out.println(s2.age);
```

访问静态属性：

```java
System.out.println(Student.school);
```


### 9.4 类方法

方法就是 Java 中写在类里面的函数。

基本语法（结构示意）：
```text
修饰符 方法返回类型 方法名(方法参数列表) {
    若干方法语句;
    return 方法返回值;
}
```

方法返回值通过`return`语句实现，如果没有返回值，返回类型设置为`void`，可以省略`return`。

![Java 类方法声明中的访问权限、静态修饰符、返回类型、方法名和参数列表](../assets/java/class-method.svg)

#### 9.4.1 静态方法和非静态方法

```java
public class Student {

    String name;
    static String school = "哈哈佛大学";

    // 非静态方法
    public void introduce() {
        System.out.println(name);
    }

    // 静态方法
    public static void showSchool() {
        System.out.println(school);
    }
}
```


非静态方法需要通过对象调用，静态方法可以直接通过类调用。


::: java-methods-demo
:::

并且，静态方法**不能在没有指定对象的情况下直接访问普通属性**。例如：

```java
public class Student {
    String name;

    public static void show() {
        System.out.println(name);
    }
}
```

假设有两个对象：
```java
Student s1 = new Student();
s1.name = "小明";

Student s2 = new Student();
s2.name = "小红";
```

这段代码会在编译时报错，因为静态方法没有指定要读取哪个对象的 name。但如果明确指定一个对象，就可以访问了，即改为：

```java
public static void show(Student s) {
    System.out.println(s.name);
}
```

调用：
```java
Student.show(s1); // 小明
Student.show(s2); // 小红
```

#### 9.4.2 构造方法

**构造方法（Constructor）用于在创建对象时初始化对象状态。** 普通类没有声明任何构造方法时，编译器会提供默认的无参构造方法；声明了任意构造方法后，就不会再自动提供。

构造方法要求：

- 方法名必须与类名完全相同。

- 没有返回值类型，连 `void` 都不能写。

- 使用 `new` 创建对象时自动调用。

- 可以有参数，也可以没有参数。

- 一个类可以有多个构造方法

例如：
```java
public class Student {
    private String name;
    private int age;

    // 构造方法
    public Student(String name, int age) {
        this.name = name;
        this.age = age;
    }
}
```

创建对象时：

```java
Student s1 = new Student("小明", 21);
Student s2 = new Student("小红", 20);
```

#### 9.4.3 参数

**普通参数**

方法参数用于接收传递给方法的变量值。调用方法时，必须严格按照参数的定义顺序进行传递。例如：

```java
public void setNames(String name1, String name2) {
    // 具体操作
}
```

假设 g 是包含这个方法的对象，调用时必须传入两个字符串。

```
g.setNames("小明", "小红");         // 正确
g.setNames("小明");                 // 错误
g.setNames("小明", "小红", "小军"); // 错误
```

**数组参数**

可以将参数定义成一个数组，传入任意数量的参数，但是每次调用都要提前构造一个数组，比较麻烦。

```java
class Group {
    private String[] names;

    public void setNames(String[] names) {
        this.names = names;
    }
}
```

调用：

```java
Group g = new Group();

g.setNames(new String[]{"小明", "小红", "小军"});
```


**可变参数**

Java 提供了三个点 `...` 来定义可变参数，允许方法接收零个或多个指定类型的参数。

```java
class Group {
    private String[] names;

    public void setNames(String... names) {
        this.names = names;
    }
}
```

现在就可以直接这样调用：

```java
Group g = new Group();

g.setNames("小明", "小红", "小军");
g.setNames("小明", "小红");
g.setNames("小明");
g.setNames();
```

可变参数本质上仍然是数组，只不过 Java 可以自动构造数组。一个参数列表只能有一个可变参数，并且必须放在最后。

#### 9.4.4 方法重载

在**同一个类**中，允许定义**多个同名方法**，但是这些方法的**参数列表必须不同**，这就叫方法重载。其中参数个数、类型、顺序不同都可以算是重载。编译器会根据调用时传入的参数，决定具体调用哪个方法。

例如：

```java
void test(int a) {}
void test(String a) {}
void test(int a, String b) {}
void test(String b, int a) {}
```

但是**只有返回值不同，不算重载。**

*和重写（Override）的区别是？重载是提供多个版本，重写是修改父类的实现*。

## 10. 封装、继承、多态

- **封装**：隐藏内部实现，提供受控访问。

- **继承**：复用父类代码，扩展子类功能。

- **多态**：统一调用方式，实现不同行为。

### 10.1 封装

封装就是把类内部的数据和实现细节隐藏起来，不允许外部随意操作，而是提供指定的方法供外部使用。

目的：
- 提高安全性
- 提高可维护性
- 隐藏内部实现细节

假设我们定义一个 `Person` 类。

```java
public class Person {
    public String name;
    public int age;
}
```

在 Main 类中，我们可以直接修改属性：

```java
Person p = new Person();

p.name = "小明";
p.age = 21;
p.age = -100;
```

问题来了，年龄怎么能是负数呢？但是因为 `age` 是 `public`，程序并不会阻止这样的操作。

于是，我们把属性改成 `private`：

```java
public class Person {
    private String name;
    private int age;
}
```

此时，外部就不能直接访问这些属性了。

但是我们总得有办法读取和修改年龄吧？这就需要引入 getter 和 setter。

**Getter 和 Setter**

- **Getter**：用于读取属性。

- **Setter**：用于修改属性，可以在修改前添加校验逻辑。

```java
public class Person {
    private int age;

    // Getter：读取年龄
    public int getAge() {
        return age;
    }

    // Setter：修改年龄
    public void setAge(int age) {
        if (age > 0) {
            this.age = age;
        } else {
            System.out.println("invalid!!!");
        }
    }
}
```

现在外部想要修改年龄，就必须通过 `setAge()` 方法。

```java
Person p = new Person();

p.setAge(21);
p.setAge(-100);

System.out.println(p.getAge());
```

输出：

```bash
invalid!!!
21
```

### 10.2 继承

#### 10.2.1 基本用法

**继承就是让子类在父类已有功能的基础上，继续添加或者修改自己的功能。**

假设我们要定义学生类 `Student` 和老师类 `Teacher`。如果分别编写两个类，会产生很多重复代码。

我们可以将公共属性和方法提取到 `Person` 父类中，让学生类和老师类继承它。使用 `extends` 关键字实现继承。

```java
// 父类
class Person {
    String name;
    int age;

    public void eat() {
        System.out.println("吃饭");
    }
}

// 子类
class Student extends Person {
    public void study() {
        System.out.println("学习");
    }
}

// 子类
class Teacher extends Person {
    public void teach() {
        System.out.println("教学");
    }
}
```

现在创建一个学生对象：

```java
Student s = new Student();

s.name = "小明";  // 父类的属性
s.age = 21;      // 父类的属性

s.eat();        // 父类的方法
s.study();      // 子类自己的方法
```

虽然 Student 类没有定义 `name`、`age` 和 `eat()`，但它可以使用这些可访问的父类成员。

#### 10.2.2 super.方法()

调用父类原本的方法。

```java
class Person {
    public void greet() {
        System.out.println("Hello from Person");
    }
}

class Student extends Person {
    public void greet() {
        super.greet();
        System.out.println("Hello from Student");
    }
}
```

执行：

```java
Student stu = new Student();
stu.greet();
```

输出：

```bash
Hello from Person
Hello from Student
```

#### 10.2.3 方法重写（Override）

**Override 是子类对父类已有的方法重新提供自己的实现。**`@Override` 是一个注解，用于告诉编译器，我正在重写父类的方法。要求方法签名相同，并且返回值也相同。

假设父类`Animal` 有一个 `speak()` 方法，但是不同的动物叫声不一样。

```java
class Animal {
    public void speak() {
        System.out.println("动物叫");
    }
}

class Dog extends Animal {

    @Override
    public void speak() {
        System.out.println("汪汪");
    }
}

class Cat extends Animal {

    @Override
    public void speak() {
        System.out.println("喵喵");
    }
}
```

调用：

```java
Dog dog = new Dog();
Cat cat = new Cat();

dog.speak();
cat.speak();
```

输出：

```bash
汪汪
喵喵
```

#### 10.2.4 final

- final 修饰的方法不能被重写
- final 修饰的类不能被继承（`String` 其实就是一个 `final` 类，所以我们不能编写一个类去继承 String）

### 10.3 多态

同一个方法调用在不同的对象上表现出不同的行为。开发中使用多态，可以降低代码耦合，提高扩展性。

Java 在两个不同阶段有不同的判断规则：
![多态中的声明类型与实际对象类型](../assets/java/polymorphism-types.svg)


- 编译：左边声明的类型，决定能调用哪些方法

- 运行：右边实际对象的类型，决定执行哪个重写后的实例方法

#### 10.3.1 向上转型与向下转型

先定义一个普通父类，以及拥有 fetch 方法的子类，供下面两个转换例子使用。

```java
class Animal {
}

class Dog extends Animal {
    public void fetch() {
        System.out.println("捡回物品");
    }
}
```

- **向上转型（Upcasting）**：将子类对象的引用赋给父类类型的变量。可以自动完成，例如：
```java
Dog dog = new Dog();
Animal a = dog;
```

  也可以直接写 `Animal a = new Dog();`。向上转型后，不能通过 Animal 类型的引用直接调用子类特有的方法。

- **向下转型（Downcasting）**：将父类引用转换为子类引用。例如：
```java
Animal a = new Dog();
Dog dog = (Dog) a;
dog.fetch(); // 输出：捡回物品
```

向下转型要求对象的实际类型与目标类型兼容。把一个实际的 Animal 对象强转成 Dog，会抛出 ClassCastException。

以下代码在第一次调用 `sound()` 时，输出的年龄是多少？
```java
class Animal {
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
}
```

::: java-construction-demo
:::

![Animal 与 Dog 构造期间的方法调用顺序](../assets/java/construction-call-flow.svg)


最终的输出：
```bash
before sound
I am dog, age: 0
after sound
I am dog, age: 2
```

## 11. 抽象类、接口、内部类

- **普通类 class**：定义对象的属性和方法，可以创建对象。

- **抽象类 abstract class**：提供公共结构，可以将部分方法交给子类实现。

- **接口 interface**：定义统一的行为规范，不同类可以实现同一个接口。

- **内部类 / 嵌套类**：将类定义在另一个类或其方法内部，是另一种组织代码的方式。

### 11.1 抽象类（Abstract Class）

依旧以动物这几个类为例：
```java
class Animal {
    public void sound() {
        System.out.println("动物叫");
    }
}

class Dog extends Animal {
    @Override
    public void sound() {
        System.out.println("汪汪");
    }
}
```

动物到底应该怎么叫？狗会汪汪叫，猫会喵喵叫，但是对于 `Animal` 这个大类别而言，我们其实没必要规定它具体怎么叫。

我们只需要规定：**动物必须具有 sound() 这个方法，至于具体怎么叫，由子类自己决定。**

于是就有了抽象类和抽象方法。

```java
// 抽象类
abstract class Animal {
    // 抽象方法：只规定要做什么，不写具体实现
    public abstract void sound();
}
```

**抽象方法没有方法体，直接以分号结束。**

然后让子类实现它：

```java
class Dog extends Animal {
    @Override
    public void sound() {
        System.out.println("汪汪");
    }
}

class Cat extends Animal {
    @Override
    public void sound() {
        System.out.println("喵喵");
    }
}
```

不过需要注意，**抽象类不一定包含抽象方法**。

### 11.2 接口（Interface）

**接口制定了统一的调用规范，让不同模块可以灵活替换**。

假设有三个类：鸟、飞机、无人机。它们不属于同一种事物，但是它们具有一个共同的能力：飞行。

因此，我们可以专门定义一个接口，表示具有飞行能力。

```java
interface Flyable {
    void fly();
}
```

相当于制定一个规范：凡是实现 `Flyable` 接口的具体类，都必须提供 `fly()` 的实现。

实现接口使用 `implements`。

```java
interface Flyable {
    void fly();
}

class Bird implements Flyable {
    @Override
    public void fly() {
        System.out.println("鸟扇动翅膀飞行");
    }
}

class Airplane implements Flyable {
    @Override
    public void fly() {
        System.out.println("飞机通过发动机飞行");
    }
}
```

然后在 main 中调用：

```java
public static void main(String[] args) {

    Flyable f1 = new Bird();
    Flyable f2 = new Airplane();

    f1.fly();
    f2.fly();
}
```

输出：

```bash
鸟扇动翅膀飞行
飞机通过发动机飞行
```

Java 中，一个类只能直接继承一个父类，但可以实现多个接口。

比如一只鸭子，既是动物，又会飞，还会游泳。

```java
interface Flyable {
    void fly();
}

interface Swimmable {
    void swim();
}

class Animal {
}

class Duck extends Animal
           implements Flyable, Swimmable {

    public void fly() {
        System.out.println("鸭子在飞");
    }

    public void swim() {
        System.out.println("鸭子在游泳");
    }
}
```

### 11.3 内部类与嵌套类

把一个类写在另一个类的内部。

```java
class A {
    class B {
    }
}
```

这类定义称为嵌套类。其中非静态的嵌套类称为内部类，静态嵌套类不属于内部类。

![成员内部类、静态嵌套类、局部内部类和匿名内部类的定义位置](../assets/java/nested-classes.svg)

#### 11.3.1 成员内部类

就是直接在类里面再写一个类。

```java
class Outer {
    private int num = 10;
    class Inner {
        public void show() {
            System.out.println(num);
        }
    }
}
```

在 main 方法中创建内部类对象：

```java
// 先创建外部类对象
Outer outer = new Outer();

// 再创建内部类对象
Outer.Inner inner = outer.new Inner();

inner.show();//输出10
```

成员内部类可以访问与它关联的外部类对象的属性，包括 `private` 属性。

#### 11.3.2 静态嵌套类

在内部定义的类前面加上 `static`。

```java
class Outer {
    static class Inner {
        public void show() {
            System.out.println("Hello");
        }
    }
}
```

在 main 方法中：

```java
Outer.Inner inner = new Outer.Inner();
inner.show();
```

不需要先创建 Outer 对象，和之前学习的 `static` 思想是相通的。

#### 11.3.3 局部内部类

就是把类定义在一个方法里面。 局部内部类的名字只能在它所在的局部作用域中使用。

```java
class Outer {

    public void test() {
        // 定义局部内部类
        class Inner {
            void show() {
                System.out.println("Hello");
            }
        }

        // 创建对象
        Inner inner = new Inner();
        inner.show();
    }
}
```

在 main 中执行：

```java
Outer outer = new Outer();
outer.test();// 输出 Hello
```

过程如下：
`main() → outer.test() → 创建 Inner 对象 → inner.show() → 打印 Hello。`

#### 11.3.4 匿名内部类

**临时定义一个没有名字的类，并立即创建它的对象。**

正常的接口实现方式：

```java
interface Task {
    void run();
}
```

平时我们会专门定义一个实现类：

```java
class MyTask implements Task {

    public void run() {
        System.out.println("执行任务");
    }
}
```

然后创建对象：

```java
Task t = new MyTask();
t.run();
```

但如果这个实现类只需要使用一次，就可以直接这样写：

```java
Task t = new Task() {

    @Override
    public void run() {
        System.out.println("执行任务");
    }
};

t.run();
```

这就是匿名内部类。

## 12. 集合

集合需要使用 java.util 包中的类型。在 Java 文件顶部、类定义之前添加以下导入。

```java
import java.util.*;
```
### 12.1 Collection 接口


![Collection 集合声明中的接口、元素类型、变量名和实现类](../assets/java/collection-declaration.svg)

这其实就是**多态**。`Animal a = new Dog();`

**Collection实现类：**

- **ArrayList**：列表，有序、允许重复，按索引查询快

- **HashSet**：基于哈希表实现，不重复、不保证顺序，会自动去重，没有索引访问，查询、添加、删除较快

- **LinkedList**：双向链表，有序，允许重复，按索引查询较慢，头尾插入、删除快

```java
Collection<String> c1 = new ArrayList<>();
Collection<String> c2 = new HashSet<>();
Collection<String> c3 = new LinkedList<>();
```

`<String>`叫作**泛型（Generics）**，可以简单理解为规定这个集合里面存放什么类型的数据。

如果想存储整数：

```java
ArrayList<Integer> nums = new ArrayList<>();

nums.add(10);
nums.add(20);
```

不过需要注意，泛型不能直接使用基本数据类型，比方说：

```java
ArrayList<int> nums;      // 错误
ArrayList<Integer> nums;  // 正确
```

#### 12.1.1 基本方法

假设已经创建了一个集合：

```java
Collection<String> collection = new ArrayList<>();
```

核心方法如下：

|方法|作用|示例|
|---|---|---|
|`add()`|添加元素|`collection.add("Apple")`|
|`remove()`|删除指定元素|`collection.remove("Apple")`|
|`contains()`|判断是否包含元素|`collection.contains("Apple")`|
|`size()`|获取元素数量|`collection.size()`|
|`isEmpty()`|判断集合是否为空|`collection.isEmpty()`|
|`clear()`|清空集合|`collection.clear()`|
|`iterator()`|获取迭代器|`collection.iterator()`|

遍历常用的方式：

```java
for (String item : collection) {
    System.out.println(item);
}
```

也可以使用迭代器（**迭代器可以理解为一个专门用于遍历集合的游标，它记录着当前遍历到什么位置。**）：

```java
//获取一个遍历集合的迭代器
Iterator<String> iterator = collection.iterator();

while (iterator.hasNext()) { // 后面还有元素吗？
    String item = iterator.next(); //取出下一个元素，并向后移动
    System.out.println(item);
}
```

### 12.2 List 接口

List 是一个有序、允许重复、支持索引访问的集合接口。

创建方式：

```java
List<String> list = new ArrayList<>();
```

或者：

```java
List<String> list = new LinkedList<>();
```

因为 List 继承了 Collection，所以 Collection 中的方法，List 也可以使用。

**List 实现类**：

- **ArrayList**：动态数组，有序、可重复，按索引查询快，中间插入和删除通常较慢。

- **LinkedList**，双向链表，有序、可重复，按索引查询较慢，头尾增删快。

- **Vector**：与 ArrayList 类似，但是许多方法使用了同步机制，现代开发中相对较少使用。

- **Stack**：继承 Vector，先进后出。现代 Java 开发中，实现栈通常更推荐使用 `Deque` 和 `ArrayDeque`

- **CopyOnWriteArrayList**：一种线程安全的 List 实现类，修改数据时会复制底层数组，适合读多写少的并发场景。

#### 12.2.1 基本方法

下表每一行都以初始列表独立演示，修改操作不影响其他行的示例结果。假设我们有以下集合：

```java
List<String> list = new ArrayList<>();

list.add("Apple");
list.add("Banana");
list.add("Cherry");
```

| 方法                 | 作用        | 示例及结果                            |
| ------------------ | --------- | -------------------------------- |
| `add(index, e)`    | 指定位置插入    | `add(1,"Orange")`                |
| `get(index)`       | 获取元素      | `get(1)` → Banana                |
| `set(index, e)`    | 替换元素      | `set(1,"Orange")`                |
| `remove(index)`    | 删除指定位置元素  | `remove(1)`                      |
| `indexOf(o)`       | 查找首次出现的索引 | `indexOf("Banana")` → 1          |
| `lastIndexOf(o)`   | 查找最后出现的索引 | `lastIndexOf("Banana")` → 1      |
| `subList(from,to)` | 获取子列表视图   | `subList(0,2)` → [Apple, Banana] |

### 12.3 Set 接口

Set 也是继承 Collection 的集合接口，最主要的特点是**不允许重复元素、不支持索引访问**。

不同类实现方法：

- **HashSet**：哈希表，不保证顺序

- **LinkedHashSet**：哈希表＋链表，保持插入顺序

- **TreeSet**：红黑树，自动排序

|特点|HashSet|LinkedHashSet|TreeSet|
|---|---|---|---|
|底层结构|哈希表|哈希表＋链表|红黑树|
|允许重复|否|否|否|
|支持索引|否|否|否|
|元素顺序|不保证|插入顺序|排序顺序|
|增删查复杂度|通常 O(1)|通常 O(1)|O(log n)|

#### 12.3.1 基本方法

| 方法            | 作用       | 返回值      |
| ------------- | -------- | -------- |
| `add(e)`      | 添加元素     | boolean  |
| `remove(e)`   | 删除指定元素   | boolean  |
| `contains(e)` | 判断元素是否存在 | boolean  |
| `size()`      | 获取元素数量   | int      |
| `isEmpty()`   | 判断是否为空   | boolean  |
| `clear()`     | 清空集合     | void     |
| `iterator()`  | 获取迭代器    | Iterator |

## 13. 泛型

定义类的时候数据类型可能会随情况而改变，这个时候就可以**将数据类型参数化，在使用时再指定具体的数据类型。**

| 类型   | 定义格式                        | 作用           |
| ---- | --------------------------- | ------------ |
| 泛型类  | `class Box<T>`              | 类中的数据类型可参数化  |
| 泛型接口 | `interface Container<T>`    | 接口中的数据类型可参数化 |
| 泛型方法 | `public <T> void show(T x)` | 方法中的数据类型可参数化 |

### 13.1 泛型类

使用 `T` 代替具体的数据类型。

```java
class Box<T> {

    private T item;// T 可以理解为一个占位符，暂时不知道它是什么类型,等到使用 Box 时再确定

    public void setItem(T item) {
        this.item = item;
    }

    public T getItem() {
        return item;
    }
}
```

例如：

```java
Box<Integer> box1 = new Box<>();
box1.setItem(123);

Box<String> box2 = new Box<>();
box2.setItem("Hello");
```

### 13.2 泛型接口

例如：
```java
interface Container<T> {

    void add(T item);

    T get(int index);
}
```

这个接口要求实现类提供两个方法：一个负责存入数据，一个负责按索引取出数据。但是暂时不规定数据的具体类型。

**实现泛型接口**

```java
class StringContainer implements Container<String> {

    private List<String> items = new ArrayList<>();

    @Override
    public void add(String item) {
        items.add(item);
    }

    @Override
    public String get(int index) {
        return items.get(index);
    }
}
```

### 13.3 泛型方法

```java
public static <T> void printArray(T[] array) {

    for (T element : array) {
        System.out.println(element);
    }
}
```
