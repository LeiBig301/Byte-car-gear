        // 记录数据
        const recordsData = [
            {
                id: "R20231128001",
                vehicle: "丰田凯美瑞 2020款",
                vin: "JTDBU4E30L0012345",
                type: "维修",
                date: "2023-11-28",
                mileage: "58,500 km",
                cost: "1,850.00",
                status: "已审核",
                description: "更换刹车片、刹车盘，检查刹车油",
                location: "重庆丰田4S店",
                operator: "李师傅",
                attachments: 2
            },
            {
                id: "M20231127005",
                vehicle: "宝马3系 2021款",
                vin: "LBV5S3108MSC12345",
                type: "保养",
                date: "2023-11-27",
                mileage: "32,800 km",
                cost: "2,300.00",
                status: "已审核",
                description: "常规保养：更换机油、机滤、空滤，检查轮胎",
                location: "重庆宝马4S店",
                operator: "王师傅",
                attachments: 3
            },
            {
                id: "A20231125003",
                vehicle: "奥迪A6L 2019款",
                vin: "LFV3A28WXK3012345",
                type: "事故",
                date: "2023-11-25",
                mileage: "78,600 km",
                cost: "12,500.00",
                status: "待审核",
                description: "追尾事故，前保险杠、大灯损坏，需更换",
                location: "重庆江北区",
                operator: "交警大队",
                attachments: 5
            },
            {
                id: "T20231120001",
                vehicle: "本田雅阁 2018款",
                vin: "LVHCV2763K5123456",
                type: "过户",
                date: "2023-11-20",
                mileage: "103,200 km",
                cost: "500.00",
                status: "已审核",
                description: "车辆所有权转移，原车主：张三，新车主：李四",
                location: "重庆车管所",
                operator: "工作人员",
                attachments: 4
            },
            {
                id: "M20231115012",
                vehicle: "特斯拉 Model 3 2022款",
                vin: "5YJ3E1EAXNF123456",
                type: "保养",
                date: "2023-11-15",
                mileage: "15,800 km",
                cost: "800.00",
                status: "已审核",
                description: "电动车常规检查：电池健康度检查、系统升级",
                location: "重庆特斯拉服务中心",
                operator: "张师傅",
                attachments: 2
            },
            {
                id: "R20231110008",
                vehicle: "丰田凯美瑞 2020款",
                vin: "JTDBU4E30L0012345",
                type: "维修",
                date: "2023-11-10",
                mileage: "57,900 km",
                cost: "650.00",
                status: "已审核",
                description: "更换雨刮器，修复车窗升降故障",
                location: "重庆汽车维修中心",
                operator: "陈师傅",
                attachments: 1
            },
            {
                id: "I20231105004",
                vehicle: "宝马3系 2021款",
                vin: "LBV5S3108MSC12345",
                type: "检测",
                date: "2023-11-05",
                mileage: "32,100 km",
                cost: "300.00",
                status: "已归档",
                description: "年度车辆安全检测，各项指标合格",
                location: "重庆车辆检测站",
                operator: "检测员",
                attachments: 3
            },
            {
                id: "A20231028002",
                vehicle: "奥迪A6L 2019款",
                vin: "LFV3A28WXK3012345",
                type: "事故",
                date: "2023-10-28",
                mileage: "77,800 km",
                cost: "8,200.00",
                status: "已审核",
                description: "侧面刮擦，车门修复，喷漆",
                location: "重庆南岸区",
                operator: "保险理赔员",
                attachments: 4
            },
            {
                id: "M20231020015",
                vehicle: "本田雅阁 2018款",
                vin: "LVHCV2763K5123456",
                type: "保养",
                date: "2023-10-20",
                mileage: "101,500 km",
                cost: "1,200.00",
                status: "已审核",
                description: "更换变速箱油、刹车油，四轮定位",
                location: "重庆本田4S店",
                operator: "赵师傅",
                attachments: 2
            },
            {
                id: "R20231015006",
                vehicle: "特斯拉 Model 3 2022款",
                vin: "5YJ3E1EAXNF123456",
                type: "维修",
                date: "2023-10-15",
                mileage: "14,200 km",
                cost: "1,500.00",
                status: "已审核",
                description: "更换轮胎（扎钉无法修复），动平衡",
                location: "重庆特斯拉服务中心",
                operator: "刘师傅",
                attachments: 3
            }
        ];
        
        // 初始化图表
        let recordTypeChart;
        
        function initChart() {
            const ctx = document.getElementById('recordTypeChart').getContext('2d');
            
            // 计算各类型记录数量
            const typeCounts = {
                maintenance: recordsData.filter(r => r.type === '保养').length,
                repair: recordsData.filter(r => r.type === '维修').length,
                accident: recordsData.filter(r => r.type === '事故').length,
                transfer: recordsData.filter(r => r.type === '过户').length,
                inspection: recordsData.filter(r => r.type === '检测').length,
                other: 0
            };
            
            recordTypeChart = new Chart(ctx, {
                type: 'doughnut',
                data: {
                    labels: ['保养记录', '维修记录', '事故记录', '过户记录', '检测记录', '其他'],
                    datasets: [{
                        data: [
                            typeCounts.maintenance,
                            typeCounts.repair,
                            typeCounts.accident,
                            typeCounts.transfer,
                            typeCounts.inspection,
                            typeCounts.other
                        ],
                        backgroundColor: [
                            '#198754', // 保养 - 绿色
                            '#ffc107', // 维修 - 黄色
                            '#dc3545', // 事故 - 红色
                            '#6c757d', // 过户 - 灰色
                            '#0dcaf0', // 检测 - 青色
                            '#adb5bd'  // 其他 - 浅灰
                        ],
                        borderWidth: 1,
                        hoverOffset: 15
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                padding: 20,
                                usePointStyle: true
                            }
                        },
                        tooltip: {
                            callbacks: {
                                label: function(context) {
                                    const label = context.label || '';
                                    const value = context.raw || 0;
                                    const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                    const percentage = Math.round((value / total) * 100);
                                    return `${label}: ${value} 条 (${percentage}%)`;
                                }
                            }
                        }
                    }
                }
            });
        }
        
        // 渲染记录表格
        function renderRecordsTable(records, page = 1, pageSize = 10) {
            const tbody = document.getElementById('allRecordsBody');
            tbody.innerHTML = '';
            
            // 计算分页
            const startIndex = (page - 1) * pageSize;
            const endIndex = Math.min(startIndex + pageSize, records.length);
            const pageRecords = records.slice(startIndex, endIndex);
            
            // 更新分页信息
            document.getElementById('recordsStart').textContent = startIndex + 1;
            document.getElementById('recordsEnd').textContent = endIndex;
            document.getElementById('recordsTotal').textContent = records.length;
            
            // 渲染记录行
            pageRecords.forEach((record, index) => {
                const row = document.createElement('tr');
                
                // 获取状态徽章颜色
                let statusClass = 'bg-secondary';
                if (record.status === '已审核') statusClass = 'bg-success';
                if (record.status === '待审核') statusClass = 'bg-warning';
                if (record.status === '已归档') statusClass = 'bg-info';
                
                // 获取类型徽章颜色
                let typeClass = 'bg-secondary';
                if (record.type === '保养') typeClass = 'bg-success';
                if (record.type === '维修') typeClass = 'bg-warning';
                if (record.type === '事故') typeClass = 'bg-danger';
                if (record.type === '过户') typeClass = 'bg-info';
                if (record.type === '检测') typeClass = 'bg-primary';
                
                row.innerHTML = `
                    <td>
                        <div class="form-check">
                            <input class="form-check-input record-checkbox" type="checkbox" value="${record.id}">
                        </div>
                    </td>
                    <td><strong>${record.id}</strong></td>
                    <td>
                        <div>
                            <div class="fw-medium">${record.vehicle}</div>
                            <small class="text-muted">${record.vin}</small>
                        </div>
                    </td>
                    <td><span class="record-type-badge ${typeClass} text-white">${record.type}记录</span></td>
                    <td>${record.date}</td>
                    <td>${record.mileage}</td>
                    <td>${record.cost}</td>
                    <td><span class="status-badge ${statusClass} text-white">${record.status}</span></td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary action-btn view-record" data-id="${record.id}" title="查看">
                            <i class="bi bi-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-warning action-btn edit-record" data-id="${record.id}" title="编辑">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger action-btn delete-record" data-id="${record.id}" title="删除">
                            <i class="bi bi-trash"></i>
                        </button>
                    </td>
                `;
                
                tbody.appendChild(row);
            });
            
            // 渲染分页
            renderPagination(records.length, page, pageSize);
            
            // 添加事件监听
            attachRecordEvents();
        }
        
        // 渲染分页
        function renderPagination(totalRecords, currentPage, pageSize) {
            const totalPages = Math.ceil(totalRecords / pageSize);
            const pagination = document.getElementById('recordsPagination');
            pagination.innerHTML = '';
            
            // 上一页按钮
            const prevItem = document.createElement('li');
            prevItem.className = `page-item ${currentPage === 1 ? 'disabled' : ''}`;
            prevItem.innerHTML = `<a class="page-link" href="#" data-page="${currentPage - 1}">上一页</a>`;
            pagination.appendChild(prevItem);
            
            // 页码按钮
            const maxVisiblePages = 5;
            let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
            let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
            
            if (endPage - startPage + 1 < maxVisiblePages) {
                startPage = Math.max(1, endPage - maxVisiblePages + 1);
            }
            
            for (let i = startPage; i <= endPage; i++) {
                const pageItem = document.createElement('li');
                pageItem.className = `page-item ${i === currentPage ? 'active' : ''}`;
                pageItem.innerHTML = `<a class="page-link" href="#" data-page="${i}">${i}</a>`;
                pagination.appendChild(pageItem);
            }
            
            // 下一页按钮
            const nextItem = document.createElement('li');
            nextItem.className = `page-item ${currentPage === totalPages ? 'disabled' : ''}`;
            nextItem.innerHTML = `<a class="page-link" href="#" data-page="${currentPage + 1}">下一页</a>`;
            pagination.appendChild(nextItem);
            
            // 添加分页点击事件
            pagination.querySelectorAll('.page-link').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const page = parseInt(this.getAttribute('data-page'));
                    if (page && page >= 1 && page <= totalPages && page !== currentPage) {
                        renderRecordsTable(filteredRecords, page, 10);
                    }
                });
            });
        }
        
        // 附加记录事件
        function attachRecordEvents() {
            // 查看记录
            document.querySelectorAll('.view-record').forEach(btn => {
                btn.addEventListener('click', function() {
                    const recordId = this.getAttribute('data-id');
                    showRecordDetail(recordId);
                });
            });
            
            // 编辑记录
            document.querySelectorAll('.edit-record').forEach(btn => {
                btn.addEventListener('click', function() {
                    const recordId = this.getAttribute('data-id');
                    editRecord(recordId);
                });
            });
            
            // 删除记录
            document.querySelectorAll('.delete-record').forEach(btn => {
                btn.addEventListener('click', function() {
                    const recordId = this.getAttribute('data-id');
                    deleteRecord(recordId);
                });
            });
            
            // 全选/取消全选
            document.getElementById('selectAllRecords').addEventListener('change', function() {
                const checkboxes = document.querySelectorAll('.record-checkbox');
                checkboxes.forEach(checkbox => {
                    checkbox.checked = this.checked;
                });
            });
        }
        
        // 显示记录详情
        function showRecordDetail(recordId) {
            const record = recordsData.find(r => r.id === recordId);
            if (!record) return;
            
            // 获取类型徽章颜色
            let typeClass = 'bg-secondary';
            if (record.type === '保养') typeClass = 'bg-success';
            if (record.type === '维修') typeClass = 'bg-warning';
            if (record.type === '事故') typeClass = 'bg-danger';
            if (record.type === '过户') typeClass = 'bg-info';
            if (record.type === '检测') typeClass = 'bg-primary';
            
            // 获取状态徽章颜色
            let statusClass = 'bg-secondary';
            if (record.status === '已审核') statusClass = 'bg-success';
            if (record.status === '待审核') statusClass = 'bg-warning';
            if (record.status === '已归档') statusClass = 'bg-info';
            
            const detailContent = document.getElementById('recordDetailContent');
            detailContent.innerHTML = `
                <div class="record-detail-card">
                    <div class="d-flex justify-content-between align-items-start mb-3">
                        <div>
                            <h5>${record.id}</h5>
                            <span class="record-type-badge ${typeClass} text-white">${record.type}记录</span>
                            <span class="status-badge ${statusClass} text-white ms-2">${record.status}</span>
                        </div>
                        <div class="text-end">
                            <small class="text-muted">创建时间: ${record.date}</small>
                        </div>
                    </div>
                    
                    <div class="row mb-3">
                        <div class="col-md-6">
                            <h6>车辆信息</h6>
                            <p><strong>车型:</strong> ${record.vehicle}</p>
                            <p><strong>VIN码:</strong> <code>${record.vin}</code></p>
                        </div>
                        <div class="col-md-6">
                            <h6>记录详情</h6>
                            <p><strong>记录时间:</strong> ${record.date}</p>
                            <p><strong>记录时里程:</strong> ${record.mileage}</p>
                            <p><strong>费用:</strong> ¥${record.cost}</p>
                        </div>
                    </div>
                    
                    <div class="mb-3">
                        <h6>记录描述</h6>
                        <p>${record.description}</p>
                    </div>
                    
                    <div class="row mb-3">
                        <div class="col-md-6">
                            <h6>操作信息</h6>
                            <p><strong>操作地点:</strong> ${record.location}</p>
                            <p><strong>操作人员:</strong> ${record.operator}</p>
                        </div>
                        <div class="col-md-6">
                            <h6>附件信息</h6>
                            <p><strong>附件数量:</strong> ${record.attachments} 个</p>
                            <div class="mt-2">
                                <button class="btn btn-sm btn-outline-primary">
                                    <i class="bi bi-paperclip me-1"></i> 查看附件
                                </button>
                                <button class="btn btn-sm btn-outline-secondary ms-2">
                                    <i class="bi bi-download me-1"></i> 下载全部
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <div class="alert alert-info">
                        <i class="bi bi-info-circle me-2"></i>
                        此记录已上链保存，区块链哈希: <code>0x8f4a...c3d2</code>，确保记录不可篡改。
                    </div>
                </div>
            `;
            
            // 设置编辑和删除按钮的数据
            document.getElementById('editRecordBtn').setAttribute('data-id', recordId);
            document.getElementById('deleteRecordBtn').setAttribute('data-id', recordId);
            
            // 显示模态框
            const modal = new bootstrap.Modal(document.getElementById('recordDetailModal'));
            modal.show();
        }
        
        // 编辑记录
        function editRecord(recordId) {
            alert(`编辑记录: ${recordId}\n在实际应用中，这里会打开编辑表单。`);
            // 在实际应用中，这里会打开编辑表单并加载记录数据
        }
        
        // 删除记录
        function deleteRecord(recordId) {
            if (confirm(`确定要删除记录 ${recordId} 吗？此操作不可撤销。`)) {
                // 在实际应用中，这里会调用API删除记录
                alert(`记录 ${recordId} 已删除。`);
                // 刷新记录列表
                filteredRecords = filteredRecords.filter(r => r.id !== recordId);
                renderRecordsTable(filteredRecords, 1, 10);
                updateStats();
            }
        }
        
        // 更新统计信息
        function updateStats() {
            document.getElementById('totalRecords').textContent = recordsData.length;
            document.getElementById('maintenanceCount').textContent = recordsData.filter(r => r.type === '保养').length;
            document.getElementById('repairCount').textContent = recordsData.filter(r => r.type === '维修').length;
            document.getElementById('pendingCount').textContent = recordsData.filter(r => r.status === '待审核').length;
        }
        
        // 搜索记录
        function searchRecords(query) {
            if (!query.trim()) {
                return recordsData;
            }
            
            const lowerQuery = query.toLowerCase();
            return recordsData.filter(record => 
                record.id.toLowerCase().includes(lowerQuery) ||
                record.vin.toLowerCase().includes(lowerQuery) ||
                record.vehicle.toLowerCase().includes(lowerQuery) ||
                record.description.toLowerCase().includes(lowerQuery) ||
                record.type.toLowerCase().includes(lowerQuery)
            );
        }
        
        // 筛选记录
        function filterRecords(type) {
            if (type === 'all') {
                return recordsData;
            }
            
            const typeMap = {
                'maintenance': '保养',
                'repair': '维修',
                'accident': '事故',
                'transfer': '过户'
            };
            
            return recordsData.filter(record => record.type === typeMap[type]);
        }
        
        // 初始化
        let filteredRecords = recordsData;
        
        document.addEventListener('DOMContentLoaded', function() {
            // 初始化图表
            initChart();
            
            // 渲染记录表格
            renderRecordsTable(filteredRecords, 1, 10);
            
            // 更新统计信息
            updateStats();
            
            // 表单提交处理
            document.getElementById('addRecordForm').addEventListener('submit', function(e) {
                e.preventDefault();
                
                // 获取表单数据
                const recordType = document.getElementById('recordType').value;
                const vehicleSelect = document.getElementById('vehicleSelect').value;
                const recordDate = document.getElementById('recordDate').value;
                const description = document.getElementById('recordDescription').value;
                
                if (!recordType || !vehicleSelect || !recordDate || !description) {
                    alert('请填写所有必填字段！');
                    return;
                }
                
                // 在实际应用中，这里会调用API提交数据
                alert('记录提交成功！');
                
                // 关闭模态框
                const modal = bootstrap.Modal.getInstance(document.getElementById('addRecordModal'));
                modal.hide();
                
                // 重置表单
                this.reset();
                
                // 刷新记录列表
                // 在实际应用中，这里会重新从服务器获取数据
            });
            
            // 搜索功能
            document.getElementById('searchBtn').addEventListener('click', function() {
                const query = document.getElementById('recordSearch').value;
                filteredRecords = searchRecords(query);
                renderRecordsTable(filteredRecords, 1, 10);
            });
            
            document.getElementById('recordSearch').addEventListener('keyup', function(e) {
                if (e.key === 'Enter') {
                    const query = this.value;
                    filteredRecords = searchRecords(query);
                    renderRecordsTable(filteredRecords, 1, 10);
                }
            });
            
            // 筛选功能
            document.querySelectorAll('.filter-option').forEach(option => {
                option.addEventListener('click', function(e) {
                    e.preventDefault();
                    const filterType = this.getAttribute('data-filter');
                    filteredRecords = filterRecords(filterType);
                    renderRecordsTable(filteredRecords, 1, 10);
                    
                    // 更新按钮文本
                    document.querySelector('.btn-light.dropdown-toggle').innerHTML = 
                        `<i class="bi bi-filter"></i> ${this.textContent}`;
                });
            });
            
            // 清除筛选
            document.getElementById('clearFilter').addEventListener('click', function(e) {
                e.preventDefault();
                filteredRecords = recordsData;
                renderRecordsTable(filteredRecords, 1, 10);
                
                // 重置按钮文本
                document.querySelector('.btn-light.dropdown-toggle').innerHTML = 
                    `<i class="bi bi-filter"></i> 筛选`;
            });
            
            // 导出记录
            document.getElementById('exportRecordsBtn').addEventListener('click', function() {
                alert('记录导出功能将在实际应用中实现。');
            });
            
            // 打印记录
            document.getElementById('printRecordsBtn').addEventListener('click', function() {
                window.print();
            });
            
            // 批量更新
            document.getElementById('bulkUpdateBtn').addEventListener('click', function() {
                const checkedRecords = Array.from(document.querySelectorAll('.record-checkbox:checked'))
                    .map(cb => cb.value);
                
                if (checkedRecords.length === 0) {
                    alert('请先选择要操作的记录。');
                    return;
                }
                
                alert(`批量操作 ${checkedRecords.length} 条记录\n在实际应用中，这里会打开批量操作界面。`);
            });
            
            // 刷新记录
            document.getElementById('refreshRecords').addEventListener('click', function() {
                // 在实际应用中，这里会重新从服务器获取数据
                filteredRecords = recordsData;
                renderRecordsTable(filteredRecords, 1, 10);
                updateStats();
                alert('记录列表已刷新！');
            });
            
            // 排序记录
            document.getElementById('sortRecords').addEventListener('change', function() {
                const sortBy = this.value;
                
                if (sortBy === 'newest') {
                    filteredRecords.sort((a, b) => new Date(b.date) - new Date(a.date));
                } else if (sortBy === 'oldest') {
                    filteredRecords.sort((a, b) => new Date(a.date) - new Date(b.date));
                } else if (sortBy === 'type') {
                    filteredRecords.sort((a, b) => a.type.localeCompare(b.type));
                }
                
                renderRecordsTable(filteredRecords, 1, 10);
            });
            
            // 编辑记录按钮（在详情模态框中）
            document.getElementById('editRecordBtn').addEventListener('click', function() {
                const recordId = this.getAttribute('data-id');
                editRecord(recordId);
                
                // 关闭详情模态框
                const modal = bootstrap.Modal.getInstance(document.getElementById('recordDetailModal'));
                modal.hide();
            });
            
            // 删除记录按钮（在详情模态框中）
            document.getElementById('deleteRecordBtn').addEventListener('click', function() {
                const recordId = this.getAttribute('data-id');
                deleteRecord(recordId);
                
                // 关闭详情模态框
                const modal = bootstrap.Modal.getInstance(document.getElementById('recordDetailModal'));
                modal.hide();
            });
            
            // 设置默认日期为今天
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('recordDate').value = today;
        });