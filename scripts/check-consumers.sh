#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
root=$PWD
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT

mkdir "$tmp/portico"
cp build.zig build.zig.zon "$tmp/portico/"
cp -R src pkg "$tmp/portico/"
mkdir "$tmp/api-only"
cp tests/consumer/api-only/{build.zig,build.zig.zon,api_test.zig} "$tmp/api-only/"
(cd "$tmp/api-only" && zig build test --summary all)

if [[ ${1:-} == --with-template ]]; then
    mkdir "$tmp/ssr-svelte"
    # Template checks use generated files, never the dependency install tree.
    tar -C "$root/templates/ssr-svelte" --exclude=node_modules --exclude=.zig-cache \
        --exclude=zig-out -cf - . | tar -C "$tmp/ssr-svelte" -xf -
    (cd "$tmp/ssr-svelte" && zig build test --summary all && zig build --summary all)
fi
