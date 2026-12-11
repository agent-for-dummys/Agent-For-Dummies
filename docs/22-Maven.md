## 1. 基本概念

**Maven 是一个 Java 项目管理和自动化构建工具，可以帮助我们管理依赖、编译、测试、打包和发布项目。**

假设现在要开发一个 Java 后端，实现一些功能，但是 Java 自带的标准库不能直接实现这些功能，所以需要引入一些 JAR 包，如果没有 Maven，你就需要自己上网下载这些 JAR 包，并且手动导入项目。更麻烦的是，这些 JAR 包又可能依赖更多的 JAR 包。如果自己手动配置的话将会非常麻烦。而 Maven 就可以帮助我们完成依赖的解析和下载。

和 Python 相比：

| Python 生态        | Java Maven 生态  |
| ---------------- | -------------- |
| pip              | Maven 的依赖管理功能  |
| requirements.txt | pom.xml 中的依赖配置 |
| PyPI             | Maven 中央仓库     |
| Python 第三方库      | Java 第三方 JAR 包 |

### Maven 仓库

包括**本地仓库**和**远程仓库**。
![Maven 仓库关系](../assets/maven/repositories.png)
远程仓库有**私服仓库**和**中央仓库**。

本地仓库默认位于如下位置：

|操作系统|默认本地仓库路径|
|---|---|
|Windows|`C:\Users\用户名\.m2\repository`|
|macOS|`/Users/用户名/.m2/repository`|
|Linux|`/home/用户名/.m2/repository`|
可以通过 Maven 的 `settings.xml` 配置文件修改本地仓库路径，如果使用 Windows，不希望下载的依赖占用 C 盘空间，可以将仓库设置到 D 盘：

```xml
<settings>
    <localRepository>D:/Maven/repository（这只是一个示例路径）</localRepository>
</settings>
```

## 2. 目录结构、基本命令

Maven 采用**约定优于配置**的思想，提供标准的项目目录结构。

点击目录或文件名，展开查看用途。

<details open>
<summary><code>maven_firsttry/</code>：项目根目录</summary>
<ul>
<li><details open>
<summary><code>src/</code>：源代码与资源</summary>
<ul>
<li><details open>
<summary><code>main/</code>：正式代码与资源</summary>
<ul>
<li><details><summary><code>java/</code></summary><p>Java 源代码，如 <code>com/example/App.java</code>。</p></details></li>
<li><details><summary><code>resources/</code></summary><p>配置等资源，如 <code>application.properties</code>；构建时复制到 <code>target/classes/</code>。</p></details></li>
<li><details><summary><code>webapp/</code>（Web 项目按需创建）</summary><p>传统 WAR 项目的页面和 <code>WEB-INF</code> 等 Web 资源。</p></details></li>
</ul>
</details></li>
<li><details open>
<summary><code>test/</code>：测试代码与资源</summary>
<ul>
<li><details><summary><code>java/</code></summary><p>测试源代码，如 <code>com/example/AppTest.java</code>。</p></details></li>
<li><details><summary><code>resources/</code></summary><p>测试配置和测试数据，不随正式代码打包。</p></details></li>
</ul>
</details></li>
</ul>
</details></li>
<li><details><summary><code>target/</code>（构建时生成）</summary><p>编译结果、测试报告和 JAR/WAR 包；<code>mvn clean</code> 会删除它，通常不提交到 Git。</p></details></li>
<li><details><summary><code>pom.xml</code></summary><p>项目配置文件，声明项目坐标、依赖和构建规则。</p></details></li>
</ul>
</details>

### 2.1 常用命令速查

#### 2.1.1 基础命令与构建命令

| 命令                 | 作用      | 效果                       |
| ------------------ | ------- | ------------------------ |
| `mvn -v`           | 查看版本    | 检查 Maven 和 JDK 安装情况      |
| `mvn clean`        | 清理项目    | 删除 target 目录             |
| `mvn validate`     | 验证项目    | 检查项目配置是否符合要求             |
| `mvn compile`      | 编译项目    | 将正式 Java 源代码编译成 class 文件 |
| `mvn test-compile` | 编译测试代码  | 将测试代码编译成 class 文件        |
| `mvn test`         | 执行单元测试  | 检查代码功能是否正确               |
| `mvn package`      | 打包项目    | 生成 JAR 包或 WAR 包          |
| `mvn verify`       | 验证构建结果  | 执行配置的质量检查等验证任务           |
| `mvn install`      | 安装到本地仓库 | 让本机其他项目可以引用该构件           |
| `mvn deploy`       | 发布到远程仓库 | 让其他开发者可以引用该构件            |
| `mvn site`         | 生成项目站点  | 生成项目文档和报告                |
| `mvn site:deploy`  | 发布项目站点  | 将生成的站点发布到指定位置            |

