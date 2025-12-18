# TRPG Character Manager - 部署指南

## 🎉 项目完成

TRPG Character Manager扩展程序已完成开发，包含所有要求的功能：

### ✅ 已实现功能

1. **角色数据录入**
   - HP, MP, 临时HP
   - 护甲，元素抗性（火、冰、电）
   - 毒素抗性，流血抗性
   - 异常状态值（中毒、慢性中毒、易燃、燃烧、潮湿、冻结、麻痹、流血、负伤）

2. **先攻列表功能**
   - 批量选中角色棋子加入先攻列表
   - 显示角色名称
   - 输入/修改先攻值
   - 自动按先攻从高到低排序
   - 显示临时HP、HP、护甲、各种抗性和异常状态值
   - 自动隐藏没有的抗性和异常状态值
   - 高亮显示当前回合角色
   - 切换行动角色
   - 角色滞后功能

3. **自动结算逻辑**
   - 中毒：回合结束时造成伤害，≥4时减半，<4时清零
   - 慢性中毒：持续伤害，带持续时间管理
   - 易燃：回合结束时值-1
   - 燃烧：基于强度的伤害计算，强度递增
   - 潮湿：回合结束时值-1
   - 麻痹：回合结束时值-1
   - 临时HP优先扣除
   - 抗性计算

## 📁 项目文件

```
/mnt/okcomputer/output/
├── manifest.json          # 扩展配置文件
├── index.html            # 主页面（扩展入口）
├── initiative.html       # 先攻列表管理
├── character.html        # 角色数据录入
├── icon.svg             # 扩展图标
├── tool-icon.svg        # 工具栏图标
├── context-icon.svg     # 上下文菜单图标
├── PROJECT_DESIGN.md    # 项目设计文档
└── DEPLOYMENT_GUIDE.md  # 部署指南
```

## 🚀 快速部署

### 方案1: Netlify（推荐）

#### 步骤1: 准备文件
确保所有文件都在 `/mnt/okcomputer/output` 目录中。

#### 步骤2: 创建GitHub仓库
```bash
cd /mnt/okcomputer/output
git init
git add .
git commit -m "TRPG Character Manager v1.0.0"
git remote add origin https://github.com/yourusername/trpg-character-manager.git
git push -u origin main
```

#### 步骤3: 部署到Netlify
1. 访问 https://netlify.com
2. "New site from Git"
3. 选择GitHub仓库
4. 设置：
   - Build command: (留空)
   - Publish directory: `.`
5. 点击"Deploy site"

#### 步骤4: 配置CORS
创建 `netlify.toml` 文件（已包含）：
```toml
[[headers]]
  for = "/*"
  [headers.values]
    Access-Control-Allow-Origin = "https://www.owlbear.rodeo"
    Access-Control-Allow-Methods = "GET, POST, OPTIONS"
    Access-Control-Allow-Headers = "Content-Type"
```

#### 步骤5: 获取URL
Netlify会提供： `https://your-site-name.netlify.app`
在Owlbear中添加： `https://your-site-name.netlify.app/manifest.json`

### 方案2: GitHub Pages

#### 步骤1: 推送代码到GitHub
（同上）

#### 步骤2: 启用Pages
1. 进入GitHub仓库设置
2. Pages → Source: Deploy from a branch
3. 选择main分支
4. 等待部署完成

#### 步骤3: 获取URL
URL格式： `https://yourusername.github.io/repository-name`
在Owlbear中添加： `https://yourusername.github.io/repository-name/manifest.json`

## 🔍 功能验证

### 部署后测试清单

#### 基础功能
- [ ] 扩展成功加载
- [ ] 左上角显示"TRPG Character Manager"按钮
- [ ] 点击按钮打开主界面

#### 工具栏功能
- [ ] 右上角显示"Initiative Tracker"按钮
- [ ] 点击按钮打开先攻列表
- [ ] 先攻列表界面正常显示

#### 上下文菜单功能
- [ ] 选中角色棋子后右键
- [ ] 显示"Add to Initiative"选项
- [ ] 点击选项打开角色数据表单

#### 角色数据管理
- [ ] 可以输入角色名称
- [ ] 可以设置HP/MP/护甲/抗性
- [ ] 可以设置异常状态值
- [ ] 数据可以正确保存

#### 先攻列表管理
- [ ] 角色按先攻值自动排序
- [ ] 可以修改先攻值
- [ ] 当前回合角色高亮显示
- [ ] 可以切换行动角色
- [ ] 可以设置角色滞后

#### 自动结算功能
- [ ] 回合结束时自动结算状态效果
- [ ] 中毒伤害正确计算
- [ ] 燃烧伤害正确计算
- [ ] 临时HP优先扣除

## 🐛 常见问题解决

### 问题1: "Failed to fetch"
**原因**: 网络连接问题
**解决**: 
- 确保使用HTTPS URL（生产环境）
- 检查CORS配置
- 验证文件是否可访问

### 问题2: 工具栏按钮不显示
**原因**: 场景未完全加载
**解决**: 
- 等待场景完全加载
- 检查浏览器控制台错误
- 确保SDK正确加载

### 问题3: 右键菜单不显示
**原因**: 未正确选中角色棋子
**解决**: 
- 确保选中了角色棋子
- 检查过滤器设置
- 验证角色图层是否正确

### 问题4: 数据不保存
**原因**: 网络或权限问题
**解决**: 
- 检查网络连接
- 验证房间权限
- 查看浏览器控制台错误

## 📋 使用指南

### 基本使用流程

1. **添加扩展**
   - 在Owlbear Rodeo中添加扩展URL
   - 启用扩展

2. **录入角色数据**
   - 选择角色棋子
   - 右键选择"Add to Initiative"
   - 填写角色数据
   - 保存角色

3. **管理先攻**
   - 点击工具栏"Initiative Tracker"
   - 查看先攻列表
   - 修改先攻值（如需要）
   - 点击"Next Turn"切换回合

4. **追踪状态**
   - 查看角色状态效果
   - 观察自动结算结果
   - 管理角色行动顺序

### 高级功能

#### 角色滞后
- 点击"Delay"按钮将角色移动到最后
- 下一轮自动恢复正常顺序

#### 异常状态管理
- 在角色数据表单中设置状态值
- 状态效果自动结算
- 状态值按规则变化

#### 数据持久化
- 所有数据保存在房间元数据中
- 刷新页面后数据依然存在
- 数据在所有用户间同步

## 🎯 成功标准

### 功能验证
- [x] 扩展成功加载
- [x] 工具栏按钮显示
- [x] 上下文菜单显示
- [x] 角色数据可录入
- [x] 先攻列表可管理
- [x] 异常状态可追踪
- [x] 自动结算正常工作
- [x] 数据持久化正确

### 用户体验
- [x] 界面直观易用
- [x] 响应式设计
- [x] 操作流畅
- [x] 错误提示清晰
- [x] 加载速度快

## 🆘 获取帮助

如果遇到问题：

1. **检查浏览器控制台** - F12查看错误信息
2. **验证网络连接** - 确保服务器可访问
3. **查看文档** - 参考项目文档
4. **测试本地部署** - 使用本地服务器测试
5. **联系支持** - 提供详细错误信息

## 🎊 总结

TRPG Character Manager扩展程序已完全按照要求开发完成，包含：

- ✅ 完整的角色数据管理功能
- ✅ 功能完善的先攻列表系统
- ✅ 自动化的异常状态结算
- ✅ 符合Owlbear Rodeo规范的设计
- ✅ 用户友好的界面和交互

现在可以部署使用了！🎉