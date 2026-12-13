#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
root=$PWD
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT

mkdir "$tmp/portico"
cp build.zig build_examples.zig build.zig.zon "$tmp/portico/"
cp -R src pkg "$tmp/portico/"
mkdir "$tmp/api-only"
cp tests/consumer/api-only/{build.zig,build.zig.zon,api_test.zig,desktop_test.zig} "$tmp/api-only/"
(cd "$tmp/api-only" && zig build test --summary all)
(cd "$tmp/api-only" && zig build test -Ddesktop=true --summary all)
(cd "$tmp/api-only" && zig build desktop-compile -Ddesktop=true -Dtarget=x86_64-windows --summary all)

if [[ ${1:-} == --with-ssr-example ]]; then
    example="$tmp/portico/examples/ssr-svelte"
    mkdir -p "$example"
    # Preserve the example's relative path to Portico, with only prebuilt assets.
    tar -C "$root/examples/ssr-svelte" --exclude=node_modules --exclude=.zig-cache \
        --exclude=zig-out -cf - . | tar -C "$example" -xf -
    (cd "$example" && zig build test --summary all && zig build --summary all)
fi
