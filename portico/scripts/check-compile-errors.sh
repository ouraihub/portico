#!/usr/bin/env bash
# 断言 tests/compile_errors/*.zig 各自产生预期的编译错误。
#
# 每个用例首行写 `// expect-error: <片段>`。
# 三类失败都算失败：
#   1. 编译成功（校验漏了）
#   2. 报错文案不含预期片段（报的不是这个错）
#   3. 缺少 expect-error 头
set -uo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$root"

# 模块依赖图：与 build.zig 保持一致。新增层时必须同步这里。
# 写法要点：`--dep X` 必须在它所属的 `-M...` 之前，且 root 模块的 --dep 要在整串最前面。
build_args() {
  local f="$1"
  echo "-fno-emit-bin" \
    "--dep base --dep router --dep extract --dep response --dep di --dep app --dep server -Mroot=$f" \
    "-Mbase=pkg/base/src/root.zig" \
    "--dep base -Mresponse=pkg/response/src/root.zig" \
    "--dep base --dep response -Mextract=pkg/extract/src/root.zig" \
    "--dep base -Mdi=pkg/di/src/root.zig" \
    "--dep base --dep extract --dep response -Mrouter=pkg/router/src/root.zig" \
    "--dep base --dep router --dep extract --dep response -Mserver=pkg/server/src/root.zig" \
    "--dep base --dep router --dep extract --dep response --dep di --dep server -Mapp=pkg/app/src/root.zig"
}

fail=0
count=0
shopt -s nullglob

for f in tests/compile_errors/*.zig; do
  count=$((count + 1))

  # 去掉可能残留的 CR，避免 CRLF 文件让匹配失败
  exp="$(sed -n 's|^// expect-error: ||p' "$f" | head -1 | tr -d '\r')"
  if [ -z "$exp" ]; then
    echo "FAIL $f: missing '// expect-error:' header"
    fail=1
    continue
  fi

  out="$(eval zig build-exe $(build_args "$f") 2>&1)"
  rc=$?

  if [ $rc -eq 0 ]; then
    echo "FAIL $f: compiled but expected error '$exp'"
    fail=1
  elif ! printf '%s' "$out" | grep -qF -- "$exp"; then
    echo "FAIL $f: stderr missing '$exp'"
    printf '%s\n' "$out" | grep -E "error:" | head -3
    fail=1
  else
    echo "PASS $f"
  fi
done

if [ "$count" -eq 0 ]; then
  echo "FAIL: no compile-error cases found under tests/compile_errors/"
  exit 1
fi

if [ $fail -ne 0 ]; then
  echo "--- $count case(s), failures above"
  exit 1
fi
echo "--- all $count compile-error case(s) passed"
