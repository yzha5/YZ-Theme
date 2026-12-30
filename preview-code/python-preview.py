# YZ Theme Dark — Python 预览

"""模块文档字符串：绿色字符串"""

import re
from dataclasses import dataclass
from typing import Optional

# 注释：斜体灰蓝色
CONSTANT: int = 42
HEX = 0xFF
BINARY = 0b1010
FLOAT = 3.14159
PATTERN = re.compile(r"^[a-z]+-\d{2,4}$")   # 正则 + 转义

def decorator(fn):
    return fn

@decorator
class NeonService:
    """类文档字符串"""

    def __init__(self, name: str = "yz"):
        self.name = name
        self._items: list[str] = []

    def greet(self, user: Optional[str] = None) -> str:
        if user is None or user == "":
            return f"Hello, {self.name}!\t"   # f-string 插值与转义
        for index, item in enumerate(self._items):
            if index > 10:
                break
            elif index == 5:
                continue
        try:
            assert self.name, "name required"
            raise ValueError("boom")
        except ValueError as exc:
            print(f"error: {exc}")
        finally:
            pass
        return " and ".join(self._items)

    @staticmethod
    def helper(value: int) -> bool:
        return value in (1, 2, 3) and not False

# ---------- 无效 / 错误 Python 示例 ----------
def :                       # 语法错误：缺少函数名
    return True

if True
    x = "未闭合的字符串
    bad = @#$%^&*           # 非法字符
    return undefined_name   # 未定义变量
