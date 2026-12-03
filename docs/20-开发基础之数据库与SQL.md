# 数据库与 SQL

## 1. 认识数据库

- **数据库（Database）：** 有组织地存储数据的集合，方便数据的查询、修改和管理。

- **SQL（Structured Query Language）：** 结构化查询语言，用于操作关系型数据库，实现数据的增删改查以及数据库结构的管理。

- **数据库管理系统（DBMS）：** 用于创建、操作和管理数据库的软件，负责数据的存储、访问、安全性和一致性，例如 MySQL、PostgreSQL。

假设这么一个场景，你是一个俱乐部的数据管理员。于是你理所应当地思考：一家俱乐部要记住哪些信息？

如果有人登记成为会员，就需要留下姓名和电话。有人预订场地，就要记下使用哪块场地、几点开始、用多久。这些记录就是这家俱乐部每天经营并保存下来的数据。

当你的俱乐部很小，客流量也不大，只有几条记录时，用一张电子表格就能管理。但如果这是一个大型的俱乐部，客单预订既有线上的也有线下的，几个人同时修改，又要避免同一个编号被重复使用，管理起来就复杂了。

这个时候就需要用到数据库，把数据集中保存，并配合管理软件处理查询、修改和多人访问。

**SQL**就是操作这些数据的语言。比如想知道“网球场的会员价是多少”，可以把问题写成 SQL，交给数据库系统查找，再拿回结果。

![SQL、数据库管理系统与数据库的关系](../assets/sql/overview-general.svg)

## 2. SQL

**SQL（Structured Query Language，结构化查询语言）** 是一种专门用来与关系型数据库进行交互的语言。

和 Python、C++等不同，SQL是一种声明式语言，用户只需描述“想要什么”，而不需要关心“如何实现”。

主要包括以下几类指令：

- **数据定义语言（DDL）**：如 `CREATE`、`ALTER`、`DROP`，用于管理数据库和表的结构。

- **数据查询语言（DQL）**：如 `SELECT`，用于查询表中的数据。

- **数据操作语言（DML）**：如 `INSERT`、`UPDATE`、`DELETE`，用于对表中的数据进行增、删、改。

- **数据控制语言（DCL）**：如 `GRANT`、`REVOKE`，用于管理用户的访问权限。

### 2.1 数据关系

在关系型数据库中，几张表可以通过编号关联起来。**主键（Primary Key）** 用来唯一标识表中的一条记录，**外键（Foreign Key）** 用来引用另一张表中的记录。

关系型数据库中的“关系”主要包括以下几种类型：

- **一对一（1:1）：** 一张表中的一条记录最多对应另一张表中的一条记录，例如学生与个人档案，通过外键和唯一约束实现。

- **一对多（1:N）：** 一张表中的一条记录可以对应另一张表中的多条记录，例如班级与学生，在多的一方设置外键。

- **多对多（M:N）：** 两张表中的记录可以相互对应多条记录，例如学生与课程，通过建立包含双方外键的中间表实现。

#### 2.1.1 一对一

一张表中的一条记录，最多对应另一张表中的一条记录，反过来也一样。例如，假设俱乐部规定一名会员最多拥有一张有效会员卡，一张卡也只属于一名会员，那么会员与有效会员卡就是一对一关系。

![会员与有效会员卡的一对一关系](../assets/sql/relation-one-to-one.svg)


#### 2.1.2 一对多

一张表中的一条记录，可以对应另一张表中的多条记录，而这些记录各自只对应前者的一条。例如，一名会员可以有多笔预订，每笔预订只属于一名会员。

![一名会员对应多笔预订的一对多关系](../assets/sql/relation-one-to-many.svg)

通常在“多”的一方保存外键。

#### 2.1.3 多对多

两边的一条记录都可以对应对方的多条记录。例如，一名会员可以使用多项设施，一项设施也可以被多名会员使用，会员与设施之间就是多对多关系。

这种关系通常通过一张中间表记录。在俱乐部数据中，预订表承担了这个作用，每笔预订同时保存会员编号 `memid` 和设施编号 `facid`，还记录了开始时间和时段数。

![会员和设施通过预订表建立多对多关系](../assets/sql/relation-many-to-many.svg)

这样就把多对多拆成了两个一对多：一名会员对应多笔预订，一项设施也对应多笔预订。查询时沿着预订表中的两个编号，就可以找到“谁使用了什么设施”。

### 2.2 关系型数据库（RDBMS）

以二维表（行和列）的形式组织和存储数据，通过主键、外键建立表之间的关系，通常使用 SQL 进行数据的增删改查，强调数据的一致性和完整性。

例如：

- MySQL：流行的开源关系型数据库，易于使用，生态成熟，常用于Web 网站、电商平台、后端开发。

- PostgreSQL：功能强大的开源关系型数据库，支持复杂查询、丰富的数据类型和良好的扩展性，常用于后端开发、数据分析、地理信息系统。

- Oracle：成熟的商业关系型数据库，具有强大的事务处理、高可用性和企业级管理能力，常用于银行、金融、大型企业系统。

### 2.3 非关系型数据库（NoSQL）

可以采用键值对、文档、列族、图等形式存储数据，具有数据结构灵活、易于水平扩展等特点。

例如：
- Redis：键值对（Key-Value）存储，在内存中存储数据，读写速度快，常用于缓存、排行榜、会话管理。
- MongoDB：文档（Document）存储，使用类似 JSON 的 BSON 文档存储数据，结构灵活，常用于内容管理、商品信息管理。
- Neo4j：图（Graph）存储，使用节点、关系和属性存储数据，擅长处理复杂的数据关系，常用于知识图谱、社交网络、推荐系统。
- Cassandra：分布式存储，具有较强的水平扩展能力，适合大规模数据存储和高并发写入。

## 3. PostgreSQL

本文使用兼容更标准、功能更强大的 PostgreSQL 作为主要的数据库示例。

