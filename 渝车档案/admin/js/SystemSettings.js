// 初始化设置页面
        document.addEventListener('DOMContentLoaded', function() {
            // 颜色选择器
            document.querySelectorAll('.color-picker').forEach(picker => {
                picker.addEventListener('click', function() {
                    // 移除所有选中的颜色
                    document.querySelectorAll('.color-picker').forEach(p => {
                        p.style.borderColor = '#dee2e6';
                    });
                    
                    // 设置当前选中的颜色
                    this.style.borderColor = '#000';
                    const color = this.getAttribute('data-color');
                    console.log('选中颜色:', color);
                    // 在实际应用中，这里会保存颜色设置并应用到系统
                });
            });
            
            // 保存常规设置
            document.getElementById('saveGeneralSettings').addEventListener('click', function() {
                const systemName = document.getElementById('systemName').value;
                const systemTimezone = document.getElementById('systemTimezone').value;
                const rowsPerPage = document.getElementById('rowsPerPage').value;
                
                // 在实际应用中，这里会通过API保存设置
                alert(`常规设置已保存:\n系统名称: ${systemName}\n时区: ${systemTimezone}\n每页行数: ${rowsPerPage}`);
            });
            
            // 测试邮件发送
            document.getElementById('testEmailBtn').addEventListener('click', function() {
                alert('测试邮件已发送，请检查收件箱。');
            });
            
            // 保存安全设置
            document.getElementById('saveSecuritySettings').addEventListener('click', function() {
                const maxLoginAttempts = document.getElementById('maxLoginAttempts').value;
                const sessionTimeout = document.getElementById('sessionTimeout').value;
                const twoFactorEnabled = document.getElementById('twoFactorAuthToggle').checked;
                
                // 在实际应用中，这里会通过API保存设置
                alert(`安全设置已保存:\n最大登录尝试次数: ${maxLoginAttempts}\n会话超时: ${sessionTimeout}分钟\n双重认证: ${twoFactorEnabled ? '启用' : '禁用'}`);
            });
            
            // 运行安全扫描
            document.getElementById('runSecurityScanBtn').addEventListener('click', function() {
                alert('安全扫描已启动，请稍候...');
                
                // 模拟扫描过程
                setTimeout(() => {
                    alert('安全扫描完成:\n- 密码强度检查: 通过\n- SSL证书状态: 有效\n- 防火墙状态: 启用\n- 未发现安全漏洞');
                }, 2000);
            });
            
            // 强制密码重置
            document.getElementById('forcePasswordResetBtn').addEventListener('click', function() {
                if (confirm('确定要强制所有用户在下文登录时修改密码吗？')) {
                    alert('已强制所有用户在下文登录时修改密码。');
                }
            });
            
            // 创建备份
            document.getElementById('createBackupBtn').addEventListener('click', function() {
                const backupType = document.getElementById('backupType').value;
                alert(`正在创建${backupType === 'full' ? '完整' : backupType === 'incremental' ? '增量' : '差异'}备份，请稍候...`);
                
                // 模拟备份过程
                setTimeout(() => {
                    alert('备份创建成功！备份文件: backup_' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '.zip');
                }, 3000);
            });
            
            // 计划备份
            document.getElementById('scheduleBackupBtn').addEventListener('click', function() {
                const backupFrequency = document.getElementById('backupFrequency').value;
                const backupLocation = document.getElementById('backupLocation').value;
                
                alert(`已设置${backupFrequency === 'daily' ? '每日' : backupFrequency === 'weekly' ? '每周' : '每月'}备份，位置: ${backupLocation === 'local' ? '本地服务器' : backupLocation === 'remote' ? '远程服务器' : '云存储'}`);
            });
            
            // 恢复备份
            document.getElementById('restoreBackupBtn').addEventListener('click', function() {
                const backupFile = document.getElementById('selectBackupFile').value;
                if (!backupFile) {
                    alert('请选择要恢复的备份文件！');
                    return;
                }
                
                if (confirm(`确定要恢复备份文件 "${backupFile}" 吗？此操作将覆盖当前数据。`)) {
                    alert('正在恢复备份，请勿关闭系统...');
                    
                    // 模拟恢复过程
                    setTimeout(() => {
                        alert('备份恢复成功！系统可能需要重启。');
                    }, 4000);
                }
            });
            
            // 保存API设置
            document.getElementById('saveApiSettings').addEventListener('click', function() {
                const apiEnabled = document.getElementById('apiEnabledToggle').checked;
                const apiVersion = document.getElementById('apiVersion').value;
                const apiRateLimit = document.getElementById('apiRateLimit').value;
                
                // 在实际应用中，这里会通过API保存设置
                alert(`API设置已保存:\nAPI接口: ${apiEnabled ? '启用' : '禁用'}\nAPI版本: ${apiVersion}\n请求频率限制: ${apiRateLimit}次/分钟`);
            });
            
            // 复制API密钥
            document.getElementById('copyApiKeyBtn').addEventListener('click', function() {
                const apiKey = document.querySelector('.api-key-display').textContent;
                navigator.clipboard.writeText(apiKey).then(() => {
                    alert('API密钥已复制到剪贴板！');
                });
            });
            
            // 重新生成API密钥
            document.getElementById('regenerateApiKeyBtn').addEventListener('click', function() {
                if (confirm('确定要重新生成API密钥吗？现有密钥将立即失效。')) {
                    // 模拟生成新密钥
                    const newKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.' + Math.random().toString(36).substring(2) + '.' + Math.random().toString(36).substring(2);
                    document.querySelector('.api-key-display').textContent = newKey;
                    alert('API密钥已重新生成！');
                }
            });
            
            // 测试API连接
            document.getElementById('testApiConnectionBtn').addEventListener('click', function() {
                alert('正在测试API连接...');
                
                // 模拟测试过程
                setTimeout(() => {
                    alert('API连接测试成功！所有端点均可正常访问。');
                }, 1500);
            });
            
            // 应用日志筛选
            document.getElementById('applyLogFilterBtn').addEventListener('click', function() {
                const logLevel = document.getElementById('logLevelFilter').value;
                const timeRange = document.getElementById('logTimeRange').value;
                const logType = document.getElementById('logTypeFilter').value;
                const keyword = document.getElementById('logSearchKeyword').value;
                
                alert(`日志筛选已应用:\n日志级别: ${logLevel}\n时间范围: ${timeRange}\n日志类型: ${logType}\n关键词: ${keyword || '无'}`);
            });
            
            // 导出日志
            document.getElementById('exportLogsBtn').addEventListener('click', function() {
                alert('日志导出功能将在实际应用中实现。');
            });
            
            // 清除日志
            document.getElementById('clearLogsBtn').addEventListener('click', function() {
                if (confirm('确定要清除所有日志吗？此操作不可撤销。')) {
                    alert('正在清除日志...');
                    
                    // 模拟清除过程
                    setTimeout(() => {
                        alert('日志清除完成！');
                    }, 2000);
                }
            });
            
            // 保存高级设置
            document.getElementById('saveAdvancedSettings').addEventListener('click', function() {
                const databaseType = document.getElementById('databaseType').value;
                const cacheType = document.getElementById('cacheType').value;
                const connectionPoolSize = document.getElementById('connectionPoolSize').value;
                
                // 在实际应用中，这里会通过API保存设置
                alert(`高级设置已保存:\n数据库类型: ${databaseType}\n缓存类型: ${cacheType}\n连接池大小: ${connectionPoolSize}`);
            });
            
            // 重置设置
            document.getElementById('resetSettingsBtn').addEventListener('click', function() {
                if (confirm('确定要重置所有设置为默认值吗？')) {
                    alert('设置已重置为默认值！');
                    
                    // 在实际应用中，这里会重置所有设置
                    document.getElementById('systemName').value = '渝车档案管理系统';
                    document.getElementById('systemTimezone').value = 'Asia/Shanghai';
                    document.getElementById('rowsPerPage').value = '25';
                }
            });
            
            // 测试数据库连接
            document.getElementById('testDbConnectionBtn').addEventListener('click', function() {
                alert('正在测试数据库连接...');
                
                // 模拟测试过程
                setTimeout(() => {
                    alert('数据库连接测试成功！');
                }, 2000);
            });
            
            // 优化数据库
            document.getElementById('optimizeDbBtn').addEventListener('click', function() {
                alert('正在优化数据库，请稍候...');
                
                // 模拟优化过程
                setTimeout(() => {
                    alert('数据库优化完成！');
                }, 3000);
            });
            
            // 清除系统缓存
            document.getElementById('clearCacheBtn').addEventListener('click', function() {
                alert('正在清除系统缓存...');
                
                // 模拟清除过程
                setTimeout(() => {
                    alert('系统缓存已清除！');
                }, 1500);
            });
            
            // 运行性能测试
            document.getElementById('runPerformanceTestBtn').addEventListener('click', function() {
                alert('正在运行性能测试，请稍候...');
                
                // 模拟测试过程
                setTimeout(() => {
                    alert('性能测试完成:\n- 页面加载速度: 1.2秒\n- API响应时间: 128ms\n- 数据库查询速度: 45ms\n- 系统负载: 42%');
                }, 4000);
            });
            
            // 保存自定义代码
            document.getElementById('saveCustomCodeBtn').addEventListener('click', function() {
                const customCss = document.getElementById('customCssEditor').textContent;
                const customJs = document.getElementById('customJsEditor').textContent;
                
                // 在实际应用中，这里会通过API保存自定义代码
                alert('自定义代码已保存！');
            });
            
            // 重置自定义代码
            document.getElementById('resetCustomCodeBtn').addEventListener('click', function() {
                if (confirm('确定要重置自定义代码吗？')) {
                    document.getElementById('customCssEditor').textContent = '/* 自定义CSS代码 */\n/* 示例: 修改侧边栏颜色 */\n.sidebar {\n  background: linear-gradient(180deg, #2c3e50 0%, #3498db 100%);\n}\n\n/* 示例: 修改按钮样式 */\n.btn-primary {\n  background-color: #e74c3c;\n  border-color: #e74c3c;\n}\n\n.btn-primary:hover {\n  background-color: #c0392b;\n  border-color: #c0392b;\n}';
                    document.getElementById('customJsEditor').textContent = '/* 自定义JavaScript代码 */\n// 示例: 页面加载完成后执行\ndocument.addEventListener(\'DOMContentLoaded\', function() {\n  console.log(\'渝车档案管理系统已加载\');\n  \n  // 添加自定义功能\n  // 例如: 在控制台显示欢迎信息\n  console.log(\'欢迎使用渝车档案管理系统\');\n  \n  // 例如: 修改页面标题\n  // document.title = \'渝车档案 - 我的管理系统\';\n});';
                    alert('自定义代码已重置！');
                }
            });
            
            // 危险操作确认
            document.getElementById('confirmDangerousOperation').addEventListener('change', function() {
                const dangerousButtons = document.querySelectorAll('#resetSystemBtn, #deleteAllDataBtn, #uninstallSystemBtn');
                dangerousButtons.forEach(btn => {
                    btn.disabled = !this.checked;
                });
            });
            
            // 重置系统
            document.getElementById('resetSystemBtn').addEventListener('click', function() {
                if (confirm('确定要重置系统到出厂设置吗？此操作将清除所有用户数据和自定义设置，且不可恢复！')) {
                    alert('系统重置中，请稍候...');
                    
                    // 模拟重置过程
                    setTimeout(() => {
                        alert('系统已重置到出厂设置！系统将自动重启。');
                    }, 5000);
                }
            });
            
            // 删除所有数据
            document.getElementById('deleteAllDataBtn').addEventListener('click', function() {
                if (confirm('确定要删除所有数据吗？此操作将删除所有车辆、记录和用户数据，且不可恢复！')) {
                    alert('正在删除所有数据，请稍候...');
                    
                    // 模拟删除过程
                    setTimeout(() => {
                        alert('所有数据已删除！');
                    }, 4000);
                }
            });
            
            // 卸载系统
            document.getElementById('uninstallSystemBtn').addEventListener('click', function() {
                if (confirm('确定要卸载系统吗？此操作将完全卸载系统，所有数据和设置都将丢失，且不可恢复！')) {
                    alert('系统卸载中，请勿关闭浏览器...');
                    
                    // 模拟卸载过程
                    setTimeout(() => {
                        alert('系统已卸载！');
                    }, 6000);
                }
            });
            
            // 顶部工具栏功能
            document.getElementById('clearCacheBtn').addEventListener('click', function() {
                alert('系统缓存已清除！');
            });
            
            document.getElementById('restartServicesBtn').addEventListener('click', function() {
                alert('正在重启系统服务，请稍候...');
                
                // 模拟重启过程
                setTimeout(() => {
                    alert('系统服务重启完成！');
                }, 3000);
            });
            
            document.getElementById('systemCheckBtn').addEventListener('click', function() {
                alert('正在运行系统检查，请稍候...');
                
                // 模拟检查过程
                setTimeout(() => {
                    alert('系统检查完成:\n- 所有服务运行正常\n- 磁盘空间充足\n- 内存使用正常\n- 网络连接正常\n系统状态: 健康');
                }, 4000);
            });
            
            document.getElementById('maintenanceModeToggle').addEventListener('click', function() {
                const isChecked = document.getElementById('maintenanceModeToggle').checked;
                alert(`维护模式已${isChecked ? '启用' : '禁用'}！${isChecked ? '只有管理员可以访问系统。' : ''}`);
            });
            
            // 搜索功能
            document.getElementById('searchBtn').addEventListener('click', function() {
                const query = document.getElementById('settingSearch').value;
                if (query.trim()) {
                    alert(`正在搜索: "${query}"`);
                    // 在实际应用中，这里会执行搜索并跳转到相关设置项
                } else {
                    alert('请输入搜索关键词！');
                }
            });
            
            document.getElementById('settingSearch').addEventListener('keyup', function(e) {
                if (e.key === 'Enter') {
                    const query = this.value;
                    if (query.trim()) {
                        alert(`正在搜索: "${query}"`);
                        // 在实际应用中，这里会执行搜索并跳转到相关设置项
                    }
                }
            });
        });