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
                
                // 生成随机但有趋势的里程数据（更符合实际行驶情况）
                let baseMileage;
                
                // 添加更明显的季节性趋势
                const month = date.getMonth();
                if (month >= 6 && month <= 10) { // 夏季（高里程）
                    baseMileage = 1800 + Math.random() * 600;
                } else if (month >= 11 || month <= 1) { // 冬季（假期多）
                    baseMileage = 1600 + Math.random() * 300;
                } else if (month >= 3 && month <= 5) { // 春季
                    baseMileage = 1400 + Math.random() * 500;
                } else { // 秋季
                    baseMileage = 1200 + Math.random() * 500;
                }
                
                // 添加一些随机波动
                baseMileage += (Math.random() - 0.5) * 200;
                const finalMileage = Math.max(800, Math.min(2500, Math.round(baseMileage)));
                data.push(finalMileage);
                
                // 标记保养月份（模拟数据：每4-6个月保养一次）
                if (i % 5 === 0 && months - i <= months) {
                    maintenancePoints.push({
                        x: labels.length - 1,
                        y: finalMileage,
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
            
            // 准备保养点数据
            const maintenanceData = chartData.labels.map(() => null);
            chartData.maintenancePoints.forEach(point => {
                maintenanceData[point.x] = point.y;
            });
            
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
                            borderColor: '#3b82f6',
                            backgroundColor: 'rgba(59, 130, 246, 0.08)',
                            borderWidth: 3,
                            fill: true,
                            tension: 0.2, // 更平缓的曲线
                            pointBackgroundColor: '#3b82f6',
                            pointBorderColor: 'white',
                            pointBorderWidth: 2,
                            pointRadius: 4,
                            pointHoverRadius: 6
                        },
                        {
                            label: '保养点',
                            data: maintenanceData,
                            type: 'scatter',
                            pointBackgroundColor: '#10b981',
                            pointBorderColor: 'white',
                            pointBorderWidth: 2,
                            pointRadius: 8,
                            pointHoverRadius: 10,
                            pointStyle: 'rectRotated', // 菱形点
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
                            backgroundColor: 'rgba(31, 41, 55, 0.95)',
                            titleColor: 'white',
                            bodyColor: 'white',
                            borderColor: '#3b82f6',
                            borderWidth: 1,
                            padding: 12,
                            boxPadding: 6,
                            cornerRadius: 8,
                            callbacks: {
                                label: function(context) {
                                    if (context.datasetIndex === 1 && context.parsed.y !== null) {
                                        return '保养点: ' + context.parsed.y.toLocaleString() + ' km';
                                    }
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
                                    if (context.datasetIndex === 0 && context.dataIndex > 0) {
                                        const current = context.parsed.y;
                                        const previous = context.chart.data.datasets[0].data[context.dataIndex - 1];
                                        const change = current - previous;
                                        const percent = ((change / previous) * 100).toFixed(1);
                                        const arrow = change > 0 ? '↑' : '↓';
                                        return `环比: ${arrow}${Math.abs(change).toLocaleString()} km (${Math.abs(percent)}%)`;
                                    }
                                    return '';
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            min: 0,
                            max: 2500,
                            grid: {
                                color: 'rgba(229, 231, 235, 0.5)',
                                drawBorder: false
                            },
                            ticks: {
                                callback: function(value) {
                                    return value.toLocaleString() + ' km';
                                },
                                color: '#6b7280',
                                font: {
                                    size: 12
                                },
                                stepSize: 500
                            },
                            title: {
                                display: true,
                                text: '行驶里程 (km)',
                                color: '#6b7280',
                                font: {
                                    size: 13,
                                    weight: 'normal'
                                },
                                padding: { top: 10, bottom: 10 }
                            }
                        },
                        x: {
                            grid: {
                                color: 'rgba(229, 231, 235, 0.5)',
                                drawBorder: false
                            },
                            ticks: {
                                color: '#6b7280',
                                font: {
                                    size: 12
                                },
                                maxRotation: 45
                            }
                        }
                    },
                    interaction: {
                        intersect: false,
                        mode: 'nearest'
                    },
                    animation: {
                        duration: 800,
                        easing: 'easeOutQuart'
                    },
                    elements: {
                        line: {
                            tension: 0.2 // 平滑的曲线
                        }
                    }
                }
            });
        }
        
        // 初始化图表
        document.addEventListener('DOMContentLoaded', function() {
            createChart(12);
            
            // 时间范围按钮点击事件
            document.querySelectorAll('.time-btn').forEach(button => {
                button.addEventListener('click', function() {
                    document.querySelectorAll('.time-btn').forEach(btn => btn.classList.remove('active'));
                    this.classList.add('active');
                    const months = parseInt(this.getAttribute('data-range'));
                    createChart(months);
                });
            });
        });