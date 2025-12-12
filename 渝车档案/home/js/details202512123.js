   // 初始化里程折线图
    document.addEventListener('DOMContentLoaded', function() {
      const chartDom = document.getElementById('mileageChart');
      const myChart = echarts.init(chartDom);
      
      // 定义一年和全部的数据 - 根据大众途观L上牌日期2024-6-8调整
      const yearData = {
        months: ['2024-06', '2024-07', '2024-08', '2024-09', '2024-10', '2024-11', '2024-12', '2025-01', '2025-02', '2025-03', '2025-04', '2025-05'],
        mileage: [0, 1500, 3200, 5100, 7200, 9500, 12300, 15800, 19600, 23500, 27800, 32500]
      };
      
      const allData = {
        months: ['2024-06', '2024-07', '2024-08', '2024-09', '2024-10', '2024-11', '2024-12', '2025-01', '2025-02', '2025-03', '2025-04', '2025-05', '2025-06', '2025-07', '2025-08', '2025-09', '2025-10', '2025-11', '2025-12'],
        mileage: [0, 1500, 3200, 5100, 7200, 9500, 12300, 15800, 19600, 23500, 27800, 32500, 37800, 41200, 43800, 45610, 45610, 45610, 45610]
      };
      
      // 当前显示的数据
      let currentData = yearData;
      
      // 更新图表函数
      function updateChart() {
        const option = {
          tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderColor: '#e5e7eb',
            borderWidth: 1,
            textStyle: {
              color: '#1f2937'
            },
            formatter: function(params) {
              return `${params[0].axisValue}<br/>里程: ${params[0].value}公里`;
            }
          },
          grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            top: '10%',
            containLabel: true
          },
          xAxis: {
            type: 'category',
            data: currentData.months,
            axisLine: {
              lineStyle: {
                color: '#9CA3AF'
              }
            },
            axisLabel: {
              color: '#6B7280',
              rotate: currentData === allData ? 45 : 0
            }
          },
          yAxis: {
            type: 'value',
            name: '公里数',
            nameTextStyle: {
              color: '#6B7280'
            },
            axisLine: {
              lineStyle: {
                color: '#9CA3AF'
              }
            },
            axisLabel: {
              color: '#6B7280'
            },
            splitLine: {
              lineStyle: {
                color: '#F3F4F6',
                type: 'dashed'
              }
            }
          },
          series: [{
            name: '里程',
            type: 'line',
            smooth: true,
            lineStyle: {
              width: 4,
              color: '#3B82F6'
            },
            itemStyle: {
              color: '#3B82F6',
              borderWidth: 2,
              borderColor: '#fff'
            },
            symbol: 'circle',
            symbolSize: 8,
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [{
                  offset: 0,
                  color: 'rgba(59, 130, 246, 0.3)'
                },
                {
                  offset: 1,
                  color: 'rgba(59, 130, 246, 0.05)'
                }
              ])
            },
            data: currentData.mileage
          }]
        };
        
        myChart.setOption(option, true);
      }
      
      // 初始化图表
      updateChart();
      
      // 处理窗口大小变化时图表重绘
      window.addEventListener('resize', function() {
        myChart.resize();
      });
      
      // 里程切换按钮功能
      const btnOneYear = document.getElementById('btnOneYear');
      const btnAll = document.getElementById('btnAll');
      const toggleSlider = document.querySelector('.mileage-toggle-slider');
      
      // 初始状态："一年"按钮被选中
      btnOneYear.classList.add('active');
      
      // 点击"一年"按钮
      btnOneYear.addEventListener('click', function() {
        if (!this.classList.contains('active')) {
          // 更新按钮状态
          btnOneYear.classList.add('active');
          btnAll.classList.remove('active');
          
          // 移动滑动条
          toggleSlider.classList.remove('right');
          
          // 更新图表数据
          currentData = yearData;
          updateChart();
          
          // 添加点击反馈
          this.style.transform = 'scale(0.95)';
          setTimeout(() => {
            this.style.transform = '';
          }, 150);
        }
      });
      
      // 点击"全部"按钮
      btnAll.addEventListener('click', function() {
        if (!this.classList.contains('active')) {
          // 更新按钮状态
          btnAll.classList.add('active');
          btnOneYear.classList.remove('active');
          
          // 移动滑动条
          toggleSlider.classList.add('right');
          
          // 更新图表数据
          currentData = allData;
          updateChart();
          
          // 添加点击反馈
          this.style.transform = 'scale(0.95)';
          setTimeout(() => {
            this.style.transform = '';
          }, 150);
        }
      });

      // 区块链验证功能
      document.getElementById('verifyBtn').addEventListener('click', function() {
        const btn = this;
        const resultDiv = document.getElementById('verifyResult');

        // 保存原始文本
        const originalText = btn.innerHTML;

        // 显示加载状态
        btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>验证中...';
        btn.disabled = true;

        // 模拟验证过程
        setTimeout(() => {
          // 显示验证结果
          resultDiv.classList.remove('d-none');

          // 恢复按钮状态
          btn.innerHTML = originalText;
          btn.disabled = false;
          
          // 3秒后隐藏结果
          setTimeout(() => {
            resultDiv.classList.add('d-none');
          }, 3000);
        }, 2000);
      });
    });