#!/bin/bash
set -e
MSG="$1"
cd /home/user/work && cp /home/user/maktabati/src/history/*.js mod/ && cp /home/user/maktabati/src/history/{build_hist.py,finhook.py,unify.py,unify.txt} . && python3 -I build_hist.py >/dev/null && node --check out.js
cd /home/user/tests && NODE_PATH=$(npm root -g) node t_acl.js /home/user/work/out.js 2>&1 | grep -E "^(iPhone|iPad|ERR)" | cut -c1-200
cp /home/user/work/out.js /home/user/maktabati/lib.js && cp /home/user/tests/t_acl.js /home/user/maktabati/src/history/tests/t13.js
cd /home/user/maktabati && sed -i "s#const OUT=process.argv\[2\],#const OUT=process.argv[2]||'/home/user/work/out.js',#" src/history/tests/t13.js && git add -A && git commit -qm "$MSG

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_019Rjyk1dNUbb4fDv2ZoyZJq" && git push -q origin claude/project-thread-w6m0ym && git push -q origin HEAD:main && git log --oneline -1
