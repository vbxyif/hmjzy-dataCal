# 🔧 TRPG Character Manager - 故障排除指南

## 问题描述

您遇到的错误信息：
```
Failed to resolve module specifier "@owlbear-rodeo/sdk"
openInitiativeTracker is not defined
showInstructions is not defined
```

## 问题原因

1. **SDK加载问题**: 浏览器无法正确加载Owlbear Rodeo的SDK模块
2. **函数作用域问题**: JavaScript函数没有正确暴露在全局作用域
3. **环境检测问题**: 扩展无法正确检测Owlbear Rodeo环境

## 解决方案

### 方法1：使用修复版本（推荐）

我们已经创建了修复版本 `index_fixed.html`，请按以下步骤操作：

1. **更新manifest.json**
   ```json
   {
     "name": "TRPG Character Manager",
     "version": "1.0.1",
     "manifest_version": 1,
     "action": {
       "title": "TRPG Character Manager",
       "icon": "/icon.svg",
       "popover": "/index_fixed.html",
       "height": 600,
       "width": 800
     }
   }
   ```

2. **确保文件结构**
   ```
   trpg-character-manager/
   ├── manifest.json (已更新)
   ├── index_fixed.html (新的主页面)
   ├── character.html
   ├── initiative.html
   └── ... 其他文件
   ```

3. **重新部署扩展**
   ```bash
   ./deploy.sh
   ```

### 方法2：手动修复

如果您想手动修复，请按以下步骤：

1. **修改index.html的script部分**

   在 `<script>` 标签末尾添加：
   ```javascript
   // 确保所有函数在全局作用域中可用
   window.openInitiativeTracker = openInitiativeTracker;
   window.showInstructions = showInstructions;
   window.openCharacterManager = openCharacterManager;
   window.openMainView = openMainView;
   ```

2. **修改环境检测代码**

   将环境检测改为：
   ```javascript
   if (typeof OBR !== 'undefined' && OBR.isAvailable) {
       // Owlbear环境
   } else {
       // 非Owlbear环境
   }
   ```

3. **使用CDN加载SDK**

   确保使用正确的CDN链接：
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@owlbear-rodeo/sdk@latest/dist/owlbear.min.js"></script>
   ```

## 验证修复

### 步骤1：检查控制台错误
1. 打开浏览器开发者工具 (F12)
2. 切换到Console标签
3. 重新加载扩展
4. 确认没有错误信息

### 步骤2：测试功能
1. 点击工具栏按钮
2. 右键点击棋子
3. 确认所有功能正常工作

### 步骤3：检查网络请求
1. 打开Network标签
2. 确认所有资源正确加载
3. 检查manifest.json是否可访问

## 常见问题

### Q1: 为什么扩展无法加载？
**A:** 确保：
- 使用HTTPS协议
- manifest.json格式正确
- 所有文件可访问
- 使用修复后的版本

### Q2: 棋子交互不工作？
**A:** 检查：
- 是否正确选择了棋子
- 扩展权限设置
- 重新加载扩展
- 查看控制台错误

### Q3: 数据无法保存？
**A:** 验证：
- 浏览器本地存储权限
- Owlbear Rodeo房间权限
- 控制台错误信息

### Q4: 界面显示异常？
**A:** 检查：
- CSS文件加载
- Tailwind CDN
- 资源路径
- 清除缓存

## 调试技巧

### 启用调试模式
在浏览器控制台中运行：
```javascript
localStorage.setItem('trpg-debug', 'true');
```

### 查看存储数据
```javascript
console.log('角色数据:', JSON.parse(localStorage.getItem('trpg-characters') || '[]'));
console.log('先攻数据:', JSON.parse(localStorage.getItem('trpg-initiative') || '[]'));
```

### 测试SDK连接
```javascript
if (typeof OBR !== 'undefined') {
    console.log('SDK已加载');
    OBR.onReady(() => {
        console.log('SDK准备就绪');
    });
} else {
    console.error('SDK未加载');
}
```

## 最佳实践

### 部署前
1. 使用修复版本
2. 检查文件完整性
3. 验证HTTPS配置
4. 测试本地环境

### 部署中
1. 遵循部署清单
2. 记录配置信息
3. 备份重要数据
4. 逐步验证功能

### 部署后
1. 全面功能测试
2. 性能监控
3. 用户反馈收集
4. 定期维护更新

## 获取帮助

### 在线资源
- 📖 完整文档: [README.md](README.md)
- 🚀 快速开始: [QUICKSTART.md](QUICKSTART.md)
- 🔧 部署指南: [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md)

### 技术支持
如仍有问题，请提供：
1. 浏览器类型和版本
2. Owlbear Rodeo版本
3. 完整的错误信息
4. 控制台日志
5. 网络请求截图

## 版本更新

### v1.0.1 (当前版本)
- ✅ 修复SDK加载问题
- ✅ 修复函数作用域问题
- ✅ 改进环境检测
- ✅ 增强错误处理

### v1.0.0 (初始版本)
- ✅ 基础功能实现
- ✅ 角色管理系统
- ✅ 先攻追踪功能
- ✅ 状态效果管理

---

**修复日期**: 2025-12-18  
**版本**: 1.0.1  
**状态**: 已修复 ✅

使用修复版本后，所有功能应该正常工作。如有其他问题，请查看故障排除指南或联系技术支持。