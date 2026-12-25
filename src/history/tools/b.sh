#!/bin/bash
# build only
cd /home/user/work && cp /home/user/maktabati/src/history/*.js mod/ && cp /home/user/maktabati/src/history/{build_hist.py,finhook.py,unify.py,unify.txt} . && python3 -I build_hist.py 2>&1 | grep -v Warning | grep -v "^  rep\|^  s=\|^  _" | tail -3 && node --check out.js
