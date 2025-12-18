#!/usr/bin/env node

/**
 * TRPG Character Manager - 项目验证脚本
 * 验证项目是否完整且符合Owlbear Rodeo规范
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 TRPG Character Manager 项目验证');
console.log('=' .repeat(50));

// 颜色输出
const colors = {
    green: '\x1b[32m',
    red: '\x1b[31m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    reset: '\x1b[0m'
};

function log(message, color = 'blue') {
    console.log(`${colors[color]}[验证]${colors.reset} ${message}`);
}

function success(message) {
    log(`✅ ${message}`, 'green');
}

function error(message) {
    log(`❌ ${message}`, 'red');
}

function warning(message) {
    log(`⚠️  ${message}`, 'yellow');
}

// 必需文件列表
const requiredFiles = [
    'manifest.json',
    'index.html',
    'initiative.html',
    'character.html',
    'icon.svg',
    'tool-icon.svg',
    'context-icon.svg'
];

// 测试计数
let totalTests = 0;
let passedTests = 0;

// 1. 检查文件结构
function checkFileStructure() {
    log('检查文件结构...');
    totalTests++;
    
    let allExist = true;
    
    for (const file of requiredFiles) {
        const filePath = path.join(__dirname, file);
        if (fs.existsSync(filePath)) {
            const stats = fs.statSync(filePath);
            if (stats.isFile()) {
                success(`${file} 存在 (${stats.size} bytes)`);
                passedTests++;
            } else {
                error(`${file} 不是文件`);
                allExist = false;
            }
        } else {
            error(`${file} 不存在`);
            allExist = false;
        }
    }
    
    if (allExist) {
        success('所有必需文件都存在');
    } else {
        error('缺少必需文件');
    }
    
    return allExist;
}

// 2. 验证manifest.json
function validateManifest() {
    log('验证manifest.json...');
    totalTests++;
    
    try {
        const manifestPath = path.join(__dirname, 'manifest.json');
        const content = fs.readFileSync(manifestPath, 'utf8');
        const manifest = JSON.parse(content);
        
        // 检查必需字段
        const requiredFields = ['name', 'version', 'manifest_version', 'action'];
        let allFieldsPresent = true;
        
        for (const field of requiredFields) {
            if (manifest[field]) {
                success(`manifest.json 包含必需字段: ${field}`);
                passedTests++;
            } else {
                error(`manifest.json 缺少必需字段: ${field}`);
                allFieldsPresent = false;
            }
        }
        
        // 检查manifest_version
        if (manifest.manifest_version === 1) {
            success('manifest_version 正确设置为 1');
            passedTests++;
        } else {
            error(`manifest_version 应该是 1，但为 ${manifest.manifest_version}`);
            allFieldsPresent = false;
        }
        
        // 检查action字段
        if (manifest.action && manifest.action.title && manifest.action.icon && manifest.action.popover) {
            success('action 字段配置正确');
            passedTests++;
        } else {
            error('action 字段配置不正确');
            allFieldsPresent = false;
        }
        
        // 检查是否有不被支持的字段
        const unsupportedFields = ['tool', 'contextMenu', 'background'];
        let hasUnsupported = false;
        for (const field of unsupportedFields) {
            if (manifest[field]) {
                warning(`manifest.json 包含不被支持的字段: ${field}`);
                hasUnsupported = true;
            }
        }
        
        if (!hasUnsupported) {
            success('manifest.json 不包含不被支持的字段');
        }
        
        return allFieldsPresent && !hasUnsupported;
    } catch (error) {
        error(`manifest.json 格式错误: ${error.message}`);
        return false;
    }
}

// 3. 检查HTML文件
function checkHTMLFiles() {
    log('检查HTML文件...');
    totalTests++;
    
    const htmlFiles = ['index.html', 'initiative.html', 'character.html'];
    let allValid = true;
    
    for (const file of htmlFiles) {
        const filePath = path.join(__dirname, file);
        if (fs.existsSync(filePath)) {
            const content = fs.readFileSync(filePath, 'utf8');
            
            // 检查基本HTML结构
            if (content.includes('<!DOCTYPE html>') && content.includes('</html>')) {
                success(`${file} 格式正确`);
                passedTests++;
            } else {
                error(`${file} 格式不正确`);
                allValid = false;
            }
            
            // 检查OBR SDK引用
            if (content.includes('@owlbear-rodeo/sdk')) {
                success(`${file} 包含OBR SDK引用`);
                passedTests++;
            } else {
                error(`${file} 缺少OBR SDK引用`);
                allValid = false;
            }
            
            // 检查OBR API调用
            const obrCalls = [
                'OBR.tool.create',
                'OBR.contextMenu.create',
                'OBR.popover.open',
                'OBR.onReady',
                'OBR.isAvailable'
            ];
            
            for (const call of obrCalls) {
                if (content.includes(call)) {
                    success(`${file} 包含 ${call}`);
                    passedTests++;
                }
            }
        } else {
            error(`${file} 不存在`);
            allValid = false;
        }
    }
    
    return allValid;
}

// 4. 检查图标文件
function checkIcons() {
    log('检查图标文件...');
    totalTests++;
    
    const iconFiles = ['icon.svg', 'tool-icon.svg', 'context-icon.svg'];
    let allValid = true;
    
    for (const file of iconFiles) {
        const filePath = path.join(__dirname, file);
        if (fs.existsSync(filePath)) {
            const stats = fs.statSync(filePath);
            const content = fs.readFileSync(filePath, 'utf8');
            
            if (content.includes('<svg') && content.includes('</svg>')) {
                success(`${file} 是有效的SVG文件 (${stats.size} bytes)`);
                passedTests++;
            } else {
                error(`${file} 不是有效的SVG文件`);
                allValid = false;
            }
        } else {
            error(`${file} 不存在`);
            allValid = false;
        }
    }
    
    return allValid;
}

// 5. 检查功能完整性
function checkFunctionality() {
    log('检查功能完整性...');
    totalTests++;
    
    const indexContent = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
    
    const requiredFunctions = [
        'initializeExtension',
        'createToolBar',
        'createContextMenu',
        'checkSceneReady',
        'waitForScene'
    ];
    
    let allFunctionsPresent = true;
    
    for (const func of requiredFunctions) {
        if (indexContent.includes(`function ${func}`) || indexContent.includes(`async ${func}`)) {
            success(`index.html 包含 ${func}`);
            passedTests++;
        } else {
            error(`index.html 缺少 ${func}`);
            allFunctionsPresent = false;
        }
    }
    
    return allFunctionsPresent;
}

// 6. 检查错误处理
function checkErrorHandling() {
    log('检查错误处理...');
    totalTests++;
    
    const indexContent = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
    
    const hasTryCatch = indexContent.includes('try {') && indexContent.includes('catch');
    const hasErrorLogging = indexContent.includes('console.error') || indexContent.includes('logDebug');
    const hasDebugPanel = indexContent.includes('debug-panel');
    
    if (hasTryCatch) {
        success('包含 try-catch 错误处理');
        passedTests++;
    } else {
        error('缺少 try-catch 错误处理');
    }
    
    if (hasErrorLogging) {
        success('包含错误日志记录');
        passedTests++;
    } else {
        error('缺少错误日志记录');
    }
    
    if (hasDebugPanel) {
        success('包含调试面板');
        passedTests++;
    } else {
        error('缺少调试面板');
    }
    
    return hasTryCatch && hasErrorLogging && hasDebugPanel;
}

// 7. 检查数据模型
function checkDataModel() {
    log('检查数据模型...');
    totalTests++;
    
    // 检查HTML文件中是否包含完整的数据结构
    const htmlContent = fs.readFileSync(path.join(__dirname, 'character.html'), 'utf8');
    
    const requiredFields = [
        'name', 'hp', 'maxHP', 'tempHP', 'mp', 'maxMP', 'armor',
        'fire-resistance', 'ice-resistance', 'lightning-resistance',
        'poison-resistance', 'bleed-resistance',
        'poison', 'chronic-poison', 'flammable', 'burning', 'wet',
        'frozen', 'paralyzed', 'bleeding', 'wounded'
    ];
    
    let allFieldsPresent = true;
    
    for (const field of requiredFields) {
        if (htmlContent.includes(`name="${field}"`)) {
            passedTests++;
        } else {
            error(`缺少字段: ${field}`);
            allFieldsPresent = false;
        }
    }
    
    if (allFieldsPresent) {
        success('数据模型完整');
    }
    
    return allFieldsPresent;
}

// 8. 检查部署配置
function checkDeploymentConfig() {
    log('检查部署配置...');
    totalTests++;
    
    // 检查是否有部署相关文件
    const hasNetlifyToml = fs.existsSync(path.join(__dirname, 'netlify.toml'));
    const hasDeploymentGuide = fs.existsSync(path.join(__dirname, 'DEPLOYMENT_GUIDE.md'));
    
    if (hasNetlifyToml) {
        success('包含 Netlify 配置文件');
        passedTests++;
    }
    
    if (hasDeploymentGuide) {
        success('包含部署指南');
        passedTests++;
    }
    
    return hasNetlifyToml || hasDeploymentGuide;
}

// 主验证函数
function validateProject() {
    console.log('开始项目验证...');
    
    // 执行所有验证
    const results = [
        checkFileStructure(),
        validateManifest(),
        checkHTMLFiles(),
        checkIcons(),
        checkFunctionality(),
        checkErrorHandling(),
        checkDataModel(),
        checkDeploymentConfig()
    ];
    
    // 计算通过率
    const passed = results.filter(r => r).length;
    const total = results.length;
    
    console.log('\n' + '=' .repeat(50));
    console.log('📊 验证结果总结');
    console.log(`通过测试: ${passed}/${total}`);
    console.log(`验证状态: ${passed === total ? '✅ 全部通过' : '❌ 部分失败'}`);
    
    if (passed === total) {
        console.log('\n🎉 项目验证通过！');
        console.log('✅ 所有文件存在且格式正确');
        console.log('✅ manifest.json 符合规范');
        console.log('✅ 所有必需功能已实现');
        console.log('✅ 错误处理完善');
        console.log('✅ 数据模型完整');
        console.log('✅ 部署配置就绪');
        console.log('\n🚀 现在可以部署到生产环境了！');
    } else {
        console.log('\n⚠️  部分验证未通过');
        console.log('请检查上述问题并修复后再部署');
    }
    
    console.log('=' .repeat(50));
    
    return passed === total;
}

// 运行验证
if (require.main === module) {
    const success = validateProject();
    process.exit(success ? 0 : 1);
}

module.exports = { validateProject };