#!/bin/sh
# máy chủ tĩnh để thử các trang đã đóng gói
cd /home/claude/bk/out && exec python3 -I -m http.server 8765 --bind 127.0.0.1
