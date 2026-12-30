// ============================================================
// 主题调色预览文件 sample.ts
// 用途：观察 comment / keyword / string / number / variable /
//       function / type / class / interface / enum / decorator /
//       regex / template / invalid / deprecated 等 scope 的着色
// ============================================================

/* 多行注释
   第二行注释
   第三行注释 */

/**
 * JSDoc 注释（通常有独立颜色）
 * @param name 用户名
 * @param age  年龄
 * @returns 拼接后的问候语
 */
function greet(name: string, age: number): string {
  // 单行注释
  const prefix: string = "Hello, ";        // 双引号字符串
  const suffix: string = '!';              // 单引号字符串
  const template: string = `${prefix}${name}${suffix}`; // 模板字符串 + 插值
  const multiline: string = `第一行
第二行`;                                   // 多行模板字符串
  return template + age.toString();
}

// ---------- 关键字与存储类型 ----------
export const PI: number = 3.14159;         // 浮点数
export let counter: number = 0;            // let 变量
export var legacy: boolean = true;         // var + 布尔
const big: bigint = 9007199254740993n;     // bigint
const sym: symbol = Symbol("sym");         // symbol
const nothing: null = null;                // null
const undef: undefined = undefined;        // undefined
const hex: number = 0xff;                  // 十六进制
const bin: number = 0b1010;                // 二进制
const oct: number = 0o755;                 // 八进制
const exp: number = 1e10;                  // 科学计数
const sep: number = 1_000_000;             // 数字分隔符
const re: RegExp = /^[a-z]+-\d{2,4}$/gi;   // 正则字面量

// ---------- 控制流关键字 ----------
function controlFlow(x: number): string {
  if (x > 10) {
    return "big";
  } else if (x > 5) {
    return "medium";
  } else {
    return "small";
  }
}

function loopDemo(): void {
  for (let i = 0; i < 3; i++) {
    console.log(i);
  }
  while (false) {
    break;
  }
  do {
    continue;
  } while (false);
  switch (1) {
    case 1:
      break;
    default:
      break;
  }
  try {
    throw new Error("boom");
  } catch (e) {
    console.error(e);
  } finally {
    // done
  }
}

// ---------- 类、接口、类型、枚举 ----------
interface User {
  readonly id: number;
  name: string;
  email?: string;
  roles: string[];
}

type Role = "admin" | "editor" | "viewer";   // 联合类型 + 字符串字面量
type Handler = (user: User) => void;          // 函数类型
type Pair<T, U> = [T, U];                     // 元组泛型

enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE",
}

const enum Direction {
  Up,
  Down,
}

class BaseService {
  private readonly name: string;
  protected static count: number = 0;

  constructor(name: string) {
    this.name = name;
    BaseService.count++;
  }

  public getName(): string {
    return this.name;
  }
}

class UserService extends BaseService implements Handler {
  constructor(private users: User[] = []) {
    super("UserService");
  }

  public call(user: User): void {
    this.users.push(user);
  }

  public async fetchUser(id: number): Promise<User | undefined> {
    await Promise.resolve();
    return this.users.find((u) => u.id === id);
  }
}

// ---------- 泛型、装饰器、getter/setter ----------
function identity<T>(arg: T): T {
  return arg;
}

function deprecated(fn: Function): Function {
  return fn;
}

@deprecated
function oldApi(): void {
  // 已弃用
}

class Box<T> {
  private _value: T;
  constructor(value: T) {
    this._value = value;
  }
  get value(): T {
    return this._value;
  }
  set value(v: T) {
    this._value = v;
  }
}

// ---------- 数组、对象、解构、展开 ----------
const nums: number[] = [1, 2, 3, 4, 5];
const [first, second, ...rest] = nums;        // 数组解构 + 剩余
const obj = { a: 1, b: "two", c: true };      // 对象字面量
const { a, b: renamedB, ...others } = obj;    // 对象解构 + 重命名 + 剩余
const merged = { ...obj, d: 4 };              // 展开
const arrow = (x: number): number => x * 2;   // 箭头函数
const asyncArrow = async (): Promise<void> => { // async 箭头
  await Promise.resolve();
};

// ---------- 可选链、空值合并、断言 ----------
const maybe: User | undefined = undefined;
const nameLen = maybe?.name?.length ?? 0;     // ?. 和 ??
const forced = (maybe as unknown as User).name; // as 类型断言
const nonNull = maybe!.name;                  // 非空断言

// ---------- 无效代码 / 错误示例（用于观察错误波浪线颜色） ----------
// @ts-expect-error
const wrongType: number = "not a number";     // 类型错误
// @ts-expect-error
const missingProp = maybe.nonexistent;         // 属性不存在
// @ts-expect-error
const badCall = greet(123);                    // 参数类型错误
// @ts-expect-error
const badSyntax = ;                             // 语法错误

// ---------- 弃用/未使用（用于观察 warning / deprecated 颜色） ----------
const unusedVariable: number = 42;             // 未使用变量（灰色提示）
// @ts-expect-error
oldApi();                                       // 调用弃用函数

// ---------- 字符串转义与特殊字符 ----------
const escapes: string = "tab\t newline\n quote\" backslash\\ unicode\u00A9";
const rawPath: string = "C:\\Users\\demo\\file.ts";
const html: string = "<div class=\"box\">hello &amp; world</div>";

// ---------- 运算符 ----------
const ops: number = (1 + 2) * 3 / 4 - 5 % 6;
const logic: boolean = true && false || !false;
const bitwise: number = 0b1100 & 0b1010 | 0b0001 ^ 0b0010 << 1 >> 1 >>> 1;
const compare: boolean = 1 === 1 && 2 !== 3 && 4 < 5 && 6 >= 6;
const ternary: string = logic ? "yes" : "no";
const nullish: number = (maybe?.id ?? 0) + 1;

// ---------- 导入导出（用于观察 import/export 着色）----------
export { greet, controlFlow, loopDemo, identity, UserService, Color, Direction };
export default BaseService;

// ---------- 纯无效 token / 语法错误（观察 invalid 与 error 着色） ----------
// @ts-nocheck
const broken = ;                       // 缺少表达式：语法错误
const unterminated = "未闭合的字符串    // 字符串未闭合：后续全部被吞入
const badTokens = @#$%^&* ???;         // 非法字符：invalid / invalid.illegal
function ( { : }                       // 残缺的函数与括号
const colorLiteral: string = "#FF4D6D"; // 颜色常量：constant.other.color
const templateMix = `值: ${broken} \t 结束`; // 模板插值 + 转义字符