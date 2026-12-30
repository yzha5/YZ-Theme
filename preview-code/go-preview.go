// ============================================================
// YZ Theme Dark — Go 预览
// 观察 package/import / keyword / support.type / support.function /
//       string / rune / number / struct tag / invalid 等 scope
// ============================================================

//go:build !windows

package main

import (
	"context"
	"errors"
	"fmt"
	"math/rand"
	"regexp"
	"strings"
	"sync"
	"time"
)

// User 文档注释：结构体与字段
type User struct {
	ID        int64     `json:"id" db:"id"`
	Username  string    `json:"username" validate:"required"`
	Email     string    `json:"email,omitempty"`
	Active    bool      `json:"active"`
	Balance   float64   `json:"balance"`
	Tags      []string  `json:"tags"`
	CreatedAt time.Time `json:"created_at"`
}

// Repository 泛型接口
type Repository[T any] interface {
	FindByID(ctx context.Context, id int64) (*T, error)
	Save(ctx context.Context, item *T) error
}

type Service[T any] struct {
	repo Repository[T]
	mu   sync.RWMutex
	cache map[int64]*T
}

var (
	ErrNotFound = errors.New("user not found")
	MaxRetries  = 3
	Version     = "1.0.0"
	constScale  = 1_000_000
)

const (
	StatusActive   = iota
	StatusDisabled
	StatusDeleted
)

// ---------- 函数、方法、defer、错误处理 ----------
func NewService[T any](repo Repository[T]) *Service[T] {
	return &Service[T]{
		repo:  repo,
		cache: make(map[int64]*T),
	}
}

func (s *Service[T]) Get(ctx context.Context, id int64) (*T, error) {
	s.mu.RLock()
	if cached, ok := s.cache[id]; ok {
		s.mu.RUnlock()
		return cached, nil
	}
	s.mu.RUnlock()

	item, err := s.repo.FindByID(ctx, id)
	if err != nil {
		if errors.Is(err, ErrNotFound) {
			return nil, fmt.Errorf("get %d: %w", id, err)
		}
		return nil, err
	}

	s.mu.Lock()
	defer s.mu.Unlock()
	s.cache[id] = item
	return item, nil
}

// ---------- 控制流、range、switch、select ----------
func classify(n int) string {
	switch {
	case n < 0:
		return "negative"
	case n == 0:
		return "zero"
	case n > 100:
		return "big"
	default:
		return "small"
	}
}

func loopDemo(items []string) (count int) {
	for i, item := range items {
		if strings.TrimSpace(item) == "" {
			continue
		}
		if i > 100 {
			break
		}
		count += len(item)
	}
	for i := 0; i < MaxRetries; i++ {
		count++
	}
	return count
}

func worker(jobs <-chan int, results chan<- int, done chan struct{}) {
	for {
		select {
		case n, ok := <-jobs:
			if !ok {
				return
			}
			results <- n * n
		case <-done:
			return
		case <-time.After(3 * time.Second):
			fmt.Println("timeout")
		}
	}
}

func main() {
	// ---------- 字符串、rune、数字、正则 ----------
	greeting := "Hello, \tYZ Theme!\n"
	raw := `原始字符串：不处理 \n 转义，可包含 "引号"`
	letter := 'A'
	unicode := '\u4e2d'
	hex, bin, oct := 0xFF, 0b1010, 0o755
	imag := 1 + 2i
	pi := 3.1415926
	re := regexp.MustCompile(`^[a-z]+-\d{2,4}$`)

	fmt.Println(greeting, raw, letter, unicode, hex, bin, oct, imag, pi)
	fmt.Println(re.MatchString("yz-2026"))

	// goroutine、channel、panic/recover
	jobs := make(chan int, 10)
	results := make(chan int, 10)
	done := make(chan struct{})

	go func() {
		defer close(results)
		worker(jobs, results, done)
	}()

	go func() {
		defer func() {
			if r := recover(); r != nil {
				fmt.Println("recovered:", r)
			}
		}()
		panic("something went wrong")
	}()

	for i := 0; i < 5; i++ {
		jobs <- i + rand.Intn(10)
	}
	close(jobs)

	for res := range results {
		fmt.Println("result:", res)
	}
	close(done)

	// ---------- 字面量与内置函数 ----------
	var buf []byte
	buf = append(buf, []byte("neon")...)
	copy(buf, "dark")
	_ = strings.ToUpper("go")
	_ = fmt.Sprintf("%s=%d", "count", len(buf))
	_ = context.Background()
	_ = errors.New("custom error")
	_ = classify(-1)
	_ = loopDemo([]string{"a", "b"})
	_ = nil
}

// ============================================================
// 以下为故意写入的无效 / 错误 Go 代码（观察 invalid 与错误波浪线）
// ============================================================
func broken( {
	var x = ;                 // 缺少表达式
	const missingValue =      // 缺少值
	s := "未闭合的字符串       // 字符串未闭合
	@@@ ### $%^&*             // 非法字符：invalid / invalid.illegal
	return undefinedVar
}

var duplicate int = 12
var duplicate string = "重复声明"

type Bad interface {
	Method( ;
}
