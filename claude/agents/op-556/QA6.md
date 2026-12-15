# QA6 - gate 147 TC-R439, the paired rule calibrated on a quiet machine (batch 17, B4)

jobs/gate-147-reads-one-long-task-over-its-5000-ms-ceiling-2026-12-12. Measured Tue 15 Dec 2026, 08:52-09:46Z (3:52-4:46am ET), B4 the only seat running (the lead's word); `cat /proc/loadavg` before every run, no other gate process at any start (the 1-min load of 1.2-1.8 is this gate's own browser).

- Rule (commit c1d4acc3): 3 paired review sessions, order alternating, against origin/main's app.js in the same process; red when the paired median difference > 3000 ms AND new median > 2.0x old, or new median > 10000 ms.
- Control (c1d4acc3 record, CT_G147_ONLY=review): the tree before SPD-07 (7ea1e9ef's chess.jsx, trial e4f5b28887b7) new 14002/13983/14684 ms against old 2945/3220/3259 - diff 11057, ratio 4.35, TC-R439 red. The af1fd7d3 trial aacdba5ca44f: new 2762/2760/3658, old 2785/2746/2577 - diff 14, ratio 1.01, 6/0.
- Ten full runs of gate 147 on trial aacdba5ca44f (af1fd7d3, src 9e60f6fa71e0), 12/0 each:

```
RUN 1 start 09:03:28 load 1.31 1.70 1.24 2/157 28665 others 0
RUN 1 end 09:07:35 12 pass, 0 fail | median 2578 ms new against 2113 ms old at 4x (sums new 3001/2325/2578, old 2651/2016/2113; ratio 1.22, paired median diff 350 ms
RUN 2 start 09:07:35 load 1.65 1.82 1.41 1/163 30546 others 0
RUN 2 end 09:11:52 12 pass, 0 fail | median 2886 ms new against 2655 ms old at 4x (sums new 3636/2547/2886, old 2223/3020/2655; ratio 1.09, paired median diff 231 ms
RUN 3 start 09:11:52 load 1.53 1.77 1.49 1/158 32275 others 0
RUN 3 end 09:16:14 12 pass, 0 fail | median 2652 ms new against 2731 ms old at 4x (sums new 2652/2104/2838, old 3248/2731/2467; ratio 0.97, paired median diff -596 ms
RUN 4 start 09:16:14 load 1.80 1.90 1.63 1/164 1703 others 0
RUN 4 end 09:20:43 12 pass, 0 fail | median 3013 ms new against 3128 ms old at 4x (sums new 2386/3375/3013, old 3128/2677/3911; ratio 0.96, paired median diff -742 ms
RUN 5 start 09:20:43 load 1.45 1.85 1.70 1/163 3535 others 0
RUN 5 end 09:25:13 12 pass, 0 fail | median 3058 ms new against 3289 ms old at 4x (sums new 3058/2935/3088, old 3289/4489/2765; ratio 0.93, paired median diff -231 ms
RUN 6 start 09:25:13 load 1.58 1.88 1.77 1/167 5495 others 0
RUN 6 end 09:29:32 12 pass, 0 fail | median 3073 ms new against 2660 ms old at 4x (sums new 2843/3073/3120, old 2660/2204/2750; ratio 1.16, paired median diff 370 ms
RUN 7 start 09:29:32 load 1.62 1.87 1.80 1/165 7329 others 0
RUN 7 end 09:33:54 12 pass, 0 fail | median 2312 ms new against 2871 ms old at 4x (sums new 2312/2268/3184, old 2871/3086/2859; ratio 0.81, paired median diff -559 ms
RUN 8 start 09:33:54 load 1.23 1.69 1.76 1/161 9157 others 0
RUN 8 end 09:38:08 12 pass, 0 fail | median 2852 ms new against 2850 ms old at 4x (sums new 2852/3323/2226, old 2850/2905/2149; ratio 1.00, paired median diff 77 ms
RUN 9 start 09:38:08 load 1.80 1.89 1.83 1/162 11134 others 0
RUN 9 end 09:42:13 12 pass, 0 fail | median 2230 ms new against 2509 ms old at 4x (sums new 2917/2230/2107, old 3893/2509/2406; ratio 0.89, paired median diff -299 ms
RUN 10 start 09:42:13 load 1.36 1.72 1.78 1/159 12934 others 0
RUN 10 end 09:46:29 12 pass, 0 fail | median 2594 ms new against 2869 ms old at 4x (sums new 2497/2732/2594, old 2691/2869/3049; ratio 0.90, paired median diff -194 ms
```

Spread over the ten: single-session sums 2104-3636 ms new and 2016-4489 ms old (one old session at 4489, within 511 ms of the retired 5000 ceiling - the outlier the job is about); paired median differences -742 to +370 ms against the 3000 line; ratios 0.81-1.22 against 2.0. The control sits at 11057 ms and 4.35.
