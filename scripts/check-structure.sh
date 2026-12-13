#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

if [[ $(zig version) != 0.17.1 ]]; then
    echo 'Portico requires Zig 0.17.1' >&2
    exit 1
fi

# Inspect project sources only, including untracked ones. A staged toolchain or a
# downloaded dependency must not become a Portico test or formatting target.
zig_files=(build.zig build_examples.zig build.zig.zon)
files=("${zig_files[@]}" README.md)
while IFS= read -r -d '' file; do
    files+=("$file")
    case "$file" in *.zig|*.zon) zig_files+=("$file") ;; esac
done < <(find pkg src examples tests bench scripts \
    -type d \( -name node_modules -o -name zig-pkg -o -name zig-out -o -name .zig-cache -o -name dist \) -prune -o \
    -type f \( -name '*.zig' -o -name '*.zon' -o -name '*.md' -o -name '*.sh' -o -name '*.bat' -o -name '*.mjs' \) -print0)
zig fmt --check "${zig_files[@]}"

awk '
    FNR == 501 {
        printf "%s: exceeds 500 lines\n", FILENAME
        failed = 1
    }
    FILENAME ~ /\.zig$/ && $0 ~ /^[[:space:]]*test([^[:alnum:]_]|$)/ &&
    FILENAME !~ /^tests\/(unit|integration|compile_errors|fuzz|consumer)\// &&
    FILENAME !~ /^examples\/[^\/]+\/tests\// {
        printf "%s:%d: test declaration outside a test directory\n", FILENAME, FNR
        failed = 1
    }
    END { if (failed) exit 1 }
' "${files[@]}"
