#!/bin/bash
# one place in the line for my three drawings: the pages for my eyes, the reviewers' pictures, the two text versions
S=/tmp/claude-0/-home-user-chess-trainer/b6e970b2-dd05-5460-9815-e9766458d6a3/scratchpad; W=/home/user/chess-trainer/.claude/worktrees/agent-a822c442c431b3f20
export CT_APP=$S/b15/trial2.js
OUT=$S/shots-b15/look timeout 40 node $S/b15/look.js; OUT=$S/shots-b15 timeout 20 node $S/b15/q11.js; timeout 85 node $W/store/forms/draw.js online-start,online-game,chat,friends,nearby,tournaments,account,scan
