        // 侧边栏切换
        document.getElementById('sidebarToggle').addEventListener('click', function() {
            document.getElementById('sidebar').classList.toggle('show');
        });
        
        // 获取当前时间并格式化
        function formatCurrentTime() {
            const now = new Date();
            const year = now.getFullYear();
            const month = String(now.getMonth() + 1).padStart(2, '0');
            const day = String(now.getDate()).padStart(2, '0');
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            
            return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
        }
        
        // 更新登录时间显示
        document.addEventListener('DOMContentLoaded', function() {
            // 设置当前时间为登录时间
            const loginTimeElement = document.getElementById('loginTime');
            if (loginTimeElement) {
                loginTimeElement.textContent = formatCurrentTime();
            }
            
            // 退出按钮点击事件
            document.getElementById('logoutBtn').addEventListener('click', function() {
                // 显示确认提示
                if (confirm('确定要退出登录吗？')) {
                    // 模拟退出登录过程
                    const btn = this;
                    const originalText = btn.innerHTML;
                    btn.innerHTML = '<i class="bi bi-arrow-repeat me-2"></i> 退出中...';
                    btn.disabled = true;
                    
                    // 模拟API调用延迟
                    setTimeout(function() {
                        // 在实际应用中，这里会调用后端API清除会话
                        alert('退出登录成功！即将跳转到登录页面...');
                        
                        // 跳转到登录页面（这里模拟跳转）
                        window.location.href = 'login.html'; // 假设登录页面为login.html
                    }, 1500);
                }
            });
            
            // 取消按钮点击事件
            document.getElementById('cancelBtn').addEventListener('click', function() {
                // 返回上一页或跳转到仪表盘
                if (document.referrer && document.referrer.includes(window.location.host)) {
                    window.history.back();
                } else {
                    // 如果没有上一页，跳转到仪表盘
                    window.location.href = 'doutai.html';
                }
            });
            
            // 添加键盘快捷键支持
            document.addEventListener('keydown', function(event) {
                // ESC键取消退出
                if (event.key === 'Escape') {
                    document.getElementById('cancelBtn').click();
                }
                
                // Enter键确认退出（需要焦点不在输入框上）
                if (event.key === 'Enter' && !event.target.matches('input, textarea, select')) {
                    document.getElementById('logoutBtn').click();
                }
            });
            
            // 侧边栏导航点击
            document.querySelectorAll('.sidebar .nav-link').forEach(link => {
                link.addEventListener('click', function(e) {
                    // 如果点击的是当前页面，不执行跳转
                    if (this.getAttribute('href') === 'tuichu.html') {
                        e.preventDefault();
                        return;
                    }
                    
                    // 移除所有active类
                    document.querySelectorAll('.sidebar .nav-link').forEach(item => {
                        item.classList.remove('active');
                    });
                    
                    // 给当前点击的添加active类
                    this.classList.add('active');
                    
                    // 如果是小屏幕，点击后关闭侧边栏
                    if (window.innerWidth < 992) {
                        document.getElementById('sidebar').classList.remove('show');
                    }
                });
            });
            
            // 窗口大小改变时调整侧边栏
            window.addEventListener('resize', function() {
                if (window.innerWidth >= 992) {
                    document.getElementById('sidebar').classList.remove('show');
                }
            });
            
            // 模拟当前页面是退出登录页面，激活对应菜单项
            document.querySelectorAll('.sidebar .nav-link').forEach(link => {
                if (link.getAttribute('href') === 'tuichu.html') {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        });
