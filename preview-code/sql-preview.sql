-- ============================================================
-- YZ Theme Dark — SQL 预览
-- 观察 comment / keyword / storage / string / number / function /
--       operator / constant / invalid 等 scope 的着色
-- ============================================================

/* 多行注释：跨表关联与聚合统计 */
CREATE DATABASE IF NOT EXISTS neon_demo DEFAULT CHARACTER SET utf8mb4;

CREATE TABLE users (
    id          BIGINT PRIMARY KEY AUTO_INCREMENT,
    username    VARCHAR(64) NOT NULL UNIQUE,
    email       VARCHAR(128) DEFAULT '',
    age         INT CHECK (age >= 0),
    balance     DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    is_active   BOOLEAN DEFAULT TRUE,
    tags        JSONB,
    created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted_at  TIMESTAMP NULL
);

CREATE INDEX idx_users_active ON users (is_active, created_at DESC);

-- ---------- 查询、连接、CTE、窗口函数 ----------
WITH active_users AS (
    SELECT id, username, age, balance
    FROM users
    WHERE is_active = TRUE
      AND age BETWEEN 18 AND 65
      AND email LIKE '%@example.com'
),
ranked AS (
    SELECT
        u.id,
        u.username,
        COALESCE(SUM(o.amount), 0) AS total_amount,
        COUNT(*) AS order_count,
        ROW_NUMBER() OVER (PARTITION BY u.id ORDER BY u.created_at DESC) AS rn
    FROM active_users u
    LEFT JOIN orders o ON o.user_id = u.id AND o.status <> 'cancelled'
    GROUP BY u.id, u.username
    HAVING COUNT(*) > 0
)
SELECT
    r.username,
    CASE
        WHEN r.total_amount >= 10000 THEN 'VIP'
        WHEN r.total_amount >= 1000  THEN 'MEMBER'
        ELSE 'NEW'
    END AS tier,
    ROUND(r.total_amount * 1.08, 2) AS with_tax
FROM ranked r
WHERE r.rn = 1
ORDER BY r.total_amount DESC
LIMIT 20 OFFSET 0;

-- ---------- 聚合、集合运算与子查询 ----------
SELECT DISTINCT department_id FROM employees
UNION ALL
SELECT DISTINCT dept_id FROM contractors;

SELECT * FROM users AS u
WHERE u.id IN (SELECT user_id FROM orders WHERE amount >= 500)
  AND (u.username IS NOT NULL OR u.email IS NOT NULL);

-- ---------- 增删改、事务与字面量 ----------
BEGIN TRANSACTION;

INSERT INTO users (username, email, age, balance, tags)
VALUES ('neo', 'neo@example.com', 30, 1234.56, '["admin", "dev"]'),
       ('trinity', 'trinity@example.com', 28, 0x1F, '{"role": "editor"}');

UPDATE users
SET balance = balance + 100,
    email = 'updated@example.com'
WHERE username = 'neo'
  AND created_at >= '2026-01-01 00:00:00';

DELETE FROM users
WHERE is_active = FALSE
  AND deleted_at < NOW() - INTERVAL '30 days';

COMMIT;
-- ROLLBACK;

-- ---------- 数字、转义、标识符与运算符 ----------
SELECT
    42, 3.14159, 1e10, 0xFF, 0b1010,
    'it''s escaped', '换行\n制表\t引号\"',
    $$美元引用字符串 $$,
    "quoted_identifier", `backtick_identifier`,
    1 + 2 * 3 / 4 - 5 % 6,
    1 = 1 AND 2 <> 3 OR NOT FALSE,
    'a' || 'b',
    CAST(age AS VARCHAR(10))
FROM users;

-- ---------- 无效 / 错误 SQL 示例（观察 invalid 与错误波浪线） ----------
SELEC * FORM users;                  -- 关键字拼写错误
SELECT FROM WHERE;                   -- 缺少列名与表名
SELECT id, FROM users;               -- 尾随逗号
SELECT '未闭合的字符串 FROM users;    -- 未闭合字符串
SELECT id FROM users WHERE age = 12abc; -- 非法数字字面量
UPDATE users SET ;                   -- 缺少赋值表达式
DROP TABLE @@@ ###;                  -- 非法字符：invalid / invalid.illegal
/* 未闭合的多行注释
SELECT 1;
