    document.querySelectorAll('.sidebar .nav-link').forEach(link => {
    link.addEventListener('click', function() {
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
        
        // 如果是本地锚点链接，允许滚动，不要阻止默认行为
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            // 这是同一页面的锚点链接，允许滚动
            const targetSection = document.querySelector(href);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 20,
                    behavior: 'smooth'
                });
            }
        }
        // 如果是.html文件链接，浏览器会自动跳转，无需额外处理
    });
});
// 侧边栏导航点击
document.querySelectorAll('.sidebar .nav-link').forEach(link => {
    link.addEventListener('click', function() {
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
        
        // 如果是锚点链接（同一页面内部），处理滚动
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
            const targetSection = document.querySelector(href);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 20,
                    behavior: 'smooth'
                });
                return false; // 防止链接跳转
            }
        }
        // 如果是.html文件链接，让浏览器自然跳转
    });
});