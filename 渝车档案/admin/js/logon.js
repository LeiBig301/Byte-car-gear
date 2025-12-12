       // 模拟的验证码数据（实际项目中应从后端获取）
        let currentCaptcha = '';
        
        // 生成随机验证码
        function generateCaptcha() {
            const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
            let captcha = '';
            for (let i = 0; i < 4; i++) {
                captcha += chars.charAt(Math.floor(Math.random() * chars.length));
            }
            currentCaptcha = captcha;
            return captcha;
        }
        
        // 生成验证码图片（使用Canvas模拟）
        function createCaptchaImage(captchaText) {
            // 创建Canvas元素
            const canvas = document.createElement('canvas');
            canvas.width = 100;
            canvas.height = 38;
            const ctx = canvas.getContext('2d');
            
            // 设置背景色
            ctx.fillStyle = '#f8f9fa';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // 添加干扰线
            for (let i = 0; i < 5; i++) {
                ctx.beginPath();
                ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
                ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
                ctx.strokeStyle = '#adb5bd';
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
            
            // 添加干扰点
            for (let i = 0; i < 30; i++) {
                ctx.beginPath();
                ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, 1, 0, 2 * Math.PI);
                ctx.fillStyle = '#6c757d';
                ctx.fill();
            }
            
            // 绘制验证码文字
            ctx.font = 'bold 24px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            
            // 为每个字符添加不同的颜色和旋转
            const charWidth = canvas.width / captchaText.length;
            for (let i = 0; i < captchaText.length; i++) {
                // 随机颜色
                const hue = Math.floor(Math.random() * 60); // 限制在暖色调范围内
                ctx.fillStyle = `hsl(${hue}, 70%, 40%)`;
                
                // 保存当前画布状态
                ctx.save();
                
                // 移动到字符位置
                ctx.translate((i + 0.5) * charWidth, canvas.height / 2);
                
                // 随机旋转
                ctx.rotate((Math.random() - 0.5) * 0.5);
                
                // 绘制字符
                ctx.fillText(captchaText[i], 0, 0);
                
                // 恢复画布状态
                ctx.restore();
            }
            
            // 添加边框
            ctx.strokeStyle = '#dee2e6';
            ctx.lineWidth = 1;
            ctx.strokeRect(0, 0, canvas.width, canvas.height);
            
            return canvas.toDataURL();
        }
        
        // 刷新验证码
        function refreshCaptcha() {
            const captcha = generateCaptcha();
            const captchaImage = document.getElementById('captchaImage');
            captchaImage.src = createCaptchaImage(captcha);
            
            // 清除验证码输入框
            document.getElementById('captcha').value = '';
            
            // 清除验证错误状态
            const captchaInput = document.getElementById('captcha');
            captchaInput.classList.remove('is-invalid');
            const invalidFeedback = captchaInput.parentElement.parentElement.querySelector('.invalid-feedback');
            invalidFeedback.style.display = 'none';
        }
        
        // 显示消息
        function showMessage(message, type = 'danger') {
            const messageDiv = document.getElementById('message');
            messageDiv.innerHTML = `
                <div class="alert alert-${type} alert-dismissible fade show" role="alert">
                    ${message}
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            `;
            
            // 3秒后自动消失（成功消息）
            if (type === 'success') {
                setTimeout(() => {
                    const alert = messageDiv.querySelector('.alert');
                    if (alert) {
                        alert.classList.remove('show');
                        setTimeout(() => alert.remove(), 300);
                    }
                }, 3000);
            }
        }
        
        // 验证验证码
        function validateCaptcha(inputCaptcha) {
            return inputCaptcha.toLowerCase() === currentCaptcha.toLowerCase();
        }
        
        // 初始化页面
        document.addEventListener('DOMContentLoaded', function() {
            // 初始生成验证码
            refreshCaptcha();
            
            // 点击验证码图片刷新
            document.getElementById('captchaImage').addEventListener('click', refreshCaptcha);
            
            // 表单提交事件
            document.getElementById('loginForm').addEventListener('submit', async function(e) {
                e.preventDefault();
                
                // 获取表单数据
                const username = document.getElementById('username').value.trim();
                const password = document.getElementById('password').value;
                const captcha = document.getElementById('captcha').value.trim();
                const rememberMe = document.getElementById('rememberMe').checked;
                
                // 重置验证状态
                document.querySelectorAll('.form-control').forEach(input => {
                    input.classList.remove('is-invalid');
                });
                
                // 显示加载状态
                const loginBtn = document.getElementById('loginBtn');
                const spinner = loginBtn.querySelector('.spinner-border');
                loginBtn.disabled = true;
                spinner.classList.remove('d-none');
                
                // 模拟网络延迟
                await new Promise(resolve => setTimeout(resolve, 1000));
                
                // 验证表单
                let isValid = true;
                
                if (!username) {
                    document.getElementById('username').classList.add('is-invalid');
                    isValid = false;
                }
                
                if (!password) {
                    document.getElementById('password').classList.add('is-invalid');
                    isValid = false;
                }
                
                if (!captcha) {
                    document.getElementById('captcha').classList.add('is-invalid');
                    isValid = false;
                } else if (!validateCaptcha(captcha)) {
                    document.getElementById('captcha').classList.add('is-invalid');
                    showMessage('验证码错误，请重新输入', 'danger');
                    refreshCaptcha(); // 验证码错误时刷新
                    isValid = false;
                }
                
                // 恢复按钮状态
                loginBtn.disabled = false;
                spinner.classList.add('d-none');
                
                if (!isValid) {
                    return;
                }
                
                // 模拟登录成功
                if (username === 'admin' && password === '123456') {
                    showMessage('登录成功！正在跳转...', 'success');
                    
                    // 模拟跳转
                    setTimeout(() => {
                        window.location.href = '/dashboard';
                    }, 1500);
                    
                    // 如果勾选了"记住密码"
                    if (rememberMe) {
                        localStorage.setItem('rememberedUsername', username);
                    } else {
                        localStorage.removeItem('rememberedUsername');
                    }
                } else {
                    showMessage('用户名或密码错误', 'danger');
                    refreshCaptcha(); // 登录失败时刷新验证码
                }
            });
            
            // 检查是否有记住的用户名
            const rememberedUsername = localStorage.getItem('rememberedUsername');
            if (rememberedUsername) {
                document.getElementById('username').value = rememberedUsername;
                document.getElementById('rememberMe').checked = true;
            }
            
            // 实时验证输入（可选功能）
            document.getElementById('captcha').addEventListener('input', function() {
                if (this.value.length === 4) {
                    // 自动验证（可选）
                    // const isValid = validateCaptcha(this.value);
                    // if (!isValid) {
                    //     this.classList.add('is-invalid');
                    // } else {
                    //     this.classList.remove('is-invalid');
                    // }
                } else {
                    this.classList.remove('is-invalid');
                }
            });
            
            // 按Enter键快速提交
            document.getElementById('captcha').addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    document.getElementById('loginForm').dispatchEvent(new Event('submit'));
                }
            });
        });