#!/bin/bash
# bundle the page engine: engine/dist/engine.js (iife, no dependencies)
cd "$(dirname "$0")"
ESB=${ESBUILD:-/home/user/OpenMontage/remotion-composer/node_modules/esbuild/bin/esbuild}
mkdir -p dist
$ESB src/main.ts --bundle --format=iife --outfile=dist/engine.js --log-level=warning --target=es2020
