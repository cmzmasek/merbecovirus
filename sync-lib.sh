#!/bin/sh
# Refreshes the viewer's libraries from the Archaeopteryx.js checkout beside
# this folder. Run it from this folder after the viewer has moved on.
set -e
SRC="${1:-../ArchaeopteryxJS/docs}"
command cp -f "$SRC"/lib/*.js lib/
grep -m1 "const VERSION" lib/archaeopteryx.js
