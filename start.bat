@echo off
chcp 65001 > nul
echo ========================================
echo   To-Do-List 应用启动中...
echo ========================================
echo.

echo [1/2] 启动后端服务器 (MySQL + Express)...
start "后端服务器" cmd /k "cd /d c:\Users\lenovo\Documents\aaa大学文件\认识实习\to-do-list && node server.js"

timeout /t 1 /nobreak > nul

echo [2/2] 启动前端开发服务器 (Vite)...
start "前端服务器" cmd /k "cd /d c:\Users\lenovo\Documents\aaa大学文件\认识实习\to-do-list && npm run dev"

echo.
echo ========================================
echo   启动完成！
echo   后端服务器: http://localhost:3000
echo   前端应用:   http://localhost:5173/
echo ========================================
echo.
pause