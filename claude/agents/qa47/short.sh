#!/bin/bash
# short.sh : a test bundle whose long example game is 15 moves, so the ready card can be walked in under a minute (never the bundle that is handed over)
cd /home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60; F=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b7o/q
cp chess.jsx $F/tmp-chess.jsx
python3 - <<'P'
p='/home/user/chess-trainer/.claude/worktrees/agent-aaa2cce4f4b197c60/chess.jsx'; s=open(p,encoding='utf-8').read()
a=s.index("const GAL_LONG='"); b=s.index("';",a); g=s[a:b]; i=g.index(' 16. f4'); s=s[:a]+g[:i]+' 1-0'+s[b:]; open(p,'w',encoding='utf-8').write(s)
P
CT_OUT=$F/q47s.js bash gates/build.sh '#557' 2>&1 | tail -1; cp $F/tmp-chess.jsx chess.jsx; cmp chess.jsx $F/tmp-chess.jsx && echo restored
