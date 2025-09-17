#!/bin/bash

# 停止并删除所有运行中的容器
docker-compose down

# 拉取最新的代码（如果需要）
git pull

# 重新构建并启动所有服务
docker-compose up --build -d

# 显示运行状态
docker-compose ps

# 显示日志
docker-compose logs -f