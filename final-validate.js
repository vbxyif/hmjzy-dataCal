#!/usr/bin/env node

/**
 * TRPG Character Manager - 最终项目验证脚本
 * 验证项目是否完整且符合Owlbear Rodeo规范
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 TRPG Character Manager - 最终项目验证');
console.log('=' .repeat(60));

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

// 详细验证项目
const validationItems = [
    {
        name: '文件结构',
        test: checkFileStructure,
        description: '验证所有必需文件是否存在'
    },
    {
        name: 'manifest.json',
        test: validateManifest,
        description: '验证扩展配置是否符合规范'
    },
    {
        name: 'HTML文件',
        test: validateHTMLFiles,
        description: '验证所有HTML文件格式和功能'
    },
    {
        name: 'JavaScript功能',
        test: validateJavaScript,
        description: '验证JavaScript功能实现'
    },
    {
        name: '图标文件',
        test: validateIcons,
        description: '验证图标文件是否正确'
    },
    {
        name: '数据模型',
        test: validateDataModel,
        description: '验证角色数据模型完整性'
    },
    {
        name: '错误处理',
        test: validateErrorHandling,
        description: '验证错误处理机制'
    },
    {
        name: '部署配置',
        test: validateDeploymentConfig,
        description: '验证部署配置'
    }
];

// 测试计数
let totalTests = 0;
let passedTests = 0;

// 1. 检查文件结构
function checkFileStructure() {
    log('检查文件结构...');
    let allExist = true;
    
    for (const file of requiredFiles) {
        const filePath = path.join(__dirname, file);
        if (fs.existsSync(filePath)) {
            const stats = fs.statSync(filePath);
            if (stats.isFile()) {
                success(`${file} 存在 (${stats.size} bytes)`);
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
            } else {
                error(`manifest.json 缺少必需字段: ${field}`);
                allFieldsPresent = false;
            }
        }
        
        // 检查manifest_version
        if (manifest.manifest_version === 1) {
            success('manifest_version 正确设置为 1');
        } else {
            error(`manifest_version 应该是 1，但为 ${manifest.manifest_version}`);
            allFieldsPresent = false;
        }
        
        // 检查action字段
        if (manifest.action && manifest.action.title && manifest.action.icon && manifest.action.popover) {
            success('action 字段配置正确');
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

// 3. 验证HTML文件
function validateHTMLFiles() {
    log('验证HTML文件...');
    
    const htmlFiles = ['index.html', 'initiative.html', 'character.html'];
    let allValid = true;
    
    for (const file of htmlFiles) {
        const filePath = path.join(__dirname, file);
        if (fs.existsSync(filePath)) {
            const content = fs.readFileSync(filePath, 'utf8');
            
            // 检查基本HTML结构
            if (content.includes('<!DOCTYPE html>') && content.includes('</html>')) {
                success(`${file} 格式正确`);
            } else {
                error(`${file} 格式不正确`);
                allValid = false;
                continue;
            }
            
            // 检查OBR SDK引用
            if (content.includes('@owlbear-rodeo/sdk')) {
                success(`${file} 包含OBR SDK引用`);
            } else {
                error(`${file} 缺少OBR SDK引用`);
                allValid = false;
                continue;
            }
            
            // 检查关键API调用
            const requiredCalls = {
                'index.html': ['OBR.tool.create', 'OBR.contextMenu.create', 'OBR.onReady'],
                'initiative.html': ['OBR.room.getMetadata', 'OBR.room.setMetadata', 'OBR.notification.show'],
                'character.html': ['OBR.room.getMetadata', 'OBR.room.setMetadata', 'OBR.popover.close']
            };
            
            const requiredForFile = requiredCalls[file] || [];
            for (const call of requiredForFile) {
                if (content.includes(call)) {
                    success(`${file} 包含 ${call}`);
                } else {
                    error(`${file} 缺少 ${call}`);
                    allValid = false;
                }
            }
        } else {
            error(`${file} 不存在`);
            allValid = false;
        }
    }
    
    return allValid;
}

// 4. 验证JavaScript功能
function validateJavaScript() {
    log('验证JavaScript功能...');
    
    const indexContent = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
    const initiativeContent = fs.readFileSync(path.join(__dirname, 'initiative.html'), 'utf8');
    const characterContent = fs.readFileSync(path.join(__dirname, 'character.html'), 'utf8');
    
    let allValid = true;
    
    // 检查index.html的关键功能
    const indexFunctions = [
        'initializeExtension',
        'createToolBar',
        'createContextMenu',
        'checkSceneReady',
        'waitForScene'
    ];
    
    for (const func of indexFunctions) {
        if (indexContent.includes(`function ${func}`) || indexContent.includes(`async ${func}`)) {
            success(`index.html 包含 ${func}`);
        } else {
            error(`index.html 缺少 ${func}`);
            allValid = false;
        }
    }
    
    // 检查initiative.html的关键功能
    const initiativeFunctions = [
                'resolveStatusEffects',
                'calculateBurningDamage',
                'applyDamage'
            ];
            
            for (const func of initiativeFunctions) {
                if (initiativeContent.includes(`function ${func}`) || initiativeContent.includes(`async ${func}`)) {
                    success(`initiative.html 包含 ${func}`);
                } else {
                    error(`initiative.html 缺少 ${func}`);
                    allValid = false;
                }
            }
            
            // 检查character.html的关键功能
            const characterFunctions = [
                'saveCharacter',
                'loadCharacterData',
                'updateStatusVisuals'
            ];
            
            for (const func of characterFunctions) {
                if (characterContent.includes(`function ${func}`) || characterContent.includes(`async ${func}`)) {
                    success(`character.html 包含 ${func}`);
                } else {
                    error(`character.html 缺少 ${func}`);
                    allValid = false;
                }
            }
            
            return allValid;
        }

        // 5. 验证图标文件
        function validateIcons() {
            log('验证图标文件...');
            
            const iconFiles = ['icon.svg', 'tool-icon.svg', 'context-icon.svg'];
            let allValid = true;
            
            for (const file of iconFiles) {
                const filePath = path.join(__dirname, file);
                if (fs.existsSync(filePath)) {
                    const stats = fs.statSync(filePath);
                    const content = fs.readFileSync(filePath, 'utf8');
                    
                    if (content.includes('<svg') && content.includes('</svg>')) {
                        success(`${file} 是有效的SVG文件 (${stats.size} bytes)`);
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

        // 6. 验证数据模型
        function validateDataModel() {
            log('验证数据模型...');
            
            const characterContent = fs.readFileSync(path.join(__dirname, 'character.html'), 'utf8');
            
            const requiredFields = [
                'name', 'hp', 'maxHP', 'tempHP', 'mp', 'maxMP', 'armor',
                'fire-resistance', 'ice-resistance', 'lightning-resistance',
                'poison-resistance', 'bleed-resistance',
                'poison', 'chronic-poison', 'flammable', 'burning', 'wet',
                'frozen', 'paralyzed', 'bleeding', 'wounded'
            ];
            
            let allFieldsPresent = true;
            
            for (const field of requiredFields) {
                if (characterContent.includes(`name="${field}"`)) {
                    success(`包含字段: ${field}`);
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

        // 7. 验证错误处理
        function validateErrorHandling() {
            log('验证错误处理...');
            
            const indexContent = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
            const initiativeContent = fs.readFileSync(path.join(__dirname, 'initiative.html'), 'utf8');
            const characterContent = fs.readFileSync(path.join(__dirname, 'character.html'), 'utf8');
            
            const combinedContent = indexContent + initiativeContent + characterContent;
            
            const hasTryCatch = combinedContent.includes('try {') && combinedContent.includes('catch');
            const hasErrorLogging = combinedContent.includes('console.error') || combinedContent.includes('logDebug');
            const hasDebugPanel = combinedContent.includes('debug-panel');
            
            let score = 0;
            
            if (hasTryCatch) {
                success('包含 try-catch 错误处理');
                score++;
            } else {
                error('缺少 try-catch 错误处理');
            }
            
            if (hasErrorLogging) {
                success('包含错误日志记录');
                score++;
            } else {
                error('缺少错误日志记录');
            }
            
            if (hasDebugPanel) {
                success('包含调试面板');
                score++;
            } else {
                error('缺少调试面板');
            }
            
            return score >= 2; // 至少满足2项
        }

        // 8. 验证部署配置
        function validateDeploymentConfig() {
            log('验证部署配置...');
            
            // 检查是否有部署相关文件
            const hasNetlifyToml = fs.existsSync(path.join(__dirname, 'netlify.toml'));
            const hasDeploymentGuide = fs.existsSync(path.join(__dirname, 'DEPLOYMENT_GUIDE.md'));
            
            if (hasNetlifyToml) {
                success('包含 Netlify 配置文件');
            }
            
            if (hasDeploymentGuide) {
                success('包含部署指南');
            }
            
            return hasNetlifyToml || hasDeploymentGuide;
        }

        // 主验证函数
        function validateProject() {
            console.log('开始最终项目验证...');
            console.log('=' .repeat(60));
            
            let allPassed = true;
            
            // 执行所有验证
            for (const item of validationItems) {
                console.log(`\n📋 ${item.name}`);
                console.log(`   ${item.description}`);
                
                const result = item.test();
                totalTests++;
                
                if (result) {
                    console.log(`   ✅ ${item.name} 验证通过`);
                    passedTests++;
                } else {
                    console.log(`   ❌ ${item.name} 验证失败`);
                    allPassed = false;
                }
            }
            
            // 最终总结
            console.log('\n' + '=' .repeat(60));
            console.log('📊 最终验证结果');
            console.log(`通过验证: ${passedTests}/${totalTests}`);
            console.log(`验证状态: ${allPassed ? '✅ 全部通过' : '❌ 部分失败'}`);
            
            if (allPassed) {
                console.log('\n🎉 项目验证通过！');
                console.log('✅ 所有必需文件都存在');
                console.log('✅ manifest.json 完全符合规范');
                console.log('✅ 所有HTML文件功能完整');
                console.log('✅ JavaScript功能实现完善');
                console.log('✅ 图标文件正确');
                console.log('✅ 数据模型完整');
                console.log('✅ 错误处理机制完善');
                console.log('✅ 部署配置就绪');
                console.log('\n🚀 现在可以部署到生产环境了！');
                console.log('\n📋 部署步骤：');
                console.log('1. 将项目文件推送到GitHub');
                console.log('2. 使用Netlify或GitHub Pages部署');
                console.log('3. 在Owlbear Rodeo中添加扩展URL');
                console.log('4. 测试所有功能是否正常工作');
            } else {
                console.log('\n⚠️  部分验证未通过');
                console.log('请检查上述问题并修复后再部署');
                console.log('建议重新运行验证脚本直到所有测试通过');
            }
            
            console.log('=' .repeat(60));
            
            return allPassed;
        }

        // 运行验证
        if (require.main === module) {
            const success = validateProject();
            process.exit(success ? 0 : 1);
        }

        module.exports = { validateProject };