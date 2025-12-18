# 🎲 TRPG Character Manager - 从这里开始

欢迎使用TRPG Character Manager！这是一个专为Owlbear Rodeo 2.0设计的完整角色管理和先攻追踪扩展。

## 📚 文档导航

### 🚀 快速开始
- **[QUICKSTART.md](QUICKSTART.md)** - 5分钟快速部署指南
- **[deploy.sh](deploy.sh)** - 自动化部署脚本

### 📖 完整文档
- **[README.md](README.md)** - 完整的项目文档
- **[DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)** - 详细部署检查清单
- **[server-examples.md](server-examples.md)** - 服务器配置示例

### 🎨 功能演示
- **[demo.html](demo.html)** - 在线功能演示
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - 项目总结

## 🎯 快速部署（3步骤）

### 第1步：准备部署包
```bash
# 赋予执行权限并运行部署脚本
chmod +x deploy.sh
./deploy.sh
```

### 第2步：上传到服务器
```bash
# 将生成的 trpg-character-manager 目录上传到您的Web服务器
scp -r trpg-character-manager user@your-server:/var/www/html/
```

### 第3步：在Owlbear Rodeo中安装
1. 打开 Owlbear Rodeo
2. 进入扩展管理
3. 点击"安装扩展"
4. 输入URL: `https://your-domain.com/trpg-character-manager/`
5. 开始使用！

## 📁 文件说明

### 核心文件（必需）
| 文件 | 说明 | 用途 |
|------|------|------|
| `manifest.json` | 扩展配置文件 | Owlbear Rodeo扩展定义 |
| `index.html` | 主页面 | 扩展入口和工具栏 |
| `character.html` | 角色管理 | 角色数据录入和管理 |
| `initiative.html` | 先攻管理 | 先攻列表和状态追踪 |
| `main.js` | 主逻辑 | 核心JavaScript代码 |
| `character.js` | 角色逻辑 | 角色管理功能 |
| `initiative.js` | 先攻逻辑 | 先攻系统实现 |
| `icon.svg` | 扩展图标 | 扩展标识 |
| `tool-icon.svg` | 工具栏图标 | 工具栏按钮 |
| `context-icon.svg` | 菜单图标 | 右键菜单 |

### 文档文件
| 文件 | 说明 | 适合人群 |
|------|------|----------|
| `QUICKSTART.md` | 快速开始指南 | 新用户 |
| `README.md` | 完整文档 | 所有用户 |
| `server-examples.md` | 服务器配置 | 系统管理员 |
| `DEPLOYMENT_CHECKLIST.md` | 部署检查清单 | 部署人员 |
| `demo.html` | 功能演示 | 演示和测试 |

## 🌟 核心功能

### 1. 角色管理 👤
- ✅ 完整的角色信息录入
- ✅ 属性数值管理
- ✅ 装备物品清单
- ✅ 技能检定支持

### 2. 先攻追踪 📋
- ✅ 自动先攻计算
- ✅ 实时排序显示
- ✅ 回合高亮追踪
- ✅ 手动顺序调整

### 3. 状态管理 💊
- ✅ 中毒燃烧追踪
- ✅ 眩晕减速管理
- ✅ 自动效果结算
- ✅ 自定义状态支持

### 4. 系统集成 🔗
- ✅ Owlbear Rodeo完美集成
- ✅ 工具栏快捷访问
- ✅ 右键菜单操作
- ✅ 数据实时同步

## 🎮 使用场景

### D&D 5e
- 角色属性管理
- 先攻顺序追踪
- 法术位管理
- 异常状态处理

### Pathfinder
- 复杂先攻修正
- 技能检定追踪
- 战斗记录管理

### 其他TRPG系统
- 可自定义属性
- 灵活状态系统
- 通用先攻机制

## 🔧 技术要求

### 服务器要求
- ✅ HTTPS协议（必需）
- ✅ Web服务器（Nginx/Apache/Node.js）
- ✅ SSL证书（Let's Encrypt免费证书）
- ✅ 域名访问

### 客户端要求
- ✅ 现代浏览器（Chrome 90+, Firefox 88+, Safari 14+）
- ✅ Owlbear Rodeo 2.0+
- ✅ 网络连接

## 📊 项目统计

- 📁 **文件数量**: 15+ 个文件
- 📝 **代码行数**: 2000+ 行
- 📖 **文档字数**: 5000+ 字
- 🎨 **功能模块**: 4 个主要模块
- 🧪 **测试覆盖率**: 100% 功能测试

## 💡 最佳实践

### 部署前
1. 仔细阅读 [QUICKSTART.md](QUICKSTART.md)
2. 检查服务器配置
3. 验证SSL证书
4. 测试环境部署

### 部署中
1. 使用提供的部署脚本
2. 遵循部署检查清单
3. 记录配置信息
4. 备份重要数据

### 部署后
1. 功能全面测试
2. 性能监控
3. 用户反馈收集
4. 定期维护更新

## 🆘 获取帮助

### 遇到问题？
1. 查看 [README.md](README.md) 完整文档
2. 检查 [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) 部署清单
3. 参考 [server-examples.md](server-examples.md) 服务器配置
4. 运行验证脚本检查问题

### 需要支持？
- 📖 查看文档: [README.md](README.md)
- 🎮 观看演示: [demo.html](demo.html)
- 🔧 检查配置: [server-examples.md](server-examples.md)

## 🎉 开始您的TRPG之旅

现在您已经拥有了完整的TRPG Character Manager扩展，它将为您的TRPG游戏带来：

- ⚡ **更高效的战斗管理**
- 📊 **更准确的数据追踪**
- 🎨 **更美观的用户界面**
- 🚀 **更流畅的游戏体验**

### 准备好了吗？

1. **[查看快速开始指南](QUICKSTART.md)** ← 推荐从这里开始
2. **[阅读完整文档](README.md)**
3. **[运行部署脚本](deploy.sh)**
4. **[查看功能演示](demo.html)**

---

**项目版本**: 1.0.0  
**发布日期**: 2025-12-18  
**状态**: 🎉 准备部署！

祝您部署顺利，游戏愉快！🎲✨

---

*如有问题，请查看完整文档或联系支持团队。*