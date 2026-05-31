# To-Do-List 一键启动脚本
# 同时启动后端服务器和前端开发服务器

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  To-Do-List 应用启动中..." -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 启动后端服务器 (端口 3000)
Write-Host "[1/2] 启动后端服务器 (MySQL + Express)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'c:\Users\lenovo\Documents\aaa大学文件\认识实习\to-do-list'; node server.js" -WindowStyle Normal

# 等待1秒确保后端先启动
Start-Sleep -Seconds 1

# 启动前端开发服务器 (端口 5173)
Write-Host "[2/2] 启动前端开发服务器 (Vite)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'c:\Users\lenovo\Documents\aaa大学文件\认识实习\to-do-list'; npm run dev" -WindowStyle Normal

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  ✅ 启动完成！" -ForegroundColor Green
Write-Host "  后端服务器: http://localhost:3000" -ForegroundColor Green
Write-Host "  前端应用:   http://localhost:5173/" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "提示: 关闭此窗口不会停止服务器，要停止服务器请关闭对应的终端窗口" -ForegroundColor Gray