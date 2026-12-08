#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

if [[ $(zig version) != 0.17.1 ]]; then
    echo 'Portico requires Zig 0.17.1' >&2
    exit 1
fi

zig fmt --check build.zig build.zig.zon pkg src examples tests bench
if [[ -d templates ]]; then
    for source in templates/*/{build.zig,build.zig.zon,src,tests}; do
        [[ ! -e "$source" ]] || zig fmt --check "$source"
    done
fi

shopt -s globstar nullglob
files=(build.zig README.md)
for file in build.zig.zon {pkg,src,examples,tests,bench,scripts,templates}/**/*.{zig,zon,md,sh}; do
    [[ "$file" != */node_modules/* ]] || continue
    [[ ! -f "$file" ]] || files+=("$file")
done

awk '
    FNR == 501 {
        printf "%s: exceeds 500 lines\n", FILENAME
        failed = 1
    }
    FILENAME ~ /\.zig$/ && $0 ~ /^[[:space:]]*test([^[:alnum:]_]|$)/ &&
    FILENAME !~ /^tests\/(unit|integration|compile_errors|fuzz|consumer)\// &&
    FILENAME !~ /^(examples|templates)\/[^\/]+\/tests\// {
        printf "%s:%d: test declaration outside a test directory\n", FILENAME, FNR
        failed = 1
    }
    END { if (failed) exit 1 }
' "${files[@]}"