#### 2.1.2 依赖管理命令

|命令|作用|
|---|---|
|`mvn dependency:tree`|查看项目依赖树及依赖关系|
|`mvn dependency:list`|查看项目依赖列表|
|`mvn dependency:analyze`|分析依赖是否存在未声明或未使用的情况|
|`mvn dependency:resolve`|解析项目依赖|
|`mvn dependency:copy-dependencies`|将项目依赖复制到指定目录|
|`mvn versions:display-dependency-updates`|检查依赖是否存在更新版本|

#### 2.1.3 项目管理与配置命令

|命令|作用|
|---|---|
|`mvn archetype:generate`|根据模板创建 Maven 项目|
|`mvn help:effective-pom`|查看最终生效的 POM 配置|
|`mvn help:effective-settings`|查看最终生效的 settings 配置|
|`mvn help:active-profiles`|查看当前激活的 Profile|

#### 2.1.4 常用命令

|命令|作用|
|---|---|
|`mvn clean compile`|清理旧产物后重新编译|
|`mvn clean test`|清理后重新编译并测试|
|`mvn clean package`|清理后重新构建并打包|
|`mvn clean install`|清理后重新构建并安装到本地仓库|
|`mvn clean deploy`|清理后重新构建并发布到远程仓库|
### 2.2 pom.xml

POM 全称：**Project Object Model（项目对象模型）**，是 Maven 项目的核心配置文件。

Maven 读取 POM 文件，解析依赖，并通过插件完成编译、测试、打包等操作。

在这个文件中，通过`dependencies`标签来编写需要依赖的 JAR 包。

怎么知道需要的是哪个包呢？就像超市购物需要一个商品的完整编号一样，Maven 使用 `groupId`、`artifactId`、`version` 三个字段组成 **Maven 坐标（GAV）**，标识一个特定版本的依赖。例如下面：

``` xml
<dependencies>
    <dependency>
        <groupId>org.springframework</groupId>
        <artifactId>spring-core</artifactId>
        <version>5.3.9</version>
    </dependency>
</dependencies>
```

| 字段         | 含义      | 示例                  |
| ---------- | ------- | ------------------- |
| groupId    | 所属组织    | org.springframework |
| artifactId | 项目或库的名称 | spring-core         |
| version    | 版本号     | 5.3.9               |

就成功定位了这个 Spring 依赖配置。


## 3. 依赖管理

依赖管理要解决四件事：**用什么库、什么时候用、会带来哪些库、最终用哪个版本。**

### 3.1 依赖范围

在 `<dependency>` 中用 `<scope>` 指定范围，不写就默认是 `compile`。

| scope | 正式代码编译 | 测试编译与运行 | 正式运行 | 常见用途 |
| --- | --- | --- | --- | --- |
| `compile` | ✓ | ✓ | ✓ | 业务代码直接使用的库 |
| `provided` | ✓ | ✓ | — | Servlet API：编译时需要，运行时由 Tomcat 等容器提供 |
| `runtime` | — | ✓ | ✓ | JDBC 驱动：通过 JDBC 接口编程，运行时才加载驱动 |
| `test` | — | ✓ | — | JUnit 等测试库 |

例如，测试库只供测试使用，在它的 `<dependency>` 中写：

```xml
<scope>test</scope>
```

另有两个特殊值：
- `system` 通过 `systemPath` 指向本机 JAR，换台电脑就容易失效了
- `import` 用于导入 BOM，见 3.6。

### 3.2 依赖传递

```text
你的项目 → A → B
           直接  间接
```

声明 A 后，Maven 会读取 A 的 POM，把需要的 B 一起引入，这就是**传递依赖**。

- A 中声明为 `compile`、`runtime` 的依赖通常会传递；`provided`、`test` 的依赖不会传给你的项目。
- 传递后的范围还受你给 A 设置的范围影响：例如 A 是 `test`，带来的 B 也只供测试使用。
- 你的代码直接使用 B 时，也应在 POM 中直接声明 B。

