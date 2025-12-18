# TRPG Character Manager - 项目重新设计方案

## 🔍 需求分析（重新审视）

### 核心功能要求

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
   - 显示临时HP、HP、护甲、抗性、异常状态
   - 自动隐藏没有的抗性和异常状态
   - 高亮显示当前回合角色
   - 切换行动角色
   - 角色滞后功能

3. **自动结算逻辑**
   - 回合结束时自动结算异常状态效果
   - 中毒伤害、燃烧伤害等计算
   - 临时HP优先扣除
   - 抗性计算

## 🏗️ 架构设计

### 技术架构
- **前端**: HTML5 + CSS3 + JavaScript (ES6+)
- **SDK**: @owlbear-rodeo/sdk
- **存储**: Owlbear Rodeo房间元数据
- **部署**: 静态文件托管 (Netlify/GitHub Pages)

### 页面结构
1. **index.html** - 主页面，扩展入口
2. **initiative.html** - 先攻列表管理
3. **character.html** - 角色数据录入

### 数据模型
```javascript
// 角色数据结构
{
  id: "character_id",
  name: "角色名称",
  hp: 25,
  maxHP: 30,
  tempHP: 5,
  mp: 10,
  maxMP: 15,
  armor: 18,
  resistances: {
    fire: 5,
    ice: 3,
    lightning: 0,
    poison: 2,
    bleed: 1
  },
  statusEffects: {
    poison: 3,
    chronicPoison: 0,
    chronicPoisonDuration: 0,
    flammable: 2,
    burning: 1,
    wet: 0,
    frozen: 0,
    paralyzed: 1,
    bleeding: 0,
    wounded: 0
  },
  initiative: 15,
  isDelayed: false
}
```

## 📋 实现计划

### 阶段1: 基础框架
- [x] 创建符合规范的manifest.json
- [x] 设计项目结构
- [x] 创建基础HTML模板

### 阶段2: 核心功能
- [ ] 实现角色数据管理
- [ ] 实现先攻列表功能
- [ ] 实现异常状态系统
- [ ] 实现自动结算逻辑

### 阶段3: 用户界面
- [ ] 创建响应式UI
- [ ] 添加视觉效果
- [ ] 优化用户体验

### 阶段4: 测试部署
- [ ] 本地测试
- [ ] 生产部署
- [ ] 功能验证

## 🎯 关键实现细节

### 1. Manifest.json (规范版本)
```json
{
  "name": "TRPG Character Manager",
  "version": "1.0.0",
  "manifest_version": 1,
  "action": {
    "title": "TRPG Character Manager",
    "icon": "/icon.svg",
    "popover": "/",
    "height": 600,
    "width": 800
  }
}
```

### 2. 工具栏创建
```javascript
await OBR.tool.create({
  id: "trpg-initiative-tool",
  icons: [{ icon: "/tool-icon.svg", label: "Initiative Tracker" }],
  onClick: async () => {
    await OBR.popover.open({
      id: "trpg-initiative-popover",
      url: "/initiative.html",
      width: 900,
      height: 700
    });
  }
});
```

### 3. 上下文菜单创建
```javascript
await OBR.contextMenu.create({
  id: "trpg-add-to-initiative",
  icons: [{ icon: "/context-icon.svg", label: "Add to Initiative" }],
  onClick: async (context) => {
    if (context.items && context.items.length > 0) {
      const item = context.items[0];
      await OBR.popover.open({
        id: "character-data-popover",
        url: `/character.html?id=${item.id}`,
        width: 400,
        height: 500,
        anchorElementId: item.id
      });
    }
  }
});
```

### 4. 异常状态自动结算
```javascript
// 中毒状态
if (character.statusEffects.poison > 0) {
  const damage = character.statusEffects.poison;
  // 扣除临时HP
  if (character.tempHP > 0) {
    const tempDamage = Math.min(character.tempHP, damage);
    character.tempHP -= tempDamage;
    damage -= tempDamage;
  }
  // 扣除HP
  if (damage > 0) {
    character.hp = Math.max(0, character.hp - damage);
  }
  // 更新中毒值
  if (character.statusEffects.poison >= 4) {
    character.statusEffects.poison = Math.floor(character.statusEffects.poison / 2);
  } else {
    character.statusEffects.poison = 0;
  }
}
```

## 🚀 部署计划

### 部署选项
1. **Netlify** (推荐) - 最简单，自动HTTPS
2. **GitHub Pages** - 免费，简单易用
3. **Vercel** - 现代，性能好

### 部署步骤
1. 准备文件
2. 选择托管服务
3. 配置CORS
4. 测试部署
5. 在Owlbear中添加扩展

## 📊 成功标准

### 功能验证清单
- [ ] 扩展成功加载
- [ ] 工具栏按钮显示
- [ ] 上下文菜单显示
- [ ] 角色数据可录入
- [ ] 先攻列表可管理
- [ ] 异常状态可追踪
- [ ] 自动结算正常工作
- [ ] 数据持久化正确

### 用户体验标准
- [ ] 界面直观易用
- [ ] 响应式设计
- [ ] 操作流畅
- [ ] 错误提示清晰
- [ ] 加载速度快

## 🎊 预期成果

通过这次重新设计，我们将创建一个：
- ✅ 完全符合Owlbear Rodeo规范的扩展
- ✅ 功能完整的TRPG角色管理工具
- ✅ 用户友好的界面设计
- ✅ 稳定可靠的部署版本
- ✅ 完善的文档和测试

现在让我开始创建这个全新的扩展项目！