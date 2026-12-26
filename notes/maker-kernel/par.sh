#!/bin/sh
# par.sh BIN OUTFILE FILES...: each file in a process of its own, 10 at once, 20 s each
b=$1; o=$2; shift 2
printf '%s\n' "$@" | nice -n 10 xargs -P 10 -I{} sh -c 'timeout 20 "$0" "$1" || echo "$1 TIMEOUT"' "$b" {} | sort > "$o"
