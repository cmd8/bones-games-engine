#!/bin/sh
# cross.sh MESHDIR KIND(round|shell|*) : counts with the report's judge, 10 processes
j=build/audit/audit/sculta-shapes/tools
ls build/$1/$2*.mesh | grep -v grille | OPENBLAS_NUM_THREADS=1 nice -n 10 xargs -P 10 -n 15 build/venv/bin/python $j/cross.py $j > build/$1.$(echo $2 | tr -d /).judge 2>build/judge.err
awk -v k=$2 '{n++; for(i=1;i<=NF;i++){if($i=="open"&&$(i+1)>0)o++; if($i=="doubled"&&$(i+1)>0)d++; if($i=="slivers")s+=$(i+1); if($i=="crossing"&&$(i+1)>0)c++}} END{print k": "n" parts, open "o+0", doubled "d+0", slivers "s+0", crossing "c+0}' build/$1.$(echo $2 | tr -d /).judge
