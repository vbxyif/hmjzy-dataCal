# TRPG Character Manager 部署清单

## 📦 部署包内容

### 核心文件（必需）
- [x] `manifest.json` - 扩展配置文件
- [x] `index.html` - 主页面和工具栏
- [x] `character.html` - 角色管理页面
- [x] `initiative.html` - 先攻管理页面
- [x] `main.js` - 主要JavaScript逻辑
- [x] `character.js` - 角色管理逻辑
- [x] `initiative.js` - 先攻系统逻辑
- [x] `icon.svg` - 扩展主图标
- [x] `tool-icon.svg` - 工具栏图标
- [x] `context-icon.svg` - 上下文菜单图标

### 文档文件
- [x] `README.md` - 完整文档
- [x] `QUICKSTART.md` - 快速开始指南
- [x] `server-examples.md` - 服务器配置示例
- [x] `demo.html` - 功能演示页面
- [x] `deploy.sh` - 部署脚本

## ✅ 部署前检查

### 1. 文件完整性
- [ ] 所有核心文件都已准备就绪
- [ ] 文件结构正确
- [ ] 没有缺失的依赖

### 2. 配置验证
- [ ] `manifest.json` 格式正确
- [ ] 所有HTML文件语法正确
- [ ] JavaScript代码无错误
- [ ] 图标文件可访问

### 3. HTTPS 配置
- [ ] 已获取SSL证书
- [ ] Web服务器配置正确
- [ ] 强制HTTPS重定向
- [ ] 证书自动续期配置

## 🚀 部署步骤

### 步骤1: 运行部署脚本
```bash
chmod +x deploy.sh
./deploy.sh
```

### 步骤2: 上传到服务器
```bash
# 使用 SCP
scp -r trpg-character-manager user@server:/var/www/html/

# 使用 FTP/SFTP
# 上传 trpg-character-manager 目录到 Web 根目录
```

### 步骤3: 配置Web服务器
参考 `server-examples.md` 中的配置示例：
- Nginx 配置
- Apache 配置
- Node.js Express 配置
- Docker 部署

### 步骤4: 测试访问
```
https://your-domain.com/trpg-character-manager/manifest.json
https://your-domain.com/trpg-character-manager/
```

### 步骤5: 在Owlbear Rodeo中安装
1. 打开 Owlbear Rodeo
2. 进入扩展管理
3. 点击"安装扩展"
4. 输入URL: `https://your-domain.com/trpg-character-manager/`
5. 确认安装

## 🔧 故障排除清单

### 问题1: 扩展无法加载
- [ ] 检查HTTPS配置
- [ ] 验证manifest.json可访问
- [ ] 查看浏览器控制台错误
- [ ] 检查文件权限

### 问题2: 功能无法正常使用
- [ ] 检查JavaScript错误
- [ ] 验证SDK加载
- [ ] 查看网络请求
- [ ] 测试本地存储

### 问题3: 样式显示异常
- [ ] 检查CSS文件加载
- [ ] 验证Tailwind CDN
- [ ] 查看资源路径
- [ ] 清除浏览器缓存

## 📋 测试清单

### 功能测试
- [ ] 工具栏按钮显示
- [ ] 右键菜单功能
- [ ] 角色创建和保存
- [ ] 先攻列表管理
- [ ] 状态效果添加
- [ ] 数据持久化

### 兼容性测试
- [ ] Chrome 浏览器
- [ ] Firefox 浏览器
- [ ] Safari 浏览器
- [ ] 移动端设备
- [ ] 不同屏幕尺寸

### 性能测试
- [ ] 加载速度
- [ ] 响应时间
- [ ] 内存使用
- [ ] 大量数据处理

## 📊 监控和维护

### 日常监控
- [ ] 服务器运行状态
- [ ] SSL证书有效期
- [ ] 访问日志检查
- [ ] 错误日志监控

### 定期维护
- [ ] 备份数据
- [ ] 更新证书
- [ ] 性能优化
- [ ] 安全检查

## 🎯 成功部署标准

### 技术验证
- [ ] 扩展成功加载
- [ ] 所有功能正常工作
- [ ] 数据正确保存
- [ ] 界面显示正常

### 用户体验
- [ ] 操作流畅
- [ ] 响应迅速
- [ ] 界面友好
- [ ] 功能完整

## 📞 支持联系方式

### 在线支持
- 📖 文档: 查看README.md
- 🐛 问题: 提交GitHub Issue
- 💬 讨论: 加入社区Discord

### 紧急问题
- 检查故障排除指南
- 查看常见问题解答
- 联系技术支持团队

## 🎉 部署完成庆祝

当您完成所有检查项目后，恭喜您成功部署了TRPG Character Manager！

这个扩展将为您的TRPG游戏带来：
- ✅ 更高效的战斗管理
- ✅ 更准确的数据追踪
- ✅ 更流畅的游戏体验
- ✅ 更专业的游戏主持

祝您和您的玩家游戏愉快！🎲✨

---

**部署日期**: 2025-12-18  
**版本**: 1.0.0  
**状态**: 准备部署 ✅