官方下载页：[https://www.postgresql.org/download/](https://www.postgresql.org/download/)

MacOS 和 Linux 用户直接按照官网教程下载安装，基本上不会有太大问题。

Windows 用户如果电脑用户名设置成了中文可能会遇到非常麻烦的各种问题（），因此这里建议安装 WSL，拉起Ubuntu 后运行 PostgreSQL。以下为面向 Windows 用户的教程，可自行选择跳过。

### 3.1 安装 WSL

在 Windows 中以管理员身份打开 PowerShell，安装 WSL 和 Ubuntu。安装过程如果提示重启，先重启电脑再继续。

```powershell
wsl --install -d Ubuntu
```

首次打开 Ubuntu 时，按提示创建 Linux 用户名和密码。输入密码时终端不会显示字符，输入完按回车即可。如果已经安装并能进入 Ubuntu，可以跳过这一步。[WSL 安装说明](https://learn.microsoft.com/windows/wsl/install)

之后从开始菜单打开 Ubuntu，或者在 PowerShell 中运行下面的命令进入它。后面的 bash 命令都需要在 Ubuntu 里执行。

```powershell
wsl -d Ubuntu
```

### 3.2 安装数据库

先更新 Ubuntu 的软件包列表，再安装 PostgreSQL。`postgresql-contrib` 提供扩展工具，`curl` 用来下载后面的练习数据。这里使用 Ubuntu 软件源提供的版本。[Ubuntu 安装说明](https://www.postgresql.org/download/linux/ubuntu/)

```bash
sudo apt update
sudo apt install postgresql postgresql-contrib curl
```

安装后启动数据库服务，检查服务状态和客户端版本。以后重新进入 WSL，连接失败时也可以先检查服务是否启动。

```bash
sudo service postgresql start
sudo service postgresql status
psql --version
```

### 3.3 进入 psql

`psql` 是操作 PostgreSQL 的命令行客户端。Ubuntu 安装时会创建名为 `postgres` 的系统用户和数据库管理员角色，通过下面的命令，从系统用户连接本机数据库。

```bash
sudo -u postgres psql -d postgres
```

看到 `postgres=#` 就表示已经进入客户端。此时可以输入 SQL。先让数据库返回它的版本信息，熟悉一下执行方式。

```sql
SELECT version();
```

结束返回则输入 `\q`，回到 Ubuntu 终端。接下来下载数据的命令需要在 Ubuntu 终端中运行。

### 3.4 PostgreSQL Exercises

#### 3.4.1 数据基本说明

为了让大家更好地上手，我们选择使用PostgreSQL官方提供的 [PostgreSQL Exercises](https://pgexercises.com/) 这个俱乐部数据进行讲解，可以打开[官方数据说明](https://pgexercises.com/gettingstarted.html)，也可以直接下载官网的 [clubdata.sql](https://pgexercises.com/dbfiles/clubdata.sql)。这个文件包含建库、建表和写入初始记录的 SQL。

先在 Ubuntu 的个人目录下创建练习文件夹，再把脚本下载到该文件夹中。

```bash
mkdir -p ~/sql-practice
cd ~/sql-practice
curl -fL https://pgexercises.com/dbfiles/clubdata.sql -o clubdata.sql
```

这个脚本来自较早的 PostgreSQL 版本，其中有一行 `SET default_with_oids = false;`，如果下载的 PostgreSQL 是较新版本的话有可能会不支持这个设置。可以执行如下命令：

```bash
sed '/^SET default_with_oids = false;/d' clubdata.sql > clubdata-current.sql
```

```bash
sudo -u postgres psql -v ON_ERROR_STOP=1 -d postgres < clubdata-current.sql
```

导入成功后连接练习数据库。

```bash
sudo -u postgres psql -d exercises
```

#### 3.4.2 数据表说明

俱乐部的数据分为`members`、`facilities`和`bookings`三张表，放在名为 `cd` 的 schema 下。

**Schema 是数据库内部组织表的命名空间**，因此 `cd.members` 就是 `cd` 中的 `members` 表。

![俱乐部数据表及字段关系](../assets/sql/club-schema.png)

## 4. 数据类型

### 4.1 常用类型

PostgreSQL 支持数值、字符、日期与时间、布尔等数据类型。每一列都需要指定类型，例如会员编号用整数，姓名用文本，入会时间用日期时间。常用类型如下。

- **整数类型**

  - `INTEGER`（或 `INT`）：4 字节，范围为 $[-2^{31}, 2^{31}-1]$，常用于编号和次数。
  - `BIGINT`：8 字节，范围为 $[-2^{63}, 2^{63}-1]$，适合保存更大的整数。
  - `SMALLINT`：2 字节，范围为 $[-2^{15}, 2^{15}-1]$。
  - PostgreSQL 不支持 `UNSIGNED` 关键字，这三种整数类型均为有符号类型。

- **小数类型**

  - `REAL`：4 字节，单精度浮点数，保存近似值。
  - `DOUBLE PRECISION`：8 字节，双精度浮点数，精度高于 REAL，同样保存近似值。
  - `NUMERIC(p, s)`（或 `DECIMAL(p, s)`）：保存精确小数，适合金额计算。`p` 是总位数，`s` 是小数位数，例如 `NUMERIC(10, 2)` 允许十位数字，其中两位在小数点后。

- **字符类型**

  - `CHAR(n)`：定长字符串，不足 n 个字符时用空格补齐。
  - `VARCHAR(n)`：变长字符串，最多保存 n 个字符。
  - `TEXT`：变长字符串，不需要指定最大长度，适合姓名、地址和正文等文本。
  - 电话和邮编通常也用文本保存，以便保留前导零和分隔符。

- **日期与时间类型**

  - `DATE`：只保存日期，例如 `2012-09-01`。
  - `TIME`：只保存一天中的时间，例如 `08:30:00`。
  - `TIMESTAMP`：保存日期和时间，不保存时区，例如 `2012-09-01 08:30:00`。
  - `TIMESTAMPTZ`：保存具体时刻和时区。
  - `INTERVAL`：保存时间间隔，例如 `30 minutes`、`3 days`，可以与日期时间相加或相减。

- **布尔类型**

  - `BOOLEAN`：保存 `TRUE` 或 `FALSE`，常用于“是否启用”“是否付款”等状态。

- **其他常用类型**

  - `UUID`：保存通用唯一标识符，可用于会员或订单的编号。
  - `JSON`、`JSONB`：保存 JSON 数据，例如包含多项属性的会员扩展资料。
  - 数组：在一列中保存多个同类元素，例如 `TEXT[]` 可以保存多个文本标签。
  - 枚举：将取值限制在预先定义的一组值中，例如预订状态可以限定为待确认、已确认、已取消。

### 4.2 空值 NULL

SQL 用 NULL 表示缺失或未知。判断空值使用 `列名 IS NULL`，判断非空使用 `列名 IS NOT NULL`，不能通过 `= NULL` 判断相等。

COALESCE 返回参数中第一个非空值，写法为 `COALESCE(值1, 值2, ...)`。例如，第一个值缺失时，下面的查询返回“未填写”。

```sql
SELECT COALESCE(NULL::text, '未填写');
```

`CAST(值 AS 类型)` 用于转换类型，PostgreSQL 还支持 `值::类型`。例如 `42::text` 将整数 42 转换成文本，便于与其他字符串一起处理。

## 5. 主键、外键和索引

### 5.1 主键（Primary Key）

主键用于唯一标识表中的每一行，要求**唯一且非空**。定义单列主键时，在类型后面写 `PRIMARY KEY`，例如 `id INTEGER PRIMARY KEY`。一张表只能有一个主键，但这个主键可以由多列组成。

建立一个新表的时候，`CREATE TABLE` 的括号中依次写列名、类型和约束。

用 SERIAL 可以自动生成编号。

```sql
CREATE SCHEMA demo;

CREATE TABLE demo.students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INTEGER CHECK (age >= 0),
    telephone TEXT,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

SERIAL 通过序列生成整数编号，更大范围可以使用 BIGSERIAL。也可以写成 `INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY`，由 identity 列生成编号，PRIMARY KEY 保证唯一。

**联合主键**由多个字段共同标识一条记录。例如选课表中，一名学生只能选同一门课一次，就可以用 `(student_id, course_id)` 作为主键。单独的学生编号可以重复，课程编号也可以重复，但二者的组合不能重复。

下面先建课程表，再建选课表。

```sql
CREATE TABLE demo.courses (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL
);

CREATE TABLE demo.enrollments (
    student_id INTEGER,
    course_id INTEGER,
    score NUMERIC(5, 2),
    PRIMARY KEY (student_id, course_id)
);
```

### 5.2 外键（Foreign Key）

外键用来引用另一张表的记录，保证**引用的数据存在**。

基本写法是 `列名 类型 REFERENCES 被引用表(列名)`。例如，选课表中的学生编号应该能在学生表中找到。

已有表可以通过 ALTER TABLE 添加外键。下面的命令分别约束学生编号和课程编号，插入选课记录时，数据库就会检查学生与课程是否存在。

```sql
ALTER TABLE demo.enrollments
ADD CONSTRAINT enrollments_student_fk
FOREIGN KEY (student_id) REFERENCES demo.students(id);

ALTER TABLE demo.enrollments
ADD CONSTRAINT enrollments_course_fk
FOREIGN KEY (course_id) REFERENCES demo.courses(id);
```

删除被引用的记录时，可以通过外键的 ON DELETE 选项规定怎样处理关联记录。

**级联删除**表示删除主表的一行时，同时删除引用它的行。

例如，一份联系方式只属于一名学生，学生被删除后，这份联系方式也一起删除。下面的 student_id 同时是主键和外键，保证每名学生最多有一份联系方式。

```sql
CREATE TABLE demo.student_contacts (
    student_id INTEGER PRIMARY KEY
        REFERENCES demo.students(id) ON DELETE CASCADE,
    email TEXT
);
```

常见选项如下。

- `ON DELETE CASCADE`：删除被引用记录时，一起删除引用它的记录。
- `ON DELETE SET NULL`：删除被引用记录时，将外键设为 NULL，要求外键列允许空值。
- `ON DELETE RESTRICT`：存在关联记录时阻止删除。
- `ON UPDATE CASCADE`：被引用的键更新时，同步更新对应的外键。

### 5.3 索引（Index）

索引帮助数据库更快地定位记录。可以把它理解为书后的索引：先根据关键词找到位置，再读取对应内容。创建索引的基本写法是 `CREATE INDEX 索引名 ON 表名(列名)`。

如果经常按学生姓名查找，可以在 name 上建立索引。索引名可以自行指定，下面用表名与字段名组合命名。

```sql
CREATE INDEX students_name_idx ON demo.students(name);
```

PostgreSQL 会为主键和唯一约束自动建立唯一索引，普通外键列不会自动建立索引。索引需要额外空间，写入时也要维护，因此应根据常见查询选择。

## 6. 基础查询

### 6.1 SELECT 和 FROM

SELECT 指定结果包含哪些列，FROM 指定数据来源。语法模板中的中文是占位说明，写查询时换成实际名称。

```sql
SELECT 列名1, 列名2
FROM 表名;
```

例如，要查看学生姓名和年龄，就选择 name、age 两列。结果每行对应一名学生。

```sql
SELECT name, age FROM demo.students;
```

`SELECT *` 返回全部列。SQL 关键字不区分大小写，字符串使用单引号，语句通常以分号结束。

::: sql-practice basic-selectall

#### 第 1 题 · 查询整张设施表

**题目描述**

查询 cd.facilities 表中的全部信息。

[做题](https://pgexercises.com/questions/basic/selectall.html)

:::

::: details 答案与解析

SELECT * 选择所有列，FROM 指定数据来源。结果包含表中的全部记录，未指定 ORDER BY 时不保证返回顺序。

```sql
select * from cd.facilities;
```

[官网原题与讨论](https://pgexercises.com/questions/basic/selectall.html)

:::

::: sql-practice basic-selectspecific

#### 第 2 题 · 只查看设施名称和会员费用

**题目描述**

列出所有设施的名称与会员使用费用，只返回 name 和 membercost 两列。

[做题](https://pgexercises.com/questions/basic/selectspecific.html)

:::

::: details 答案与解析

在 SELECT 后列出需要的列，用逗号分隔。查询仍然读取所有设施，但输出仅保留指定字段。

```sql
select name, membercost from cd.facilities;
```

[官网原题与讨论](https://pgexercises.com/questions/basic/selectspecific.html)

:::

### 6.2 表达式与别名

SELECT 可以返回计算结果，`AS 别名` 给结果列命名。基本写法为 `SELECT 表达式 AS 别名 FROM 表名`。

例如，将当前年龄加 1，并把结果列命名为 next_age。这个计算不会修改表中的年龄。

```sql
SELECT name, age + 1 AS next_age FROM demo.students;
```

### 6.3 WHERE

WHERE 筛选记录，只保留条件成立的行。条件中可以使用 `=`、`<>`、`>`、`>=`、`<`、`<=` 等比较运算符。

```sql
SELECT 列名
FROM 表名
WHERE 条件;
```

例如，查询年龄至少为 18 的学生，在 WHERE 中写 `age >= 18`。

```sql
SELECT name, age FROM demo.students WHERE age >= 18;
```

::: sql-practice basic-where

#### 第 3 题 · 筛选向会员收费的设施

**题目描述**

找出所有向会员收取使用费用的设施，返回其全部信息。

[做题](https://pgexercises.com/questions/basic/where.html)

:::

::: details 答案与解析

用 WHERE membercost > 0 保留收费设施。WHERE 针对每行判断条件，满足条件的行才进入结果。

```sql
select * from cd.facilities where membercost > 0;
```

[官网原题与讨论](https://pgexercises.com/questions/basic/where.html)

:::

### 6.4 AND、OR 和 NOT

多个条件可以组合使用：AND 要求同时成立，OR 要求至少一项成立，NOT 对条件取反。AND 优先于 OR，混合使用时可以加括号明确顺序。

例如，查询年龄在 18 至 22 岁之间的学生，用 AND 连接上下界。

```sql
SELECT name, age
FROM demo.students
WHERE age >= 18 AND age <= 22;
```

::: sql-practice basic-where2

#### 第 4 题 · 组合两个筛选条件

**题目描述**

找出向会员收费，并且会员费用低于每月维护费 1/50 的设施。返回 facid、name、membercost、monthlymaintenance。

[做题](https://pgexercises.com/questions/basic/where2.html)

:::

::: details 答案与解析

AND 要求两个条件同时成立。除数写成 50.0 可以清楚表达小数计算，SELECT 决定返回哪些列，WHERE 决定保留哪些行。

```sql
select facid, name, membercost, monthlymaintenance
    from cd.facilities
    where
        membercost > 0 and
        (membercost < monthlymaintenance/50.0);
```

[官网原题与讨论](https://pgexercises.com/questions/basic/where2.html)

:::

### 6.5 IN 和 BETWEEN

`列名 IN (值1, 值2)` 检查是否等于列表中的某个值。`列名 BETWEEN 下界 AND 上界` 检查是否在范围内，包含两端。

例如，只查询 18 岁或 20 岁的学生，可以用 IN 列出两个值。

```sql
SELECT name, age FROM demo.students WHERE age IN (18, 20);
```

::: sql-practice basic-where4

#### 第 6 题 · 匹配多个编号

**题目描述**

查询编号为 1 或 5 的设施的全部信息，尝试不用 OR。

[做题](https://pgexercises.com/questions/basic/where4.html)

:::

::: details 答案与解析

IN (1, 5) 检查字段是否等于列表中的任意一个值，适合枚举多个可接受值。

```sql
select *
    from cd.facilities
    where
        facid in (1,5);
```

[官网原题与讨论](https://pgexercises.com/questions/basic/where4.html)

:::

## 7. 分类与排序

### 7.1 CASE

CASE 根据条件返回不同结果，可以用于生成分类标签。多个 WHEN 按顺序判断，返回第一个成立分支的结果。没有分支成立时返回 ELSE 的值，省略 ELSE 则返回 NULL。

```sql
CASE
    WHEN 条件1 THEN 结果1
    WHEN 条件2 THEN 结果2
    ELSE 默认结果
END
```

例如，把学生年龄分为成年和未成年两类，分类结果作为一个新列显示。

```sql
SELECT name,
       CASE WHEN age >= 18 THEN '成年'
            ELSE '未成年' END AS age_group
FROM demo.students;
```

::: sql-practice basic-classify

#### 第 7 题 · 给设施标注费用档位

**题目描述**

按每月维护费为设施分类。大于 100 美元标为 expensive，其余标为 cheap，返回设施名称和分类。

[做题](https://pgexercises.com/questions/basic/classify.html)

:::

::: details 答案与解析

CASE 为每行计算一个分类值，WHEN 判断条件，THEN 和 ELSE 提供结果，AS cost 给计算列命名。官网题面末句提到维护费，但示例结果和答案输出的是 name、cost，这里按示例结果练习。

```sql
select name,
    case when (monthlymaintenance > 100) then
        'expensive'
    else
        'cheap'
    end as cost
    from cd.facilities;
```

[官网原题与讨论](https://pgexercises.com/questions/basic/classify.html)

:::

### 7.2 DISTINCT

DISTINCT 去除结果中的重复行，写在 SELECT 后。选择多列时，只有全部输出列都相同，才算重复。

例如，想知道学生中出现过哪些年龄，只选择 age 并去重。

```sql
SELECT DISTINCT age FROM demo.students;
```

### 7.3 ORDER BY 和 LIMIT

ORDER BY 指定排序列，ASC 表示升序，也是默认值，DESC 表示降序。LIMIT 限制返回行数，通常与排序一起使用。

```sql
SELECT 列名 FROM 表名
ORDER BY 排序列 DESC
LIMIT 行数;
```

例如，查询年龄最大的三名学生，先按年龄降序，再按编号处理同龄情况。

```sql
SELECT name, age FROM demo.students
ORDER BY age DESC, id
LIMIT 3;
```

::: sql-practice basic-unique

#### 第 9 题 · 姓氏去重并排序

**题目描述**

从会员表中取按姓氏升序排列的前 10 个不同姓氏，结果中不能重复。

[做题](https://pgexercises.com/questions/basic/unique.html)

:::

::: details 答案与解析

DISTINCT 对输出的姓氏去重，ORDER BY surname 决定顺序，LIMIT 10 限制输出数量。先明确排序，前 10 个才有确定含义。

```sql
select distinct surname
    from cd.members
order by surname
limit 10;
```

[官网原题与讨论](https://pgexercises.com/questions/basic/unique.html)

:::

### 7.4 UNION

UNION 将两次查询的结果上下合并，并去除重复行。两边列数应相同，对应列的类型要兼容。UNION ALL 保留重复行。

例如，把两组固定数字合并，可以直接看到 UNION 的去重效果，结果只包含 1 和 2。

```sql
SELECT 1 AS number
UNION
SELECT 1
UNION
SELECT 2;
```

::: sql-practice basic-union

#### 第 10 题 · 合并两次查询的结果

**题目描述**

将所有会员姓氏与所有设施名称合并成一列。

[做题](https://pgexercises.com/questions/basic/union.html)

:::

::: details 答案与解析

UNION 把两个查询的行合在一起，并去除重复结果。两边列数应相同，对应列类型要兼容。需要保留重复行时使用 UNION ALL。

```sql
select surname
    from cd.members
union
select name
    from cd.facilities;
```

[官网原题与讨论](https://pgexercises.com/questions/basic/union.html)

:::

## 8. 字符串

### 8.1 拼接与大小写

`文本1 || 文本2` 拼接字符串，`UPPER(文本)` 转为大写，`LOWER(文本)` 转为小写。

例如，拼接两个英文单词，再将一段文本转换成大写。

```sql
SELECT 'Hello' || ' ' || 'SQL' AS greeting, UPPER('Alice') AS name;
```

::: sql-practice string-concat

#### 第 62 题 · 格式化会员姓名

**题目描述**

将所有会员姓名输出为 'Surname, Firstname'，即姓、逗号、空格、名。

[做题](https://pgexercises.com/questions/string/concat.html)

:::

::: details 答案与解析

使用

```sql
select surname || ', ' || firstname as name from cd.members
```

[官网原题与讨论](https://pgexercises.com/questions/string/concat.html)

:::

### 8.2 LIKE 和 ILIKE

`文本列 LIKE '匹配模式'` 用于简单的字符串搜索。模式中的 % 匹配任意长度文本，_ 匹配单个字符。ILIKE 使用同样的模式，并忽略大小写。

例如，`A%` 表示以 A 开头，`%a%` 表示包含 a，`A_` 表示以 A 开头且共两个字符。

```sql
SELECT name FROM demo.students WHERE name LIKE 'A%';
```

::: sql-practice basic-where3

#### 第 5 题 · 按名称搜索设施

**题目描述**

找出名称中包含单词 Tennis 的所有设施，返回全部列。

[做题](https://pgexercises.com/questions/basic/where3.html)

:::

::: details 答案与解析

LIKE 的 % 匹配任意长度的字符串，因此 %Tennis% 可以匹配开头、中间或结尾出现 Tennis 的名称。

```sql
select *
    from cd.facilities
    where
        name like '%Tennis%';
```

[官网原题与讨论](https://pgexercises.com/questions/basic/where3.html)

:::

::: sql-practice string-like

#### 第 63 题 · 按名称前缀查找

**题目描述**

查询名称以 Tennis 开头的所有设施，返回全部列。

[做题](https://pgexercises.com/questions/string/like.html)

:::

::: details 答案与解析

LIKE 'Tennis%' 固定前缀，并允许后面跟任意长度的字符串。它与 %Tennis% 的包含匹配范围不同。

```sql
select * from cd.facilities where name like 'Tennis%';
```

[官网原题与讨论](https://pgexercises.com/questions/string/like.html)

:::

::: sql-practice string-case

#### 第 64 题 · 忽略大小写查找

**题目描述**

忽略大小写，查找名称以 tennis 开头的设施，返回全部列。

[做题](https://pgexercises.com/questions/string/case.html)

:::

::: details 答案与解析

官网使用 UPPER(name) LIKE 'TENNIS%' 将名称统一成大写后匹配。PostgreSQL 也提供 ILIKE，可以直接表达不区分大小写的模式匹配。

```sql
select * from cd.facilities where upper(name) like 'TENNIS%';
```

[官网原题与讨论](https://pgexercises.com/questions/string/case.html)

:::

### 8.3 SUBSTR

`SUBSTR(文本, 起始位置, 长度)` 截取指定部分，字符位置从 1 开始。LEFT(文本, 长度) 也可以提取开头的若干字符。

例如，从 PostgreSQL 的第一个字符开始取四个字符，得到 Post。

```sql
SELECT SUBSTR('PostgreSQL', 1, 4);
```

::: sql-practice string-substr

#### 第 67 题 · 按姓氏首字母计数

**题目描述**

统计每个姓氏首字母对应的会员人数，按字母排序，不需要输出人数为 0 的字母。

[做题](https://pgexercises.com/questions/string/substr.html)

:::

::: details 答案与解析

SUBSTR(surname, 1, 1) 提取第一个字符，按这个结果分组后 COUNT(*)。官网使用从 1 开始的字符串位置。

```sql
select substr (mems.surname,1,1) as letter, count(*) as count
    from cd.members mems
    group by letter
    order by letter
```

[官网原题与讨论](https://pgexercises.com/questions/string/substr.html)

:::

### 8.4 LPAD

`LPAD(文本, 目标长度, 填充文本)` 在左侧补齐到指定长度。输入超过目标长度时会被截断。

例如，把 42 转成文本，再在左边补零，得到五位字符串 00042。

```sql
SELECT LPAD(42::text, 5, '0');
```

::: sql-practice string-pad

#### 第 66 题 · 给邮编补前导零

**题目描述**

会员表的邮编按数值存储，导致前导零丢失。取出全部邮编，不足 5 位的在左侧补 0，按补齐后的邮编排序。

[做题](https://pgexercises.com/questions/string/pad.html)

:::

::: details 答案与解析

先把数值 CAST 为文本，再用 LPAD(..., 5, '0') 从左侧补齐。超过目标长度时 LPAD 会截断，因此这种写法依赖本题邮编最多五位的条件。邮编在应用中通常应使用文本类型保存。

```sql
select lpad(cast(zipcode as char(5)),5,'0') zip from cd.members order by zip
```

[官网原题与讨论](https://pgexercises.com/questions/string/pad.html)

:::

### 8.5 正则匹配与替换

`文本 ~ '正则表达式'` 检查文本是否匹配正则。`REGEXP_REPLACE(文本, 模式, 替换文本, 'g')` 替换全部匹配。

例如，从 A1B2 中删去所有数字，得到 AB。

```sql
SELECT REGEXP_REPLACE('A1B2', '[0-9]', '', 'g');
```

::: sql-practice string-reg

#### 第 65 题 · 找出带括号的电话号码

**题目描述**

找出电话号码中包含左括号或右括号的会员，返回会员编号和电话号码，按会员编号排序。

[做题](https://pgexercises.com/questions/string/reg.html)

:::

::: details 答案与解析

正则表达式 [()] 匹配任意一个括号。~ 表示区分大小写的正则匹配，也可以用两个 LIKE 条件结合 OR 完成这道题。

```sql
select memid, telephone from cd.members where telephone ~ '[()]';
```

[官网原题与讨论](https://pgexercises.com/questions/string/reg.html)

:::

### 8.6 TRANSLATE

`TRANSLATE(文本, 待替换字符, 对应字符)` 按字符逐个替换。如果第三个参数为空字符串，会删掉第二个参数列出的所有字符。

例如，从 a-b c 中删除连字符和空格，得到 abc。

```sql
SELECT TRANSLATE('a-b c', '- ', '');
```

::: sql-practice string-translate

#### 第 68 题 · 清理电话号码

**题目描述**

列出会员编号与清理后的电话，删除号码里的连字符、左右括号和空格，按会员编号排序。

[做题](https://pgexercises.com/questions/string/translate.html)

:::

::: details 答案与解析

TRANSLATE(telephone, '-() ', '') 将这些字符删除。也可使用带 g 标志的 REGEXP_REPLACE 删除全部匹配字符，省略 g 时通常只替换第一次匹配。

```sql
select memid, translate(telephone, '-() ', '') as telephone
    from cd.members
    order by memid;
```

[官网原题与讨论](https://pgexercises.com/questions/string/translate.html)

:::

## 9. 日期与时间

### 9.1 时间戳与比较

`TIMESTAMP '日期 时间'` 表示时间戳字面量。例如下面返回一个指定日期的中午时间。

```sql
SELECT TIMESTAMP '2024-01-15 12:00:00';
```

::: sql-practice date-timestamp

#### 第 52 题 · 构造时间戳

**题目描述**

生成表示 2012 年 8 月 31 日凌晨 1 点的 timestamp 值。

[做题](https://pgexercises.com/questions/date/timestamp.html)

:::

::: details 答案与解析

TIMESTAMP 后接字符串字面量，可以明确指定日期时间的类型，避免它只被当作普通文本。

```sql
select timestamp '2012-08-31 01:00:00';
```

[官网原题与讨论](https://pgexercises.com/questions/date/timestamp.html)

:::

日期时间可以直接比较。整月范围通常写成 `时间列 >= 月初 AND 时间列 < 下月月初`，这样可以包含月末当天的所有时间。

::: sql-practice basic-date

#### 第 8 题 · 按入会日期筛选

**题目描述**

列出从 2012 年 9 月 1 日起加入的会员，返回 memid、surname、firstname、joindate。

[做题](https://pgexercises.com/questions/basic/date.html)

:::

::: details 答案与解析

时间戳可以直接比较。>= 包含 9 月 1 日零点，与官网答案的边界一致。

```sql
select memid, surname, firstname, joindate
    from cd.members
    where joindate >= '2012-09-01';
```

[官网原题与讨论](https://pgexercises.com/questions/basic/date.html)

:::

### 9.2 INTERVAL

INTERVAL 表示时间间隔。`时间戳 + 时间间隔` 得到新的时间戳，`时间戳 - 时间戳` 得到时间间隔，间隔还可以乘以数值。

例如，在中午十二点的基础上加两个半小时。

```sql
SELECT TIMESTAMP '2024-01-15 12:00:00' + 2 * INTERVAL '30 minutes';
```

::: sql-practice date-interval

#### 第 53 题 · 计算时间戳之差

**题目描述**

计算 timestamp '2012-08-31 01:00:00' 减去 timestamp '2012-07-30 01:00:00' 的结果。

[做题](https://pgexercises.com/questions/date/interval.html)

:::

::: details 答案与解析

两个 timestamp 相减得到 interval，可以表示相差的天数、小时等。

```sql
select timestamp '2012-08-31 01:00:00' - timestamp '2012-07-30 01:00:00' as interval;
```

[官网原题与讨论](https://pgexercises.com/questions/date/interval.html)

:::

::: sql-practice date-endtimes

#### 第 59 题 · 计算预订结束时间

**题目描述**

查询系统中最后结束的 10 笔预订，返回开始和结束时间，先按结束时间降序，再按开始时间降序。

[做题](https://pgexercises.com/questions/date/endtimes.html)

:::

::: details 答案与解析

结束时间等于 starttime + slots * INTERVAL '30 minutes'。计算后排序并 LIMIT 10，得到最后结束的十笔预订。

```sql
select starttime, starttime + slots*(interval '30 minutes') endtime
    from cd.bookings
    order by endtime desc, starttime desc
    limit 10
```

[官网原题与讨论](https://pgexercises.com/questions/date/endtimes.html)

:::

### 9.3 EXTRACT

`EXTRACT(字段 FROM 日期时间)` 提取 YEAR、MONTH、DAY 等部分。对 INTERVAL 提取 EPOCH，则得到完整间隔的总秒数。

例如，提取一月十五日的日字段，结果是 15。

```sql
SELECT EXTRACT(DAY FROM TIMESTAMP '2024-01-15 12:00:00');
```

::: sql-practice date-extract

#### 第 55 题 · 提取日期中的日

**题目描述**

从 timestamp '2012-08-31' 提取该月的第几日，以整数返回。

[做题](https://pgexercises.com/questions/date/extract.html)

:::

::: details 答案与解析

EXTRACT(DAY FROM ...) 提取日字段。若需要保证结果是整数类型，可以显式 CAST 为 integer。

```sql
SELECT CAST(EXTRACT(DAY FROM TIMESTAMP '2012-08-31') AS integer);
```

[官网原题与讨论](https://pgexercises.com/questions/date/extract.html)

:::

::: sql-practice date-interval2

#### 第 56 题 · 把时间差换成秒

**题目描述**

计算 2012-08-31 01:00:00 到 2012-09-02 00:00:00 之间相差多少秒。

[做题](https://pgexercises.com/questions/date/interval2.html)

:::

::: details 答案与解析

先得到 interval，再通过 EXTRACT(EPOCH FROM interval) 取总秒数。直接提取 SECOND 只得到秒字段，无法表达整个时间间隔。

```sql
select extract(epoch from (timestamp '2012-09-02 00:00:00' - '2012-08-31 01:00:00'));
```

[官网原题与讨论](https://pgexercises.com/questions/date/interval2.html)

:::

提取出的月份可以作为后面分组统计的依据。如果数据跨越多年，应同时考虑年份。



### 9.4 DATE_TRUNC

`DATE_TRUNC('单位', 时间戳)` 将时间截到指定单位。单位可以是 month、day、hour 等。截到 month 会得到当月第一天零点，适合按年月分组。

例如，将一月十五日截到月初，得到一月一日零点。

```sql
SELECT DATE_TRUNC('month', TIMESTAMP '2024-01-15 12:00:00');
```



::: sql-practice date-daysremaining

#### 第 58 题 · 计算本月剩余天数

**题目描述**

给定 timestamp '2012-02-11 01:00:00'，计算本月还剩多少天，当天无论经过多久都按完整一天算。返回一个 interval。

[做题](https://pgexercises.com/questions/date/daysremaining.html)

:::

::: details 答案与解析

DATE_TRUNC('month', ...) 得到月初，加一个月得到下月月初。再减去截到当天零点的时间，就能把当天完整计入。

```sql
select (date_trunc('month',ts.testts) + interval '1 month')
        - date_trunc('day', ts.testts) as remaining
    from (select timestamp '2012-02-11 01:00:00' as testts) ts
```

[官网原题与讨论](https://pgexercises.com/questions/date/daysremaining.html)

:::

### 9.5 GENERATE_SERIES

`GENERATE_SERIES(起点, 终点, 步长)` 返回连续的一组值，包含能按步长到达的终点。它能生成数字序列，也能生成日期时间序列。

例如，从 1 到 5 每次增加 1，会返回五行数字。

```sql
SELECT * FROM GENERATE_SERIES(1, 5, 1);
```

生成日期时，可以传入两个时间戳，并将步长写为 `INTERVAL '1 day'` 或 `INTERVAL '1 month'`。

::: sql-practice date-series

#### 第 54 题 · 生成十月的日期

**题目描述**

列出 2012 年 10 月的所有日期。可以返回零点的时间戳，也可以返回 date。

[做题](https://pgexercises.com/questions/date/series.html)

:::

::: details 答案与解析

GENERATE_SERIES 接受起点、终点和步长，按 1 day 生成序列。终点包含在内，因此用 10 月 31 日作为最后一天。

```sql
select generate_series(timestamp '2012-10-01', timestamp '2012-10-31', interval '1 day') as ts;
```

[官网原题与讨论](https://pgexercises.com/questions/date/series.html)

:::

::: sql-practice date-daysinmonth

#### 第 57 题 · 计算每个月有多少天

**题目描述**

列出 2012 年每个月的天数。第一列是整数月份，第二列用 interval 表示该月长度。

[做题](https://pgexercises.com/questions/date/daysinmonth.html)

:::

::: details 答案与解析

先每隔一个月生成月初，用下个月月初减去本月月初得到实际天数。月份长度不同，不能统一写成 30 天。题目要求整数月份，这里为 EXTRACT 结果补上 integer 转换。

```sql
select     cast(extract(month from cal.month) as integer) as month,
    (cal.month + interval '1 month') - cal.month as length
    from
    (
        select generate_series(timestamp '2012-01-01', timestamp '2012-12-01', interval '1 month') as month
    ) cal
order by month;
```

[官网原题与讨论](https://pgexercises.com/questions/date/daysinmonth.html)

:::

## 10. 聚合函数

### 10.1 COUNT

COUNT 将多行数据汇总成数量，几种写法的计数对象不同。

- `COUNT(*)`：统计行数。
- `COUNT(列名)`：统计这一列非空的行数。
- `COUNT(DISTINCT 列名)`：统计这一列不同的非空值数量。

例如，统计学生总数，同时统计填写了电话的人数。

```sql
SELECT COUNT(*) AS total, COUNT(telephone) AS with_phone
FROM demo.students;
```

可以先使用 WHERE 筛选，再计数。

::: sql-practice aggregates-count

#### 第 30 题 · 统计设施总数

**题目描述**

统计设施表中一共有多少个设施，只返回总数。

[做题](https://pgexercises.com/questions/aggregates/count.html)

:::

::: details 答案与解析

COUNT(*) 对输入行计数，无论某列是否为 NULL。它返回一个汇总结果。

```sql
select count(*) from cd.facilities;
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/count.html)

:::

::: sql-practice aggregates-count2

#### 第 31 题 · 统计高访客费用设施

**题目描述**

统计访客费用大于或等于 10 的设施数量。

[做题](https://pgexercises.com/questions/aggregates/count2.html)

:::

::: details 答案与解析

WHERE 先筛出 guestcost >= 10 的行，再用 COUNT(*) 计数。

```sql
select count(*) from cd.facilities where guestcost >= 10;
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/count2.html)

:::

如果要数“有多少不同的人”，应先明确是否存在同一人在多行中重复出现的情况。

::: sql-practice aggregates-members1

#### 第 36 题 · 统计有过预订的会员人数

**题目描述**

统计至少有一次预订的会员数量，包括访客。

[做题](https://pgexercises.com/questions/aggregates/members1.html)

:::

::: details 答案与解析

COUNT(DISTINCT memid) 先将预订中的会员编号去重，再计数。COUNT(*) 统计的是预订笔数，会把同一个会员重复计算。

```sql
select count(distinct memid) from cd.bookings
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/members1.html)

:::

### 10.2 SUM 和 AVG

`SUM(数值列)` 求和，`AVG(数值列)` 求平均值，二者都会忽略 NULL。没有非空输入时通常返回 NULL，需要按 0 展示时可使用 COALESCE。

例如，对选课表中的 score 计算总分与平均分。

```sql
SELECT SUM(score) AS total_score, AVG(score) AS average_score
FROM demo.enrollments;
```

### 10.3 MIN 和 MAX

`MIN(列名)` 取最小值，`MAX(列名)` 取最大值。它们也可以处理日期时间，分别得到最早和最晚时间。

例如，只想知道学生中的最大年龄，可以直接对 age 取 MAX。

```sql
SELECT MAX(age) AS max_age FROM demo.students;
```

聚合结果不会自动带上原记录的姓名。如果还需要最大值所在行的其他字段，应通过子查询等方式查找对应记录，并考虑并列情况。

::: sql-practice basic-agg

#### 第 11 题 · 查询最近入会时间

**题目描述**

查询最近一位会员的入会时间，只返回日期时间。

[做题](https://pgexercises.com/questions/basic/agg.html)

:::

::: details 答案与解析

MAX(joindate) 将所有入会时间汇总成最大值。这个查询只需要时间，因此直接使用聚合函数即可。

```sql
select max(joindate) as latest
    from cd.members;
```

[官网原题与讨论](https://pgexercises.com/questions/basic/agg.html)

:::

## 11. 表连接

### 11.1 INNER JOIN

JOIN 根据条件把多张表的列放到同一份结果里。INNER JOIN 只保留匹配成功的记录，通常可简写为 JOIN。ON 后写匹配规则。

```sql
SELECT a.列名, b.列名
FROM 表A AS a
JOIN 表B AS b ON a.关联列 = b.关联列;
```

例如，学生姓名在学生表，成绩在选课表，可以按学生编号连接，输出姓名与成绩。s、e 是表别名。

```sql
SELECT s.name, e.score
FROM demo.students AS s
JOIN demo.enrollments AS e ON e.student_id = s.id;
```

::: sql-practice joins-simplejoin

#### 第 13 题 · 连接会员和预订

**题目描述**

查询姓名为 David Farrell 的会员的所有预订开始时间。

[做题](https://pgexercises.com/questions/joins/simplejoin.html)

:::

::: details 答案与解析

预订表只有会员编号，需要通过 memid 连接会员表，随后按 firstname 和 surname 筛选。表别名可以缩短重复的限定名称。

```sql
select bks.starttime
    from
        cd.bookings bks
        inner join cd.members mems
            on mems.memid = bks.memid
    where
        mems.firstname='David'
        and mems.surname='Farrell';
```

[官网原题与讨论](https://pgexercises.com/questions/joins/simplejoin.html)

:::

::: sql-practice joins-simplejoin2

#### 第 14 题 · 查询指定日期的网球场预订

**题目描述**

查询 2012-09-21 当天网球场的预订，返回开始时间与设施名称，并按开始时间升序排列。

[做题](https://pgexercises.com/questions/joins/simplejoin2.html)

:::

::: details 答案与解析

通过 facid 连接设施和预订。时间范围包含当天零点、不包含次日零点，可以覆盖当天所有时间。官网用设施编号 0、1 识别两块网球场。

```sql
select bks.starttime as start, facs.name as name
    from
        cd.facilities facs
        inner join cd.bookings bks
            on facs.facid = bks.facid
    where
        facs.name in ('Tennis Court 2','Tennis Court 1') and
        bks.starttime >= '2012-09-21' and
        bks.starttime < '2012-09-22'
order by bks.starttime;
```

[官网原题与讨论](https://pgexercises.com/questions/joins/simplejoin2.html)

:::

### 11.2 LEFT JOIN 与自连接

LEFT JOIN 保留左表所有行，右表没有匹配时，对应字段为 NULL。将上例的 JOIN 换成 LEFT JOIN，就可以把没有选课的学生也列出来。

同一张表也能连接自身，只要使用不同别名区分角色。例如员工表中的 manager_id 指向同表的员工编号，就可以分别用两个别名表示员工与主管。这叫自连接。

先明确两个角色和匹配规则，再尝试下面两题。

::: sql-practice joins-self

#### 第 15 题 · 找出推荐过他人的会员

**题目描述**

列出所有推荐过其他会员的会员，不重复，按 surname、firstname 升序排列。

[做题](https://pgexercises.com/questions/joins/self.html)

:::

::: details 答案与解析

同一张会员表分别扮演推荐人和被推荐人，用自连接匹配 recommendedby 与 memid。一个人可能推荐多人，因此用 DISTINCT 去重。

```sql
select distinct recs.firstname as firstname, recs.surname as surname
    from
        cd.members mems
        inner join cd.members recs
            on recs.memid = mems.recommendedby
order by surname, firstname;
```

[官网原题与讨论](https://pgexercises.com/questions/joins/self.html)

:::

::: sql-practice joins-self2

#### 第 16 题 · 列出会员及其推荐人

**题目描述**

列出所有会员的姓名和推荐人的姓名，没有推荐人的会员也要保留。按会员 surname、firstname 排序。

[做题](https://pgexercises.com/questions/joins/self2.html)

:::

::: details 答案与解析

LEFT JOIN 保留左侧的全部会员，右侧找不到推荐人时对应列为 NULL。自连接的两个别名分别表示会员与推荐人。

```sql
select mems.firstname as memfname, mems.surname as memsname, recs.firstname as recfname, recs.surname as recsname
    from
        cd.members mems
        left outer join cd.members recs
            on recs.memid = mems.recommendedby
order by memsname, memfname;
```

[官网原题与讨论](https://pgexercises.com/questions/joins/self2.html)

:::

### 11.3 多表连接

多表连接可以逐次添加 JOIN，每一步都指定关联条件。例如，姓名、课程名称和成绩分别来自学生表、课程表、选课表，需要通过选课表把另外两张表联系起来。

```sql
SELECT s.name, c.title, e.score
FROM demo.enrollments AS e
JOIN demo.students AS s ON s.id = e.student_id
JOIN demo.courses AS c ON c.id = e.course_id;
```

::: sql-practice joins-threejoin

#### 第 17 题 · 查询使用过网球场的会员

**题目描述**

列出使用过网球场的会员，返回拼接成一列的会员姓名和球场名称。去除重复的会员与球场组合，先按会员姓名，再按球场名称排序。

[做题](https://pgexercises.com/questions/joins/threejoin.html)

:::

::: details 答案与解析

通过预订表连接会员和设施两张表。用字符串拼接形成姓名，再对姓名与设施名称的组合去重。

```sql
select distinct mems.firstname || ' ' || mems.surname as member, facs.name as facility
    from
        cd.members mems
        inner join cd.bookings bks
            on mems.memid = bks.memid
        inner join cd.facilities facs
            on bks.facid = facs.facid
    where
        facs.name in ('Tennis Court 2','Tennis Court 1')
order by member, facility
```

[官网原题与讨论](https://pgexercises.com/questions/joins/threejoin.html)

:::

::: sql-practice joins-threejoin2

#### 第 18 题 · 找出高费用预订

**题目描述**

找出 2012-09-14 当天费用超过 30 美元的预订。访客编号为 0，会员与访客的收费标准不同，单价对应半小时。返回拼接后的姓名、设施名称和费用，按费用降序，不使用子查询。

[做题](https://pgexercises.com/questions/joins/threejoin2.html)

:::

::: details 答案与解析

连接三张表，用 CASE 按身份选择单价，再乘 slots 得到总费用。WHERE 同时限制日期与费用。这里不能在同层 WHERE 中直接使用 SELECT 定义的 cost 别名，因此要表达相应的费用条件。

```sql
select mems.firstname || ' ' || mems.surname as member,
    facs.name as facility,
    case
        when mems.memid = 0 then
            bks.slots*facs.guestcost
        else
            bks.slots*facs.membercost
    end as cost
        from
                cd.members mems
                inner join cd.bookings bks
                        on mems.memid = bks.memid
                inner join cd.facilities facs
                        on bks.facid = facs.facid
        where
        bks.starttime >= '2012-09-14' and
        bks.starttime < '2012-09-15' and (
            (mems.memid = 0 and bks.slots*facs.guestcost > 30) or
            (mems.memid != 0 and bks.slots*facs.membercost > 30)
        )
order by cost desc;
```

[官网原题与讨论](https://pgexercises.com/questions/joins/threejoin2.html)

:::

## 12. 子查询

### 12.1 标量子查询

子查询是嵌套在另一条查询中的 SELECT。如果外层把它当作一个值使用，子查询应返回一列、最多一行，这叫标量子查询。

例如，筛选年龄高于全体平均年龄的学生。内层 AVG 先求平均值，外层用这个值比较。

```sql
SELECT name, age FROM demo.students
WHERE age > (SELECT AVG(age) FROM demo.students);
```

子查询引用外层行中的字段时，称为相关子查询。例如可以对外层每名学生，查询选课表中的对应成绩。

::: sql-practice basic-agg2

#### 第 12 题 · 查询最近入会的会员

**题目描述**

查询最近入会会员的 firstname、surname 和 joindate。如果多人入会时间相同，应全部返回。

[做题](https://pgexercises.com/questions/basic/agg2.html)

:::

::: details 答案与解析

先用子查询得到最大入会时间，再查找时间等于该值的记录。只使用排序加 LIMIT 1 会漏掉并列结果。

```sql
select firstname, surname, joindate
    from cd.members
    where joindate =
        (select max(joindate)
            from cd.members);
```

[官网原题与讨论](https://pgexercises.com/questions/basic/agg2.html)

:::

::: sql-practice joins-sub

#### 第 19 题 · 不用连接查询推荐人

**题目描述**

不使用任何 JOIN，列出所有会员及其推荐人。姓名都按 firstname 加空格加 surname 拼成一列，结果不重复，并按会员姓名排序。

[做题](https://pgexercises.com/questions/joins/sub.html)

:::

::: details 答案与解析

SELECT 中的相关子查询利用当前会员的 recommendedby 查找推荐人。没有匹配时返回 NULL，找到一条时返回姓名。标量子查询不能返回多行，memid 主键保证这里最多匹配一人。

```sql
select distinct mems.firstname || ' ' ||  mems.surname as member,
    (select recs.firstname || ' ' || recs.surname as recommender
        from cd.members recs
        where recs.memid = mems.recommendedby
    )
    from
        cd.members mems
order by member;
```

[官网原题与讨论](https://pgexercises.com/questions/joins/sub.html)

:::

### 12.2 FROM 中的子查询

子查询也可以作为 FROM 的数据来源，写成 `FROM (SELECT ...) AS 别名`。内层的输出列会成为外层可以使用的列，适合先计算再筛选。

例如，内层计算下一年的年龄，外层筛选 next_age 大于 20 的行。

```sql
SELECT name, next_age
FROM (
    SELECT name, age + 1 AS next_age FROM demo.students
) AS ages
WHERE next_age > 20;
```

::: sql-practice joins-tjsub

#### 第 20 题 · 用子查询整理费用计算

**题目描述**

重新完成高费用预订题：查询 2012-09-14 当天费用超过 30 美元的预订，访客编号为 0。返回拼接后的姓名、设施名称和费用，按费用降序。使用子查询，避免在筛选和输出中重复计算费用。

[做题](https://pgexercises.com/questions/joins/tjsub.html)

:::

::: details 答案与解析

内层查询先连接表并计算 cost，外层将它当作普通结果列，用 WHERE cost > 30 筛选。给子查询起别名后，查询的计算层次会更清楚。

```sql
select member, facility, cost from (
    select
        mems.firstname || ' ' || mems.surname as member,
        facs.name as facility,
        case
            when mems.memid = 0 then
                bks.slots*facs.guestcost
            else
                bks.slots*facs.membercost
        end as cost
        from
            cd.members mems
            inner join cd.bookings bks
                on mems.memid = bks.memid
            inner join cd.facilities facs
                on bks.facid = facs.facid
        where
            bks.starttime >= '2012-09-14' and
            bks.starttime < '2012-09-15'
    ) as bookings
    where cost > 30
order by cost desc;
```

[官网原题与讨论](https://pgexercises.com/questions/joins/tjsub.html)

:::

### 12.3 EXISTS

EXISTS 判断子查询是否返回至少一行，NOT EXISTS 判断是否一行都没有。它只关心有没有匹配记录，常写 SELECT 1。

```sql
SELECT 列名 FROM 表A AS a
WHERE EXISTS (
    SELECT 1 FROM 表B AS b WHERE b.关联列 = a.关联列
);
```

表达“没有关联记录”时，可以使用 NOT EXISTS。如果使用 NOT IN，要考虑子查询结果中的 NULL 对判断造成的影响。

::: sql-practice updates-deletewh2

#### 第 29 题 · 删除所有从未预订的会员

**题目描述**

把上一题推广为删除所有从未有过预订的会员。

[做题](https://pgexercises.com/questions/updates/deletewh2.html)

:::

::: details 答案与解析

子查询提供已有预订的会员编号，NOT IN 选出不在其中的会员。这里预订的 memid 非空。如果子查询可能包含 NULL，可以使用 NOT EXISTS 表达没有匹配预订的条件。其他数据上的推荐人外键也可能阻止删除。

```sql
delete from cd.members where memid not in (select memid from cd.bookings);
```

[官网原题与讨论](https://pgexercises.com/questions/updates/deletewh2.html)

:::

## 13. 增删改

### 13.1 INSERT

INSERT 新增记录，目标列与 VALUES 中的值按位置对应。一条语句可以提供多组值。

```sql
INSERT INTO 表名 (列名1, 列名2)
VALUES (值1, 值2);
```

例如，新增一名学生，姓名为小林，年龄为 20。id 自动生成，因此省略它。

```sql
INSERT INTO demo.students (name, age) VALUES ('小林', 20);
```

查询结果也可以写入另一张表，语法是 `INSERT INTO 目标表(列名) SELECT ...`。

::: sql-practice updates-insert

#### 第 21 题 · 新增水疗设施

**题目描述**

向设施表新增一项：facid=9、name='Spa'、membercost=20、guestcost=30、initialoutlay=100000、monthlymaintenance=800。

[做题](https://pgexercises.com/questions/updates/insert.html)

:::

::: details 答案与解析

INSERT INTO 指定目标表和列，VALUES 提供对应的值。显式列出列名，便于核对每个值对应的字段。

```sql
insert into cd.facilities
    (facid, name, membercost, guestcost, initialoutlay, monthlymaintenance)
    values (9, 'Spa', 20, 30, 100000, 800);
```

[官网原题与讨论](https://pgexercises.com/questions/updates/insert.html)

:::

::: sql-practice updates-insert2

#### 第 22 题 · 一次插入多行

**题目描述**

用一条命令新增两项设施。第一项为 (9, 'Spa', 20, 30, 100000, 800)，第二项为 (10, 'Squash Court 2', 3.5, 17.5, 5000, 80)，字段依次是 facid、name、membercost、guestcost、initialoutlay、monthlymaintenance。

[做题](https://pgexercises.com/questions/updates/insert2.html)

:::

::: details 答案与解析

VALUES 后可以写多组括号，用逗号分开。每组的字段数量和顺序都要与目标列对应。

```sql
insert into cd.facilities
    (facid, name, membercost, guestcost, initialoutlay, monthlymaintenance)
    values
        (9, 'Spa', 20, 30, 100000, 800),
        (10, 'Squash Court 2', 3.5, 17.5, 5000, 80);
```

[官网原题与讨论](https://pgexercises.com/questions/updates/insert2.html)

:::

::: sql-practice updates-insert3

#### 第 23 题 · 插入计算得到的编号

**题目描述**

新增 Spa，会员费用 20、访客费用 30、初始投入 100000、每月维护费 800。facid 取现有最大编号加 1，不写固定编号。

[做题](https://pgexercises.com/questions/updates/insert3.html)

:::

::: details 答案与解析

INSERT ... SELECT 将查询生成的一行写入表中，子查询计算 MAX(facid)+1。这种写法适用于本题，在并发写入的应用里应使用 identity 或序列生成编号，避免两个事务取到相同编号。

```sql
insert into cd.facilities
    (facid, name, membercost, guestcost, initialoutlay, monthlymaintenance)
    select (select max(facid) from cd.facilities)+1, 'Spa', 20, 30, 100000, 800;
```

[官网原题与讨论](https://pgexercises.com/questions/updates/insert3.html)

:::

### 13.2 UPDATE

UPDATE 修改已有记录，SET 后写要更新的列，WHERE 限定记录范围。省略 WHERE 会更新所有行。

```sql
UPDATE 表名 SET 列名 = 新值 WHERE 条件;
```

例如，将编号为 1 的学生的年龄改为 21。

```sql
UPDATE demo.students SET age = 21 WHERE id = 1;
```

::: sql-practice updates-update

#### 第 24 题 · 修改设施初始投入

**题目描述**

第二块网球场的初始投入录入有误，应为 10000，原来录成了 8000。修改这条记录。

[做题](https://pgexercises.com/questions/updates/update.html)

:::

::: details 答案与解析

UPDATE 指定要改的表，SET 指定新值，WHERE facid = 1 限定第二块网球场。省略 WHERE 会修改整张表。

```sql
update cd.facilities
    set initialoutlay = 10000
    where facid = 1;
```

[官网原题与讨论](https://pgexercises.com/questions/updates/update.html)

:::

::: sql-practice updates-updatemultiple

#### 第 25 题 · 同时更新多行多列

**题目描述**

将两块网球场的会员费用都改成 6，访客费用都改成 30。

[做题](https://pgexercises.com/questions/updates/updatemultiple.html)

:::

::: details 答案与解析

SET 可以同时给多列赋值，WHERE facid IN (0, 1) 选中两块球场。一次语句就能更新多行的多个字段。

```sql
update cd.facilities
    set
        membercost = 6,
        guestcost = 30
    where facid in (0,1);
```

[官网原题与讨论](https://pgexercises.com/questions/updates/updatemultiple.html)

:::

::: sql-practice updates-updatecalculated

#### 第 26 题 · 参考另一行更新价格

**题目描述**

将第二块网球场的会员费用和访客费用调整为第一块网球场对应费用的 1.1 倍。不要把价格写成固定值，以便以后复用。

[做题](https://pgexercises.com/questions/updates/updatecalculated.html)

:::

::: details 答案与解析

SET 中的子查询读取第一块球场的价格并乘 1.1。要更新多列时，也可使用 PostgreSQL 的 UPDATE ... FROM，减少重复子查询。

```sql
update cd.facilities facs
    set
        membercost = (select membercost * 1.1 from cd.facilities where facid = 0),
        guestcost = (select guestcost * 1.1 from cd.facilities where facid = 0)
    where facs.facid = 1;
```

[官网原题与讨论](https://pgexercises.com/questions/updates/updatecalculated.html)

:::

### 13.3 DELETE

DELETE 删除整行记录，语法是 `DELETE FROM 表名 WHERE 条件`。省略 WHERE 会删除全部记录，表结构仍然存在。

例如，删除学生编号为 100 的全部选课记录。WHERE 按 student_id 限定删除范围。

```sql
DELETE FROM demo.enrollments WHERE student_id = 100;
```

::: sql-practice updates-delete

#### 第 27 题 · 清空预订记录

**题目描述**

删除 cd.bookings 表中的所有预订记录。

[做题](https://pgexercises.com/questions/updates/delete.html)

:::

::: details 答案与解析

DELETE FROM cd.bookings 没有 WHERE，因此删除全部行，表结构仍然保留。这道题只在官网的练习数据中执行。

```sql
delete from cd.bookings;
```

[官网原题与讨论](https://pgexercises.com/questions/updates/delete.html)

:::

::: sql-practice updates-deletewh

#### 第 28 题 · 删除指定会员

**题目描述**

从会员表删除从未预订过的 37 号会员。

[做题](https://pgexercises.com/questions/updates/deletewh.html)

:::

::: details 答案与解析

WHERE memid = 37 将删除范围限制为这一人。主键是定位单条记录的常用依据，实际删除还需要满足表上的外键约束。

```sql
delete from cd.members where memid = 37;
```

[官网原题与讨论](https://pgexercises.com/questions/updates/deletewh.html)

:::

### 13.4 事务

事务把多步操作放在一起，BEGIN 开始，COMMIT 保存，ROLLBACK 放弃本次修改。执行期间的修改可以先检查，再决定是否提交。

例如，修改学生年龄后查看结果，最后回滚。这样操作完以后年龄仍保持原值。

```sql
BEGIN;
UPDATE demo.students SET age = 22 WHERE id = 1;
SELECT id, name, age FROM demo.students WHERE id = 1;
ROLLBACK;
```

## 14. 分组统计

### 14.1 GROUP BY

GROUP BY 把分组列相同的行归在一起，聚合函数在每组内部单独计算。结果的一行代表一个分组。

```sql
SELECT 分组列, 聚合函数(列名)
FROM 表名
GROUP BY 分组列;
```

例如，按课程编号分组，分别计算每门课的平均分。

```sql
SELECT course_id, AVG(score) AS average_score
FROM demo.enrollments
GROUP BY course_id;
```

SELECT 中不参与聚合的输出列，通常也应出现在 GROUP BY 中。

::: sql-practice aggregates-count3

#### 第 32 题 · 统计每位推荐人的推荐次数

**题目描述**

统计每位推荐人推荐了多少会员，按推荐人编号排序。

[做题](https://pgexercises.com/questions/aggregates/count3.html)

:::

::: details 答案与解析

先排除 recommendedby 为 NULL 的记录，再按 recommendedby 分组并计数。结果只包含至少推荐过一人的会员，未推荐过他人的会员不会额外产生零计数行。

```sql
select recommendedby, count(*)
    from cd.members
    where recommendedby is not null
    group by recommendedby
order by recommendedby;
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/count3.html)

:::

::: sql-practice aggregates-fachours

#### 第 33 题 · 统计每个设施的预订时段

**题目描述**

统计每个设施累计被预订的 slots。返回设施编号和总时段数，按设施编号排序。

[做题](https://pgexercises.com/questions/aggregates/fachours.html)

:::

::: details 答案与解析

GROUP BY facid 将同一设施的记录归在一起，SUM(slots) 在每一组内部求和。一个 slot 是半小时，slots 总数与预订笔数不同。

```sql
select facid, sum(slots) as "Total Slots"
    from cd.bookings
    group by facid
order by facid;
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/fachours.html)

:::

WHERE 决定哪些原始记录参与分组。例如先限制日期范围，再按某字段分组。下一题可以练习这个顺序，日期范围的写法见日期与时间一节。

::: sql-practice aggregates-fachoursbymonth

#### 第 34 题 · 统计九月各设施的预订时段

**题目描述**

统计 2012 年 9 月每个设施的总预订时段。返回设施编号和 slots 总数，按总时段数升序。

[做题](https://pgexercises.com/questions/aggregates/fachoursbymonth.html)

:::

::: details 答案与解析

先用 WHERE 取 9 月 1 日至 10 月 1 日之前的记录，再分组求和。筛选发生在聚合之前。

```sql
select facid, sum(slots) as "Total Slots"
    from cd.bookings
    where
        starttime >= '2012-09-01'
        and starttime < '2012-10-01'
    group by facid
order by sum(slots);
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/fachoursbymonth.html)

:::

提取月份、截到月初等日期函数也能用于分组，下面练习按月份统计。

::: sql-practice aggregates-fachoursbymonth2

#### 第 35 题 · 按设施和月份统计

**题目描述**

统计 2012 年各设施每个月的总预订时段，返回设施编号、月份和 slots 总数，按设施编号、月份排序。

[做题](https://pgexercises.com/questions/aggregates/fachoursbymonth2.html)

:::

::: details 答案与解析

用 EXTRACT 提取月份，按 facid 与 month 的组合分组。先限制年份，可以避免把不同年份的相同月份合在一起。

```sql
select facid, extract(month from starttime) as month, sum(slots) as "Total Slots"
    from cd.bookings
    where extract(year from starttime) = 2012
    group by facid, month
order by facid, month;
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/fachoursbymonth2.html)

:::

::: sql-practice date-bookingspermonth

#### 第 60 题 · 统计每月预订笔数

**题目描述**

按月统计预订数量，结果按月份排序。

[做题](https://pgexercises.com/questions/date/bookingspermonth.html)

:::

::: details 答案与解析

DATE_TRUNC('month', starttime) 将同月时间统一到月初，再分组计数。保留年份信息可以避免不同年份的同一个月份被混在一起。

```sql
select date_trunc('month', starttime) as month, count(*)
    from cd.bookings
    group by month
    order by month
```

[官网原题与讨论](https://pgexercises.com/questions/date/bookingspermonth.html)

:::

### 14.2 HAVING

HAVING 筛选分组后的结果。WHERE 在聚合前筛选原始行，HAVING 在聚合后筛选组。

例如，保留平均分至少 80 的课程，将 AVG(score) 的条件写在 HAVING 中。

```sql
SELECT course_id, AVG(score) AS average_score
FROM demo.enrollments
GROUP BY course_id
HAVING AVG(score) >= 80;
```

::: sql-practice aggregates-fachours1a

#### 第 37 题 · 筛选总时段超过 1000 的设施

**题目描述**

列出累计预订超过 1000 个 slots 的设施，返回设施编号和总时段数，按设施编号排序。

[做题](https://pgexercises.com/questions/aggregates/fachours1a.html)

:::

::: details 答案与解析

GROUP BY 产生设施的合计值，HAVING SUM(slots) > 1000 对分组结果筛选。WHERE 无法直接用同层聚合结果做判断。

```sql
select facid, sum(slots) as "Total Slots"
        from cd.bookings
        group by facid
        having sum(slots) > 1000
        order by facid
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/fachours1a.html)

:::

### 14.3 聚合表达式

聚合函数的参数可以是计算表达式，例如 `SUM(单价 * 数量)`。也可以用 CASE 为每行选择计算方式，再将每行结果汇总。

需要按计算结果进一步筛选时，可以在 HAVING 中使用完整的聚合表达式，或将统计结果放进子查询，在外层按别名筛选。

::: sql-practice aggregates-facrev

#### 第 38 题 · 统计各设施收入

**题目描述**

计算每个设施的总收入，返回设施名称和收入，按收入升序。注意会员和访客使用不同单价。

[做题](https://pgexercises.com/questions/aggregates/facrev.html)

:::

::: details 答案与解析

每笔预订先用 CASE 判断 memid 是否为 0，选择访客或会员单价，再乘 slots。按设施分组后对每笔费用求 SUM。

```sql
select facs.name, sum(slots * case
            when memid = 0 then facs.guestcost
            else facs.membercost
        end) as revenue
    from cd.bookings bks
    inner join cd.facilities facs
        on bks.facid = facs.facid
    group by facs.name
order by revenue;
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/facrev.html)

:::

::: sql-practice aggregates-facrev2

#### 第 39 题 · 筛选收入低于 1000 的设施

**题目描述**

列出总收入小于 1000 的设施，返回设施名称和总收入，按收入升序。计算时区分会员与访客单价。

[做题](https://pgexercises.com/questions/aggregates/facrev2.html)

:::

::: details 答案与解析

内层查询先求各设施收入，外层筛选 revenue < 1000。也可以使用 HAVING，但需要在条件中再次写出收入聚合表达式。

```sql
select name, revenue from (
    select facs.name, sum(case
                when memid = 0 then slots * facs.guestcost
                else slots * membercost
            end) as revenue
        from cd.bookings bks
        inner join cd.facilities facs
            on bks.facid = facs.facid
        group by facs.name
    ) as agg where revenue < 1000
order by revenue;
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/facrev2.html)

:::

MIN、SUM 等也可以与表连接一起使用。先判断需要哪些表、结果按什么分组，再选择聚合函数。

::: sql-practice aggregates-fachours3

#### 第 42 题 · 把预订时段换成小时

**题目描述**

统计各设施的总预订小时数，一个 slot 为半小时。返回设施编号、名称和小时数，按编号排序，尝试将小时数保留两位小数。

[做题](https://pgexercises.com/questions/aggregates/fachours3.html)

:::

::: details 答案与解析

先按设施求 SUM(slots)，再除以 2.0 避免整数除法丢失小数。ROUND 可以指定保留的小数位数。

```sql
select facs.facid, facs.name,
    trim(to_char(sum(bks.slots)/2.0, '9999999999999999D99')) as "Total Hours"

    from cd.bookings bks
    inner join cd.facilities facs
        on facs.facid = bks.facid
    group by facs.facid, facs.name
order by facs.facid;
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/fachours3.html)

:::

::: sql-practice aggregates-nbooking

#### 第 43 题 · 查询每位会员九月起的首次预订

**题目描述**

列出各会员从 2012-09-01 起的首次预订，返回姓、名、会员编号和开始时间，按会员编号排序。

[做题](https://pgexercises.com/questions/aggregates/nbooking.html)

:::

::: details 答案与解析

WHERE 先排除九月之前的预订，按会员分组后对开始时间取 MIN。没有符合日期条件预订的会员不出现在这份结果里。

```sql
select mems.surname, mems.firstname, mems.memid, min(bks.starttime) as starttime
    from cd.bookings bks
    inner join cd.members mems on
        mems.memid = bks.memid
    where starttime >= '2012-09-01'
    group by mems.surname, mems.firstname, mems.memid
order by mems.memid;
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/nbooking.html)

:::

::: sql-practice aggregates-payback

#### 第 50 题 · 计算设施回本时间

**题目描述**

根据已有的三个完整月的数据，估算每个设施收回初始投入需要多少个月，考虑持续发生的每月维护费。返回设施名称和回本月数，按名称排序，无需处理月份天数差异。

[做题](https://pgexercises.com/questions/aggregates/payback.html)

:::

::: details 答案与解析

先用三个月总收入除以 3 得到平均月收入，再减去每月维护费，初始投入除以月净收入得到回本月数。这是题目设定下的估算。实际应用要单独处理月净收入为零或负数的情况。

```sql
select     facs.name as name,
    facs.initialoutlay/((sum(case
            when memid = 0 then slots * facs.guestcost
            else slots * membercost
        end)/3) - facs.monthlymaintenance) as months
    from cd.bookings bks
    inner join cd.facilities facs
        on bks.facid = facs.facid
    group by facs.facid
order by name;
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/payback.html)

:::



### 14.4 ROUND

`ROUND(数值, 小数位数)` 对 NUMERIC 数值进行四舍五入。例如 `ROUND(12.345, 2)` 得到 12.35。计算比例时，应使用小数除法，避免整数相除丢失小数部分。

利用率题需要先得到实际使用量和可用总量，再相除并转成百分比，最后进行舍入。

::: sql-practice date-utilisationpermonth

#### 第 61 题 · 计算设施每月利用率

**题目描述**

计算各设施每月的利用率百分比，按设施名称、月份排序，保留一位小数。每天 08:00 开门，20:30 关门，所有月份都按整月营业处理。

[做题](https://pgexercises.com/questions/date/utilisationpermonth.html)

:::

::: details 答案与解析

每天营业 12.5 小时，即 25 个 slots。月可用时段数为 25 乘以该月天数，利用率为实际预订 slots 除以可用 slots 再乘 100。日期相减得到整数天数，小数运算后用 ROUND 保留一位小数。

```sql
select name, month,
    round((100*slots)/
        cast(
            25*(cast((month + interval '1 month') as date)
            - cast (month as date)) as numeric),1) as utilisation
    from  (
        select facs.name as name, date_trunc('month', starttime) as month, sum(slots) as slots
            from cd.bookings bks
            inner join cd.facilities facs
                on bks.facid = facs.facid
            group by facs.facid, month
    ) as inn
order by name, month
```

[官网原题与讨论](https://pgexercises.com/questions/date/utilisationpermonth.html)

:::



### 14.5 ROLLUP

ROLLUP 用于分组汇总，`GROUP BY ROLLUP(a, b)` 依次生成按 (a, b) 分组、只按 a 分组、全部记录汇总三层结果。汇总时被省略的字段显示为 NULL。

例如，先按课程和学生统计，再附上每门课小计与总计。

```sql
SELECT course_id, student_id, SUM(score) AS total_score
FROM demo.enrollments
GROUP BY ROLLUP(course_id, student_id);
```

::: sql-practice aggregates-fachoursbymonth3

#### 第 41 题 · 加入设施小计和总计

**题目描述**

统计 2012 年各设施每月的 slots，并增加每个设施跨月份的小计，以及所有设施跨月份的总计。返回设施编号、月份、总时段数，按编号、月份排序。汇总掉的月份或设施编号显示为 NULL。

[做题](https://pgexercises.com/questions/aggregates/fachoursbymonth3.html)

:::

::: details 答案与解析

ROLLUP(facid, month) 依次产生按设施与月份分组、只按设施分组、全部汇总三种结果。汇总产生的 NULL 表示该层级不再区分该字段，需要和数据原有的 NULL 区分时可用 GROUPING。

```sql
select facid, extract(month from starttime) as month, sum(slots) as slots
    from cd.bookings
    where
        starttime >= '2012-01-01'
        and starttime < '2013-01-01'
    group by rollup(facid, month)
order by facid, month;
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/fachoursbymonth3.html)

:::

## 15. 公共表表达式

### 15.1 WITH

WITH 给一段查询结果命名，后面的主查询可以通过这个名称使用它。这种中间结果称为公共表表达式，简称 CTE，只在当前语句中有效。

```sql
WITH 中间结果名 AS (
    SELECT ...
)
SELECT ... FROM 中间结果名;
```

例如，先计算每门课的平均分，再筛选平均分至少 80 的课程。

```sql
WITH averages AS (
    SELECT course_id, AVG(score) AS average_score
    FROM demo.enrollments GROUP BY course_id
)
SELECT course_id, average_score FROM averages
WHERE average_score >= 80;
```

多个 CTE 用逗号分隔，后面定义的 CTE 可以引用前面的结果。分步骤命名有助于阅读，不代表一定能加快查询。

::: sql-practice aggregates-fachours2

#### 第 40 题 · 找出预订时段最多的设施

**题目描述**

输出累计 slots 最多的设施编号和总时段数。进一步尝试不用 LIMIT 实现。

[做题](https://pgexercises.com/questions/aggregates/fachours2.html)

:::

::: details 答案与解析

基础写法将分组后的总时段降序排序，再取第一行。若要返回并列第一，可以用 CTE 保存各设施总数，再筛选总数等于最大值的设施。

```sql
select facid, sum(slots) as "Total Slots"
    from cd.bookings
    group by facid
order by sum(slots) desc
LIMIT 1;
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/fachours2.html)

:::

## 16. 窗口函数

### 16.1 OVER 和 PARTITION BY

窗口函数在保留原有行的同时，为每行附加计算结果。聚合函数加上 OVER 后就可以作为窗口函数使用，`OVER()` 表示使用整个结果集，PARTITION BY 则把计算分到不同组。

```sql
聚合函数(列名) OVER(PARTITION BY 分区列)
```

例如，保留每条选课成绩，同时附上这门课的平均分。每条成绩仍占一行。

```sql
SELECT student_id, course_id, score,
       AVG(score) OVER(PARTITION BY course_id) AS course_average
FROM demo.enrollments;
```

::: sql-practice aggregates-countmembers

#### 第 44 题 · 每行附上会员总人数

**题目描述**

列出会员姓名，每行同时显示会员总人数，包含访客，按入会时间排序。

[做题](https://pgexercises.com/questions/aggregates/countmembers.html)

:::

::: details 答案与解析

COUNT(*) OVER() 将整个结果集的行数附加到每一行，同时保留会员明细。普通 COUNT 聚合会将输入汇总成一行。

```sql
select count(*) over(), firstname, surname
    from cd.members
order by joindate
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/countmembers.html)

:::

### 16.2 ROW_NUMBER

`ROW_NUMBER() OVER(ORDER BY 排序列)` 按指定顺序生成从 1 开始的连续序号。窗口中的排序决定编号顺序，查询末尾的 ORDER BY 决定最终展示顺序。

例如，按学生编号给结果编号。

```sql
SELECT ROW_NUMBER() OVER(ORDER BY id) AS number, name
FROM demo.students ORDER BY id;
```

::: sql-practice aggregates-nummembers

#### 第 45 题 · 给会员名单连续编号

**题目描述**

按入会日期给所有会员连续编号，包含访客。会员原本的 memid 不一定连续，不能直接拿来作为序号。

[做题](https://pgexercises.com/questions/aggregates/nummembers.html)

:::

::: details 答案与解析

ROW_NUMBER() OVER(ORDER BY joindate) 根据窗口中的顺序生成连续序号。外层 ORDER BY 决定最终展示顺序。入会时间相同时如需固定次序，可以再按 memid 排序。

```sql
select row_number() over(order by joindate), firstname, surname
    from cd.members
order by joindate
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/nummembers.html)

:::

### 16.3 RANK 和 DENSE_RANK

`RANK() OVER(ORDER BY 数值列 DESC)` 按数值降序排名。相同值并列，后续名次跳号，例如 1、2、2、4。DENSE_RANK 不跳号，结果为 1、2、2、3。

例如，分别在每门课内部按成绩排名，成绩相同的学生得到相同名次。

```sql
SELECT course_id, student_id, score,
       RANK() OVER(PARTITION BY course_id ORDER BY score DESC) AS place
FROM demo.enrollments;
```

筛选窗口计算的结果，需要把排名查询放进子查询或 CTE，再在外层使用 WHERE。

::: sql-practice aggregates-fachours4

#### 第 46 题 · 保留并列第一的设施

**题目描述**

找出累计预订 slots 最多的设施，返回设施编号与总时段数，出现并列时全部保留。

[做题](https://pgexercises.com/questions/aggregates/fachours4.html)

:::

::: details 答案与解析

先分组统计，再用 RANK 按 SUM(slots) 降序排名，最后在外层筛选 rank = 1。窗口函数在聚合后计算，外层查询才能筛选排名结果。

```sql
select facid, total from (
    select facid, sum(slots) total, rank() over (order by sum(slots) desc) rank
            from cd.bookings
        group by facid
    ) as ranked
    where rank = 1
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/fachours4.html)

:::

::: sql-practice aggregates-rankmembers

#### 第 47 题 · 按取整后的使用小时排名

**题目描述**

统计会员使用设施的总小时数，包含访客，将小时数四舍五入到最接近的 10 小时，再按这个值排名。返回 firstname、surname、取整小时数、排名，按排名、姓、名排序。

[做题](https://pgexercises.com/questions/aggregates/rankmembers.html)

:::

::: details 答案与解析

官网利用整数运算 ((SUM(slots)+10)/20)*10 完成从半小时时段到整十小时的四舍五入。RANK 为并列值提供相同名次，并跳过后续名次，例如 1、2、2、4。DENSE_RANK 则会得到 1、2、2、3。

```sql
select firstname, surname,
    ((sum(bks.slots)+10)/20)*10 as hours,
    rank() over (order by ((sum(bks.slots)+10)/20)*10 desc) as rank

    from cd.bookings bks
    inner join cd.members mems
        on bks.memid = mems.memid
    group by mems.memid
order by rank, surname, firstname;
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/rankmembers.html)

:::

::: sql-practice aggregates-facrev3

#### 第 48 题 · 找出收入前三名设施

**题目描述**

列出收入排名前三的设施，包含并列。返回设施名称和排名，按排名、设施名称排序。

[做题](https://pgexercises.com/questions/aggregates/facrev3.html)

:::

::: details 答案与解析

先区分会员与访客费用并汇总，再用 RANK 按收入降序排名，外层保留 rank <= 3。官网主答案只按 rank 排序，这里补上 name 来满足题面要求。

```sql
select name, rank from (
    select facs.name as name, rank() over (order by sum(case
                when memid = 0 then slots * facs.guestcost
                else slots * membercost
            end) desc) as rank
        from cd.bookings bks
        inner join cd.facilities facs
            on bks.facid = facs.facid
        group by facs.name
    ) as subq
    where rank <= 3
order by rank, name;
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/facrev3.html)

:::

### 16.4 NTILE

`NTILE(组数) OVER(ORDER BY 排序列)` 按排序把行分成数量尽量相等的几组，返回组号。它按行数分配，相同的数值也可能被分到不同组。

例如，按成绩降序把一门课的学生分成三组。

```sql
SELECT student_id, score,
       NTILE(3) OVER(ORDER BY score DESC) AS score_group
FROM demo.enrollments WHERE course_id = 1;
```

::: sql-practice aggregates-classify

#### 第 49 题 · 按收入分成三个档位

**题目描述**

根据收入将设施尽量平均地分成 high、average、low 三组，按分组顺序和设施名称排序。

[做题](https://pgexercises.com/questions/aggregates/classify.html)

:::

::: details 答案与解析

NTILE(3) 按收入顺序把行数分成三个尽量等大的桶，输出 1、2、3。CASE 把桶编号转成英文标签。分桶按行数分配，并列收入也可能被拆到不同桶。

```sql
select name, case when class=1 then 'high'
        when class=2 then 'average'
        else 'low'
        end revenue
    from (
        select facs.name as name, ntile(3) over (order by sum(case
                when memid = 0 then slots * facs.guestcost
                else slots * membercost
            end) desc) as class
        from cd.bookings bks
        inner join cd.facilities facs
            on bks.facid = facs.facid
        group by facs.name
    ) as subq
order by class, name;
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/classify.html)

:::

### 16.5 窗口范围

窗口范围决定当前行计算时纳入哪些行。`ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` 表示当前行和前两行。UNBOUNDED PRECEDING 表示从分区第一行开始。

例如，先对三行简单数据计算最近三行的平均值，结果依次为 10、15、20。VALUES 在这里生成临时示例数据。

```sql
SELECT day, amount,
       AVG(amount) OVER(
           ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
       ) AS moving_average
FROM (VALUES (1, 10), (2, 20), (3, 30)) AS sample(day, amount);
```

ROWS 按行数计算。做按日滚动平均时，应补齐日期，使每天对应一行，并明确无数据日是否按 0 计算。还需要准备查询开始日期之前的窗口数据。

::: sql-practice aggregates-rollingavg

#### 第 51 题 · 计算十五天滚动平均收入

**题目描述**

对 2012 年 8 月的每一天，计算当天及此前 14 天的总收入的日均值。返回日期和收入，按日期排序。没有收入的日期也要计入平均值。

[做题](https://pgexercises.com/questions/aggregates/rollingavg.html)

:::

::: details 答案与解析

GENERATE_SERIES 生成八月的全部日期，相关子查询求每个日期对应的 15 天收入，再固定除以 15。这样零收入日仍占分母的一天。也可先补全逐日收入再使用窗口平均。这里将区间下界写为 >=，并用 COALESCE 处理整个窗口都没有收入的情况。

```sql
SELECT d.day::date AS date,
       COALESCE((
           SELECT SUM(b.slots * CASE WHEN b.memid = 0
                                    THEN f.guestcost ELSE f.membercost END)
           FROM cd.bookings AS b
           JOIN cd.facilities AS f ON f.facid = b.facid
           WHERE b.starttime >= d.day - INTERVAL '14 days'
             AND b.starttime < d.day + INTERVAL '1 day'
       ), 0) / 15.0 AS revenue
FROM generate_series(TIMESTAMP '2012-08-01',
                     TIMESTAMP '2012-08-31', INTERVAL '1 day') AS d(day)
ORDER BY date;
```

[官网原题与讨论](https://pgexercises.com/questions/aggregates/rollingavg.html)

:::

## 17. 递归查询

### 17.1 WITH RECURSIVE

递归查询适合处理层级，例如部门下有子部门、目录下有子目录。它先执行起始查询，再把上一轮结果交给递归部分，直到没有新记录。

```sql
WITH RECURSIVE 结果名 AS (
    起始查询
    UNION ALL
    根据上一轮结果继续查找的查询
)
SELECT ... FROM 结果名;
```

先看一个与表无关的例子：从 1 开始，每轮加 1，到 3 为止。这个例子返回 1、2、3。

```sql
WITH RECURSIVE numbers(n) AS (
    SELECT 1
    UNION ALL
    SELECT n + 1 FROM numbers WHERE n < 3
)
SELECT n FROM numbers;
```

::: sql-practice recursive-getupward

#### 第 69 题 · 向上查找推荐链

**题目描述**

从 27 号会员出发，依次找到推荐他的人、推荐该推荐人的人，直到链条结束。返回推荐人的编号、名、姓，按编号降序排列。

[做题](https://pgexercises.com/questions/recursive/getupward.html)

:::

::: details 答案与解析

递归 CTE 的初始部分取 27 号会员的 recommendedby，递归部分继续寻找上一层推荐人。每轮使用上一轮找到的编号，没有新行时停止，最后连接会员表补充姓名。

```sql
with recursive recommenders(recommender) as (
    select recommendedby from cd.members where memid = 27
    union all
    select mems.recommendedby
        from recommenders recs
        inner join cd.members mems
            on mems.memid = recs.recommender
)
select recs.recommender, mems.firstname, mems.surname
    from recommenders recs
    inner join cd.members mems
        on recs.recommender = mems.memid
order by memid desc
```

[官网原题与讨论](https://pgexercises.com/questions/recursive/getupward.html)

:::

### 17.2 层级与路径

向上查找时，从当前记录沿着父编号找上一层。向下查找时，寻找父编号等于当前编号的所有子记录，一轮可能产生多个分支。

::: sql-practice recursive-getdownward

#### 第 70 题 · 向下查找推荐链

**题目描述**

从 1 号会员出发，找出他推荐的会员，以及这些会员继续推荐的人。返回编号、名、姓，按编号升序。

[做题](https://pgexercises.com/questions/recursive/getdownward.html)

:::

::: details 答案与解析

初始部分找 recommendedby = 1 的会员，递归部分找 recommendedby 等于上一轮会员编号的人。向下查询一次可能产生多个分支，因此每轮可以返回多行。

```sql
with recursive recommendeds(memid) as (
    select memid from cd.members where recommendedby = 1
    union all
    select mems.memid
        from recommendeds recs
        inner join cd.members mems
            on mems.recommendedby = recs.memid
)
select recs.memid, mems.firstname, mems.surname
    from recommendeds recs
    inner join cd.members mems
        on recs.memid = mems.memid
order by memid
```

[官网原题与讨论](https://pgexercises.com/questions/recursive/getdownward.html)

:::

同时查多条路径时，需要在中间结果里保留起点编号。真实数据可能形成环，还应加入访问路径或环检测，避免无限递归。

::: sql-practice recursive-getupwardall

#### 第 71 题 · 为任意会员构造推荐链

**题目描述**

编写通用 CTE，可通过 SELECT recommender FROM recommenders WHERE member = x 查询任意会员的上级推荐链。用 12 号和 22 号会员演示，按 member 升序、recommender 降序输出。

[做题](https://pgexercises.com/questions/recursive/getupwardall.html)

:::

::: details 答案与解析

CTE 同时保存起始会员 member 和当前推荐人 recommender。递归时固定 member，只向上推进 recommender。最终可以按起始会员筛选。官网示例还连接会员表输出推荐人的名和姓，这里保留这些辅助列。递归数据若可能有环，实际应用需要增加环检测。

```sql
with recursive recommenders(recommender, member) as (
    select recommendedby, memid
        from cd.members
    union all
    select mems.recommendedby, recs.member
        from recommenders recs
        inner join cd.members mems
            on mems.memid = recs.recommender
)
select recs.member member, recs.recommender, mems.firstname, mems.surname
    from recommenders recs
    inner join cd.members mems
        on recs.recommender = mems.memid
    where recs.member = 22 or recs.member = 12
order by recs.member asc, recs.recommender desc
```

[官网原题与讨论](https://pgexercises.com/questions/recursive/getupwardall.html)

:::

## 18. 应用与查询

### 18.1 执行计划

`EXPLAIN SQL语句` 展示数据库计划怎样读取数据。EXPLAIN ANALYZE 会实际执行语句，并报告实际行数与耗时。

例如，查看按学生姓名搜索的执行计划，观察数据库是否选择索引。

```sql
EXPLAIN SELECT * FROM demo.students WHERE name = '小林';
```

小表、或需要读取大部分行时，数据库也可能选择顺序扫描。[执行计划说明](https://www.postgresql.org/docs/current/sql-explain.html)

### 18.2 参数化查询

应用传入用户输入时，应将 SQL 模板与参数分别交给数据库驱动，避免直接拼接字符串。不同驱动的占位符写法可能不同。

例如，Python 的 Psycopg 使用 %s 作为值占位符，实际姓名放在第二个参数中。下面假设已经获得连接 conn。

```python
with conn.cursor() as cur:
    cur.execute(
        "SELECT id, name FROM demo.students WHERE name = %s",
        (user_name,),
    )
    rows = cur.fetchall()
```

占位符不需要加单引号，表名和列名也不能当作值参数传入。[Psycopg 参数说明](https://www.psycopg.org/psycopg3/docs/basic/params.html)

### 18.3 ORM

ORM 将表映射成模型类，将行映射成对象。调用模型的查询方法时，ORM 生成 SQL，再将结果转换成程序对象。

掌握 SQL 后，可以检查 ORM 生成的查询是否符合预期，例如是否重复查询、是否使用了正确的连接和分组。使用原始 SQL 接口时，仍需要通过参数传值。

## 19. 阅读资料

- [PostgreSQL 官方教程](https://www.postgresql.org/docs/current/tutorial.html)
- [PostgreSQL Exercises 数据介绍](https://pgexercises.com/gettingstarted.html)
- [聚合函数](https://www.postgresql.org/docs/current/functions-aggregate.html)
- [日期时间函数](https://www.postgresql.org/docs/current/functions-datetime.html)
- [字符串函数](https://www.postgresql.org/docs/current/functions-string.html)
- [窗口函数](https://www.postgresql.org/docs/current/functions-window.html)
- [公共表表达式与递归](https://www.postgresql.org/docs/current/queries-with.html)

本文练习相关均译编自 Alisdair Owens 的 [PostgreSQL Exercises](https://pgexercises.com/)，相应译编内容按 [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) 提供。
