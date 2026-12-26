#!/bin/sh
# builds dev and release, then the recipes that made trouble
nice -n 10 tools/blood build --dev atry.main -o build/atryd 2>&1 | grep -v "^ok" | head -${L:-30}
for f in 15_flush_boxes 06_bolt e5_ball_line 16_dice; do ROUNDS=1 timeout 10 build/atryd build/audit/audit/sculta-shapes/recipes/$f.txt 2>&1 | head -11|cut -c1-600; done