### 3.3 排除依赖

例如，`spring-core` 会带来 `spring-jcl`。在 `spring-core` 的 `<dependency>` 中加入以下配置，就能切断这条依赖路径：

```xml
<exclusions>
    <exclusion>
        <groupId>org.springframework</groupId>
        <artifactId>spring-jcl</artifactId>
    </exclusion>
</exclusions>
```


### 3.4 可选依赖

假设你开发 A，A 依赖 B。在 **A 的 POM** 中，给 B 的 `<dependency>` 加上：

```xml
<optional>true</optional>
```

A 仍然使用 B；别人引入 A 时，不会自动得到 B。需要 B 的功能，就自行声明 B。

`exclusions` 是**使用者拒收**，`optional` 是**库作者不自动附送**。

### 3.5 版本冲突

没有显式版本管理时，Maven 按以下规则选择：

1. **最短路径优先**：离你的项目越近，优先级越高。
2. **路径一样长，先声明的优先**：按 POM 中依赖的声明顺序决定。

```text
你的项目
├── A → C:1.0
└── C:2.0       ← 直接依赖，路径更短，选 2.0
```

Maven 不会自动选择最新版。想指定版本，可以直接声明该依赖，或用下一节的 `dependencyManagement` 管理。

排查时运行 `mvn dependency:tree -Dverbose`，查看谁引入了它、最终选了哪个版本。

### 3.6 统一版本

**`properties`：给版本号起名字**

```xml
<properties>
    <spring.version>5.3.9</spring.version>
</properties>
```

设定好这个之后，依赖中就可以用 `<version>${spring.version}</version>` 引用，方便管理。

**`dependencyManagement`：统一规定版本，本身不引入依赖**

可以放在当前 POM，或放在父 POM 中让子项目继承：

```xml
<dependencyManagement>
    <dependencies>
        <dependency>
            <groupId>org.springframework</groupId>
            <artifactId>spring-core</artifactId>
            <version>${spring.version}</version>
        </dependency>
    </dependencies>
</dependencyManagement>
```

需要使用时，在 `<dependencies>` 中声明，便可以省略版本：

```xml
<dependencies>
    <dependency>
        <groupId>org.springframework</groupId>
        <artifactId>spring-core</artifactId>
    </dependency>
</dependencies>
```


**BOM：别人整理好的一组配套版本，直接导入**

在 `<dependencyManagement><dependencies>` 中加入：

```xml
<dependency>
    <groupId>org.springframework</groupId>
    <artifactId>spring-framework-bom</artifactId>
    <version>${spring.version}</version>
    <type>pom</type>
    <scope>import</scope>
</dependency>
```

导入后，声明它管理的 Spring 依赖时可以省略版本。

参考：[Maven 依赖机制](https://maven.apache.org/guides/introduction/introduction-to-dependency-mechanism.html)、[可选依赖与排除](https://maven.apache.org/guides/introduction/introduction-to-optional-and-excludes-dependencies.html)。

## 4. Nexus 私服仓库

公司内部资产，不适合发布到公开的 Maven 中央仓库。公司就可以搭建自己的 Maven 私服，统一管理这些构件。

**Nexus 是用于统一存储、代理、管理和共享软件构件的仓库管理工具。**

- **Hosted：宿主仓库**
	用于存放自己上传的构件。例如，公司自己开发的 JAR 包就可以发布到 Hosted 仓库。

- **Proxy：代理仓库**
	用于代理外部仓库，并缓存从外部获取的构件。例如，公司员工第一次下载 Gson 时，Nexus 从中央仓库获取 Gson，并将它缓存起来。其他员工再次下载相同版本时，就可以使用 Nexus 中的缓存。

- **Group：仓库组**
	开发者的仓库组，统一提供访问入口。

如果之前已经配置了阿里云的 `mirrorOf=*` 镜像，先备份配置，再将对应的镜像替换为 Nexus，避免两个全匹配镜像互相竞争。

```xml
<mirrors>
    <mirror>
        <id>maven-nexus</id>
        <mirrorOf>*</mirrorOf>
        <name>Nexus私服</name>
        <url>http://localhost:8081/repository/maven-public/</url>
    </mirror>
</mirrors>
```
