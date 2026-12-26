#!/bin/bash
# prof.sh BIN FILE [N]
SAMP=build/s.$$ LD_PRELOAD=$PWD/build/samp.so ROUNDS=${ROUNDS:-1} $1 $2 | cut -c1-150; python3 build/prof.py $1 build/s.$$ ${3:-8}; rm build/s.$$
