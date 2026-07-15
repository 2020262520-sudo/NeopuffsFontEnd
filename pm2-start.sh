#!/bin/bash

cd /www/wwwroot/neopuffFontend || exit

echo "🚀 开始构建..."

rm -rf .next

yarn build
if [ $? -ne 0 ]; then
  echo "❌ build 失败，停止启动"
  exit 1
fi

echo "✅ build 成功，启动服务..."

yarn start