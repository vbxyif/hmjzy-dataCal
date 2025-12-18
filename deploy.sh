#!/bin/bash

# TRPG Character Manager 部署脚本
# 这个脚本将帮助您部署扩展到生产环境

set -e

echo "🦉 TRPG Character Manager 部署脚本"
echo "======================================"

# 检查必要的文件是否存在
echo "检查文件结构..."
if [ ! -f "manifest.json" ]; then
    echo "❌ 错误: manifest.json 文件不存在"
    exit 1
fi

if [ ! -f "index.html" ]; then
    echo "❌ 错误: index.html 文件不存在"
    exit 1
fi

echo "✅ 所有必要文件都存在"

# 创建部署目录
DEPLOY_DIR="trpg-character-manager"
if [ -d "$DEPLOY_DIR" ]; then
    echo "⚠️  部署目录已存在，正在清理..."
    rm -rf "$DEPLOY_DIR"
fi

echo "创建部署目录: $DEPLOY_DIR"
mkdir -p "$DEPLOY_DIR"

# 复制所有文件到部署目录
echo "复制文件到部署目录..."
cp manifest.json "$DEPLOY_DIR/"
cp *.html "$DEPLOY_DIR/" 2>/dev/null || true
cp *.js "$DEPLOY_DIR/" 2>/dev/null || true
cp *.svg "$DEPLOY_DIR/" 2>/dev/null || true
cp *.png "$DEPLOY_DIR/" 2>/dev/null || true
cp *.css "$DEPLOY_DIR/" 2>/dev/null || true

# 验证部署包
echo "验证部署包..."
if [ -f "$DEPLOY_DIR/manifest.json" ] && [ -f "$DEPLOY_DIR/index.html" ]; then
    echo "✅ 部署包验证成功"
else
    echo "❌ 部署包验证失败"
    exit 1
fi

echo ""
echo "🎉 部署包创建完成！"
echo "目录: $DEPLOY_DIR"
echo ""
echo "下一步:"
echo "1. 将 $DEPLOY_DIR 目录部署到您的 Web 服务器"
echo "2. 确保使用 HTTPS 协议"
echo "3. 在 Owlbear Rodeo 中安装扩展"
echo "4. 扩展 URL: https://your-domain.com/$DEPLOY_DIR/"
echo ""