@echo off
title Linux Internals Lab - Local Server
echo Starting Linux Internals Lab...
echo.
echo Server will start on http://localhost:8000/linux/
echo.
echo Keep this window open while using the lab.
echo Close this window to stop the server.
echo.
cd ..
python -m http.server 8000
