// TRPG Character Manager 修复验证脚本
// 检查所有问题是否已修复

const fs = require('fs');
const path = require('path');

console.log('🔍 TRPG Character Manager 修复验证');
console.log('=' .repeat(50));

let allChecksPassed = true;

// 检查1: manifest.json 是否指向修复版本
function checkManifest() {
    console.log('\n📋 检查1: manifest.json 配置');
    try {
        const manifest = JSON.parse(fs.readFileSync('manifest.json', 'utf8'));
        
        if (manifest.action.popover === '/index_fixed.html') {
            console.log('✅ manifest.json 指向修复版本');
            return true;
        } else {
            console.log('❌ manifest.json 未指向修复版本');
            console.log('   当前值:', manifest.action.popover);
            console.log('   期望值: /index_fixed.html');
            return false;
        }
    } catch (error) {
        console.log('❌ 无法读取 manifest.json:', error.message);
        return false;
    }
}

// 检查2: index_fixed.html 是否存在
function checkFixedVersion() {
    console.log('\n📋 检查2: 修复版本文件');
    if (fs.existsSync('index_fixed.html')) {
        console.log('✅ index_fixed.html 存在');
        return true;
    } else {
        console.log('❌ index_fixed.html 不存在');
        return false;
    }
}

// 检查3: 修复版本内容
function checkFixedContent() {
    console.log('\n📋 检查3: 修复版本内容');
    try {
        const content = fs.readFileSync('index_fixed.html', 'utf8');
        
        const checks = [
            {
                name: '包含全局函数定义',
                pattern: /window\.openInitiativeTracker\s*=\s*openInitiativeTracker/,
                required: true
            },
            {
                name: '包含环境检测',
                pattern: /typeof\s+OBR\s*!==\s*['"]undefined['"]/,
                required: true
            },
            {
                name: '包含SDK加载检查',
                pattern: /OBR\.isAvailable/,
                required: true
            },
            {
                name: '包含错误处理',
                pattern: /try\s*\{\s*await\s+initializeExtension/,
                required: true
            }
        ];
        
        let allPassed = true;
        checks.forEach(check => {
            if (check.pattern.test(content)) {
                console.log(`✅ ${check.name}`);
            } else {
                console.log(`❌ ${check.name}`);
                allPassed = false;
            }
        });
        
        return allPassed;
    } catch (error) {
        console.log('❌ 无法读取 index_fixed.html:', error.message);
        return false;
    }
}

// 检查4: 核心功能文件
function checkCoreFiles() {
    console.log('\n📋 检查4: 核心功能文件');
    const requiredFiles = [
        'character.html',
        'initiative.html',
        'main.js',
        'character.js',
        'initiative.js',
        'icon.svg',
        'tool-icon.svg',
        'context-icon.svg'
    ];
    
    let allExist = true;
    requiredFiles.forEach(file => {
        if (fs.existsSync(file)) {
            console.log(`✅ ${file} 存在`);
        } else {
            console.log(`❌ ${file} 不存在`);
            allExist = false;
        }
    });
    
    return allExist;
}

// 检查5: 文档完整性
function checkDocumentation() {
    console.log('\n📋 检查5: 文档文件');
    const docFiles = [
        'README.md',
        'QUICKSTART.md',
        'TROUBLESHOOTING.md',
        'DEPLOYMENT_CHECKLIST.md',
        'server-examples.md'
    ];
    
    let allExist = true;
    docFiles.forEach(file => {
        if (fs.existsSync(file)) {
            console.log(`✅ ${file} 存在`);
        } else {
            console.log(`❌ ${file} 不存在`);
            allExist = false;
        }
    });
    
    return allExist;
}

// 检查6: HTML文件语法
function checkHTMLSyntax() {
    console.log('\n📋 检查6: HTML文件语法');
    const htmlFiles = ['index_fixed.html', 'character.html', 'initiative.html'];
    
    let allValid = true;
    htmlFiles.forEach(file => {
        try {
            const content = fs.readFileSync(file, 'utf8');
            
            // 基本HTML结构检查
            if (content.includes('<!DOCTYPE html>') && 
                content.includes('<html') && 
                content.includes('</html>') &&
                content.includes('<head>') &&
                content.includes('<body>')) {
                console.log(`✅ ${file} 语法正确`);
            } else {
                console.log(`❌ ${file} 语法可能有问题`);
                allValid = false;
            }
        } catch (error) {
            console.log(`❌ 无法读取 ${file}:`, error.message);
            allValid = false;
        }
    });
    
    return allValid;
}

// 运行所有检查
const checks = [
    { name: 'manifest.json 配置', func: checkManifest },
    { name: '修复版本文件', func: checkFixedVersion },
    { name: '修复版本内容', func: checkFixedContent },
    { name: '核心功能文件', func: checkCoreFiles },
    { name: '文档完整性', func: checkDocumentation },
    { name: 'HTML文件语法', func: checkHTMLSyntax }
];

checks.forEach(check => {
    const result = check.func();
    if (!result) {
        allChecksPassed = false;
    }
});

console.log('\n' + '=' .repeat(50));

if (allChecksPassed) {
    console.log('🎉 所有检查通过！修复版本已准备就绪。');
    console.log('\n下一步操作:');
    console.log('1. 重新部署扩展');
    console.log('2. 在Owlbear Rodeo中测试');
    console.log('3. 验证所有功能正常工作');
} else {
    console.log('❌ 部分检查未通过，请查看上面的错误信息。');
    console.log('\n建议操作:');
    console.log('1. 检查缺失的文件');
    console.log('2. 验证文件内容');
    console.log('3. 重新运行部署脚本');
}

console.log('\n' + '=' .repeat(50));
console.log('修复验证完成');