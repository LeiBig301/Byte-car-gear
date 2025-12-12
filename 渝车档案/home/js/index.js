   // VIN输入验证
    document.getElementById('searchBtn').addEventListener('click', function() {
      const vinInput = document.getElementById('vinInput');
      const vinValue = vinInput.value.trim();
      
      if (vinValue.length !== 17 || !/^[A-HJ-NPR-Z0-9]{17}$/i.test(vinValue)) {
        vinInput.classList.add('is-invalid');
        // 添加错误状态提示
        vinInput.style.borderColor = 'var(--error-red)';
      } else {
        vinInput.classList.remove('is-invalid');
        vinInput.style.borderColor = '';
        
        // 显示加载状态
        const spinner = document.querySelector('.loading-spinner');
        spinner.style.display = 'flex';
        
        // 模拟数据加载
        setTimeout(() => {
          spinner.style.display = 'none';
          // 这里可以添加图表初始化代码
          // echarts.init(document.getElementById('mileageChart')).setOption(...);
        }, 1500);
      }
    });
    
    // 输入时移除错误状态
    document.getElementById('vinInput').addEventListener('input', function() {
      this.classList.remove('is-invalid');
      this.style.borderColor = '';
    });