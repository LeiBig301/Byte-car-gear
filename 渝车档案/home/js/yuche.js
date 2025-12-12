  // 初始化图表
        let mileageChart;
        
        // 生成模拟数据
        function generateMileageData(months = 12) {
            const labels = [];
            const data = [];
            const maintenancePoints = [];
            const now = new Date();
            
            // 生成过去几个月的数据
            for (let i = months - 1; i >= 0; i--) {
                const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
                const monthName = date.toLocaleString('zh-CN', { month: 'short' });
                labels.push(`${date.getFullYear()}年${monthName}`);
                
                // 生成随机但有趋势的里程数据
                let baseMileage = 800 + Math.random() * 1200;
                // 添加季节性趋势：夏季和冬季行驶较多
                const month = date.getMonth();
                if (month >= 5 && month <= 8) { // 夏季
                    baseMileage += 300;
                } else if (month >= 11 || month <= 1) { // 冬季
                    baseMileage += 200;
                }
                
                // 添加一些随机波动
                baseMileage += (Math.random() - 0.5) * 400;
                data.push(Math.round(baseMileage));
                
                // 标记保养月份（模拟数据：每6个月保养一次）
                if (i % 6 === 0) {
                    maintenancePoints.push({
                        x: labels.length - 1,
                        y: baseMileage,
                        label: '保养'
                    });
                }
            }
            
            return { labels, data, maintenancePoints };
        }
        
        // 创建图表
        function createChart(months = 12) {
            const ctx = document.getElementById('mileageChart').getContext('2d');
            const chartData = generateMileageData(months);
            
            // 销毁现有图表
            if (mileageChart) {
                mileageChart.destroy();
            }
            
            // 创建新图表
            mileageChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: chartData.labels,
                    datasets: [
                        {
                            label: '月行驶里程',
                            data: chartData.data,
                            borderColor: 'var(--secondary-blue)',
                            backgroundColor: 'rgba(59, 130, 246, 0.1)',
                            borderWidth: 3,
                            fill: true,
                            tension: 0.4,
                            pointBackgroundColor: 'var(--secondary-blue)',
                            pointBorderColor: 'white',
                            pointBorderWidth: 2,
                            pointRadius: 5,
                            pointHoverRadius: 7
                        },
                        {
                            label: '保养记录',
                            data: chartData.maintenancePoints.map(p => ({ x: p.x, y: p.y })),
                            type: 'scatter',
                            backgroundColor: 'var(--success-green)',
                            borderColor: 'white',
                            borderWidth: 2,
                            pointRadius: 8,
                            pointStyle: 'rectRot',
                            showLine: false
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            mode: 'index',
                            intersect: false,
                            backgroundColor: 'rgba(31, 41, 55, 0.9)',
                            titleColor: 'white',
                            bodyColor: 'white',
                            borderColor: 'var(--secondary-blue)',
                            borderWidth: 1,
                            callbacks: {
                                label: function(context) {
                                    let label = context.dataset.label || '';
                                    if (label) {
                                        label += ': ';
                                    }
                                    if (context.parsed.y !== null) {
                                        label += context.parsed.y.toLocaleString() + ' km';
                                    }
                                    return label;
                                },
                                afterLabel: function(context) {
                                    if (context.datasetIndex === 1) {
                                        return '车辆保养记录';
                                    }
                                    // 计算月环比变化
                                    if (context.datasetIndex === 0 && context.dataIndex > 0) {
                                        const current = context.parsed.y;
                                        const previous = context.chart.data.datasets[0].data[context.dataIndex - 1];
                                        const change = current - previous;
                                        const percent = ((change / previous) * 100).toFixed(1);
                                        const arrow = change > 0 ? '↑' : '↓';
                                        return `环比: ${arrow}${Math.abs(change).toLocaleString()} km (${percent}%)`;
                                    }
                                    return '';
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: {
                                color: 'rgba(0, 0, 0, 0.05)'
                            },
                            ticks: {
                                callback: function(value) {
                                    return value.toLocaleString() + ' km';
                                },
                                color: 'var(--medium-gray)'
                            },
                            title: {
                                display: true,
                                text: '行驶里程 (km)',
                                color: 'var(--medium-gray)'
                            }
                        },
                        x: {
                            grid: {
                                color: 'rgba(0, 0, 0, 0.05)'
                            },
                            ticks: {
                                color: 'var(--medium-gray)',
                                maxRotation: 45
                            }
                        }
                    },
                    interaction: {
                        intersect: false,
                        mode: 'nearest'
                    },
                    animation: {
                        duration: 1000,
                        easing: 'easeOutQuart'
                    }
                }
            });
            
            // 添加保养点标注
            chartData.maintenancePoints.forEach(point => {
                mileageChart.data.datasets[1].data.push(point);
            });
            
            mileageChart.update();
        }
        
        // 初始化图表
        document.addEventListener('DOMContentLoaded', function() {
            createChart(12);
            
            // 时间范围按钮事件
            document.querySelectorAll('.time-btn').forEach(button => {
                button.addEventListener('click', function() {
                    // 移除所有按钮的active类
                    document.querySelectorAll('.time-btn').forEach(btn => {
                        btn.classList.remove('active');
                    });
                    
                    // 为当前按钮添加active类
                    this.classList.add('active');
                    
                    // 根据数据范围重新创建图表
                    const months = parseInt(this.dataset.range);
                    createChart(months);
                });
            });
            
            // 添加窗口大小调整监听
            window.addEventListener('resize', function() {
                if (mileageChart) {
                    mileageChart.resize();
                }
            });
        });