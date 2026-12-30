// ============================================================
// YZ Theme Dark — Java 预览
// 观察 package/import / keyword / annotation / class / generic /
//       string / text block / number / invalid 等 scope 的着色
// ============================================================

package com.yz.theme.preview;

import java.io.IOException;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.CompletableFuture;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * Javadoc 注释：用户实体
 * @param id 用户 ID
 * @param name 用户名
 */
public record User(long id, String name, String email, boolean active) {
    public String displayName() {
        return name + " <" + email + ">";
    }
}

@FunctionalInterface
interface Validator<T> {
    boolean validate(T value) throws IllegalArgumentException;
}

@Deprecated(since = "1.0", forRemoval = true)
class LegacyService {
    public String oldApi() {
        return "deprecated";
    }
}

public class NeonService<T extends Comparable<T>> {

    private static final int MAX_SIZE = 1_000_000;
    private static final double RATE = 0.08d;
    private static final long TIMEOUT_MS = 3_000L;
    private final List<T> items = new ArrayList<>();
    private volatile boolean ready = false;

    static {
        System.setProperty("yz.theme", "neon-dark");
    }

    public NeonService() {
        this.ready = true;
    }

    // ---------- 注解、泛型、lambda、Stream ----------
    @Override
    public String toString() {
        return "NeonService{items=" + items.size() + ", ready=" + ready + "}";
    }

    @SuppressWarnings("unchecked")
    public List<T> sorted() {
        return items.stream()
                .filter(item -> item != null)
                .sorted(Comparator.naturalOrder())
                .collect(Collectors.toList());
    }

    public Map<String, List<User>> groupByDomain(List<User> users) {
        return users.stream()
                .filter(User::active)
                .collect(Collectors.groupingBy(user -> {
                    String[] parts = user.email().split("@");
                    return parts.length > 1 ? parts[1] : "unknown";
                }));
    }

    public Optional<User> findById(long id, List<User> users) {
        return users.stream().filter(u -> u.id() == id).findFirst();
    }

    // ---------- 控制流、异常、try-with-resources ----------
    public CompletableFuture<String> fetchAsync(int code) {
        return CompletableFuture.supplyAsync(() -> {
            try (java.io.BufferedReader reader = new java.io.BufferedReader(
                    new java.io.StringReader("payload:" + code))) {
                String line = reader.readLine();
                switch (code) {
                    case 200 -> { return "OK: " + line; }
                    case 404 -> { throw new IllegalStateException("not found"); }
                    default -> { return "UNKNOWN: " + line; }
                }
            } catch (IOException | IllegalStateException e) {
                System.err.println("error: " + e.getMessage());
                return "FAILED";
            } finally {
                ready = false;
            }
        });
    }

    public void validate(User user) throws IllegalArgumentException {
        if (user == null || user.name().isBlank()) {
            throw new IllegalArgumentException("invalid user");
        } else if (!user.active()) {
            System.out.println("inactive user: " + user.name());
        } else {
            for (int i = 0; i < 3; i++) {
                System.out.printf("check %d: %s%n", i, user.displayName());
            }
        }
        assert user.id() > 0 : "id must be positive";
    }

    // ---------- 字面量、字符串、文本块、转义 ----------
    public void literals() {
        int dec = 42;
        long big = 9_007_199_254_740_993L;
        double pi = 3.14159d;
        float f = 2.5f;
        int hex = 0xFF;
        int bin = 0b1010;
        char ch = '\u4e2d';
        boolean flag = true;
        String escaped = "tab\t newline\n quote\" backslash\\ unicode\u00A9";
        String textBlock = """
                {
                  "theme": "YZ Theme Dark",
                  "background": "#050A14"
                }
                """;
        String regex = "^[a-z]+-\\d{2,4}$";
        Object nothing = null;
        System.out.println(dec + big + pi + f + hex + bin + ch + flag
                + escaped + textBlock + regex + nothing);

        @Deprecated
        LegacyService legacy = new LegacyService();
        System.out.println(legacy.oldApi());
    }
}

// ============================================================
// 以下为故意写入的无效 / 错误 Java 代码（观察 invalid 与错误波浪线）
// ============================================================
class Broken {
    public void fail() {
        int x = ;                       // 缺少表达式
        String s = "未闭合的字符串;      // 字符串未闭合
        List<String> list = new ArrayList<String; // 缺少泛型闭合尖括号
        @@@ ### $%^&*                   // 非法字符：invalid / invalid.illegal
        return 1;                       // void 方法中不能返回值
        if (true)                       // 缺少语句体
    }

    public static void ;                // 缺少方法名
        unclosed brace {                // 括号不匹配
}
