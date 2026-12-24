#!/bin/bash
# the front page's pictures from the app, then the three looks photographed (WB2)
cd /home/user/chess-trainer/.claude/worktrees/agent-acea97fecb5cb5c5d
D=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad/b3wb
timeout 40 node $D/pixels-legal.js > $D/pixels-legal.txt 2>&1; echo "legal exit $?" >> $D/pixels-legal.txt
CT_APP=$D/after/app.js timeout 85 node site/pictures.js > $D/pictures.txt 2>&1; echo "pictures exit $?" >> $D/pictures.txt
timeout 45 node $D/looks.js > $D/looks.txt 2>&1; echo "looks exit $?" >> $D/looks.txt
