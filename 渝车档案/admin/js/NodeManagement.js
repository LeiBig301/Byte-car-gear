       // 节点数据
        const nodesData = [
            {
                id: "N-001",
                name: "重庆主节点",
                type: "validator",
                typeLabel: "验证节点",
                status: "online",
                statusLabel: "在线",
                ip: "192.168.1.101",
                location: "重庆",
                blockHeight: "124,587",
                syncStatus: "100%",
                cpu: 32,
                memory: 48,
                network: 45,
                description: "主验证节点，负责新区块验证和共识",
                lastSeen: "2分钟前",
                version: "v2.1.3",
                peers: 12,
                uptime: "99.8%",
                addedDate: "2023-08-15"
            },
            {
                id: "N-002",
                name: "北京验证节点",
                type: "validator",
                typeLabel: "验证节点",
                status: "online",
                statusLabel: "在线",
                ip: "192.168.1.102",
                location: "北京",
                blockHeight: "124,587",
                syncStatus: "100%",
                cpu: 41,
                memory: 52,
                network: 38,
                description: "备用验证节点，提高网络容错性",
                lastSeen: "5分钟前",
                version: "v2.1.2",
                peers: 10,
                uptime: "99.5%",
                addedDate: "2023-09-10"
            },
            {
                id: "N-003",
                name: "上海归档节点",
                type: "archive",
                typeLabel: "归档节点",
                status: "offline",
                statusLabel: "离线",
                ip: "192.168.1.103",
                location: "上海",
                blockHeight: "124,120",
                syncStatus: "98%",
                cpu: 0,
                memory: 0,
                network: 0,
                description: "存储完整区块链历史数据",
                lastSeen: "2小时前",
                version: "v2.0.9",
                peers: 0,
                uptime: "92.3%",
                addedDate: "2023-07-22"
            },
            {
                id: "N-004",
                name: "广州全节点",
                type: "full",
                typeLabel: "全节点",
                status: "online",
                statusLabel: "在线",
                ip: "192.168.1.104",
                location: "广州",
                blockHeight: "124,587",
                syncStatus: "100%",
                cpu: 28,
                memory: 41,
                network: 32,
                description: "完整区块链数据节点",
                lastSeen: "3分钟前",
                version: "v2.1.1",
                peers: 8,
                uptime: "99.2%",
                addedDate: "2023-10-05"
            },
            {
                id: "N-005",
                name: "成都轻节点",
                type: "light",
                typeLabel: "轻节点",
                status: "online",
                statusLabel: "在线",
                ip: "192.168.1.105",
                location: "成都",
                blockHeight: "124,587",
                syncStatus: "100%",
                cpu: 22,
                memory: 35,
                network: 28,
                description: "轻量级客户端节点",
                lastSeen: "1分钟前",
                version: "v2.1.3",
                peers: 6,
                uptime: "99.9%",
                addedDate: "2023-11-12"
            },
            {
                id: "N-006",
                name: "深圳网关节点",
                type: "gateway",
                typeLabel: "网关节点",
                status: "online",
                statusLabel: "在线",
                ip: "192.168.1.106",
                location: "深圳",
                blockHeight: "124,587",
                syncStatus: "100%",
                cpu: 51,
                memory: 62,
                network: 78,
                description: "网络入口节点，处理外部请求",
                lastSeen: "10秒前",
                version: "v2.1.3",
                peers: 15,
                uptime: "99.7%",
                addedDate: "2023-08-30"
            },
            {
                id: "N-007",
                name: "武汉全节点",
                type: "full",
                typeLabel: "全节点",
                status: "warning",
                statusLabel: "警告",
                ip: "192.168.1.107",
                location: "武汉",
                blockHeight: "124,512",
                syncStatus: "87%",
                cpu: 78,
                memory: 82,
                network: 45,
                description: "高负载全节点，需要监控",
                lastSeen: "15分钟前",
                version: "v2.0.8",
                peers: 7,
                uptime: "94.1%",
                addedDate: "2023-09-18"
            },
            {
                id: "N-008",
                name: "西安验证节点",
                type: "validator",
                typeLabel: "验证节点",
                status: "online",
                statusLabel: "在线",
                ip: "192.168.1.108",
                location: "西安",
                blockHeight: "124,587",
                syncStatus: "100%",
                cpu: 36,
                memory: 47,
                network: 41,
                description: "西部区域验证节点",
                lastSeen: "8分钟前",
                version: "v2.1.2",
                peers: 9,
                uptime: "98.9%",
                addedDate: "2023-10-22"
            },
            {
                id: "N-009",
                name: "杭州归档节点",
                type: "archive",
                typeLabel: "归档节点",
                status: "online",
                statusLabel: "在线",
                ip: "192.168.1.109",
                location: "杭州",
                blockHeight: "124,587",
                syncStatus: "100%",
                cpu: 45,
                memory: 68,
                network: 32,
                description: "存储完整历史数据，用于审计",
                lastSeen: "20分钟前",
                version: "v2.1.0",
                peers: 5,
                uptime: "97.5%",
                addedDate: "2023-07-05"
            },
            {
                id: "N-010",
                name: "南京轻节点",
                type: "light",
                typeLabel: "轻节点",
                status: "offline",
                statusLabel: "离线",
                ip: "192.168.1.110",
                location: "南京",
                blockHeight: "124,320",
                syncStatus: "92%",
                cpu: 0,
                memory: 0,
                network: 0,
                description: "移动端轻节点",
                lastSeen: "45分钟前",
                version: "v2.0.7",
                peers: 0,
                uptime: "88.7%",
                addedDate: "2023-11-05"
            }
        ];
        
        // 渲染节点表格
        function renderNodesTable(nodes, page = 1, pageSize = 10) {
            const tbody = document.getElementById('nodesTableBody');
            tbody.innerHTML = '';
            
            // 计算分页
            const startIndex = (page - 1) * pageSize;
            const endIndex = Math.min(startIndex + pageSize, nodes.length);
            const pageNodes = nodes.slice(startIndex, endIndex);
            
            // 更新分页信息
            document.getElementById('nodesStart').textContent = startIndex + 1;
            document.getElementById('nodesEnd').textContent = endIndex;
            document.getElementById('nodesTotal').textContent = nodes.length;
            
            // 渲染节点行
            pageNodes.forEach((node, index) => {
                const row = document.createElement('tr');
                
                // 获取状态指示器
                let statusClass = 'node-status-offline';
                let statusBadgeClass = 'bg-secondary';
                if (node.status === 'online') {
                    statusClass = 'node-status-online';
                    statusBadgeClass = 'bg-success';
                } else if (node.status === 'warning') {
                    statusClass = 'node-status-warning';
                    statusBadgeClass = 'bg-warning';
                }
                
                // 获取类型徽章颜色
                let typeBadgeClass = 'bg-secondary';
                if (node.type === 'validator') typeBadgeClass = 'bg-primary';
                if (node.type === 'full') typeBadgeClass = 'bg-info';
                if (node.type === 'light') typeBadgeClass = 'bg-success';
                if (node.type === 'archive') typeBadgeClass = 'bg-purple';
                if (node.type === 'gateway') typeBadgeClass = 'bg-indigo';
                
                row.innerHTML = `
                    <td>
                        <div class="form-check">
                            <input class="form-check-input node-checkbox" type="checkbox" value="${node.id}">
                        </div>
                    </td>
                    <td><strong>${node.id}</strong></td>
                    <td>${node.name}</td>
                    <td><span class="node-type-badge ${typeBadgeClass} text-white">${node.typeLabel}</span></td>
                    <td>
                        <div class="d-flex align-items-center">
                            <div class="node-status-indicator ${statusClass}"></div>
                            <span>${node.statusLabel}</span>
                        </div>
                    </td>
                    <td><code>${node.ip}</code></td>
                    <td>${node.location}</td>
                    <td>${node.blockHeight}</td>
                    <td>
                        <div class="d-flex align-items-center">
                            <div class="progress progress-thin flex-grow-1 me-2">
                                <div class="progress-bar ${node.syncStatus === '100%' ? 'bg-success' : 'bg-warning'}" 
                                     style="width: ${node.syncStatus}"></div>
                            </div>
                            <span>${node.syncStatus}</span>
                        </div>
                    </td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary action-btn view-node" data-id="${node.id}" title="查看">
                            <i class="bi bi-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-warning action-btn edit-node" data-id="${node.id}" title="编辑">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger action-btn delete-node" data-id="${node.id}" title="删除">
                            <i class="bi bi-trash"></i>
                        </button>
                    </td>
                `;
                
                tbody.appendChild(row);
            });
            
            // 渲染分页
            renderNodesPagination(nodes.length, page, pageSize);
            
            // 添加事件监听
            attachNodeEvents();
        }
        
        // 渲染节点卡片
        function renderNodeCards(nodes) {
            const container = document.getElementById('nodeCardsContainer');
            container.innerHTML = '';
            
            nodes.forEach(node => {
                // 获取状态类
                let statusClass = 'offline';
                let statusColorClass = 'bg-secondary';
                if (node.status === 'online') {
                    statusClass = 'online';
                    statusColorClass = 'bg-success';
                } else if (node.status === 'warning') {
                    statusClass = 'warning';
                    statusColorClass = 'bg-warning';
                }
                
                // 获取类型徽章颜色
                let typeBadgeClass = 'bg-secondary';
                if (node.type === 'validator') typeBadgeClass = 'bg-primary';
                if (node.type === 'full') typeBadgeClass = 'bg-info';
                if (node.type === 'light') typeBadgeClass = 'bg-success';
                if (node.type === 'archive') typeBadgeClass = 'bg-purple';
                
                const card = document.createElement('div');
                card.className = `node-card ${statusClass}`;
                card.innerHTML = `
                    <div class="d-flex justify-content-between align-items-start mb-3">
                        <div>
                            <h6 class="mb-1">${node.name}</h6>
                            <div class="d-flex align-items-center">
                                <div class="node-status-indicator ${node.status === 'online' ? 'node-status-online' : node.status === 'warning' ? 'node-status-warning' : 'node-status-offline'}"></div>
                                <small class="text-muted">${node.id}</small>
                                <span class="node-type-badge ${typeBadgeClass} text-white ms-2">${node.typeLabel}</span>
                            </div>
                        </div>
                        <div class="dropdown">
                            <button class="btn btn-sm btn-link text-dark" type="button" data-bs-toggle="dropdown">
                                <i class="bi bi-three-dots-vertical"></i>
                            </button>
                            <ul class="dropdown-menu dropdown-menu-end">
                                <li><a class="dropdown-item view-node-card" href="#" data-id="${node.id}"><i class="bi bi-eye me-2"></i>查看详情</a></li>
                                <li><a class="dropdown-item edit-node-card" href="#" data-id="${node.id}"><i class="bi bi-pencil me-2"></i>编辑节点</a></li>
                                <li><a class="dropdown-item restart-node-card" href="#" data-id="${node.id}"><i class="bi bi-arrow-clockwise me-2"></i>重启节点</a></li>
                                <li><hr class="dropdown-divider"></li>
                                <li><a class="dropdown-item delete-node-card text-danger" href="#" data-id="${node.id}"><i class="bi bi-trash me-2"></i>删除节点</a></li>
                            </ul>
                        </div>
                    </div>
                    
                    <div class="mb-3">
                        <div class="row">
                            <div class="col-6">
                                <small class="text-muted d-block">IP地址</small>
                                <code>${node.ip}</code>
                            </div>
                            <div class="col-6">
                                <small class="text-muted d-block">位置</small>
                                <span>${node.location}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="mb-3">
                        <small class="text-muted d-block">区块高度</small>
                        <h5 class="mb-0">${node.blockHeight}</h5>
                    </div>
                    
                    <div class="mb-3">
                        <div class="d-flex justify-content-between align-items-center mb-1">
                            <small class="text-muted">同步状态</small>
                            <small>${node.syncStatus}</small>
                        </div>
                        <div class="progress progress-thin">
                            <div class="progress-bar ${node.syncStatus === '100%' ? 'bg-success' : 'bg-warning'}" 
                                 style="width: ${node.syncStatus}"></div>
                        </div>
                    </div>
                    
                    <div class="row text-center">
                        <div class="col-4">
                            <small class="text-muted d-block">CPU</small>
                            <span class="${node.cpu > 70 ? 'text-warning' : 'text-success'}">${node.cpu}%</span>
                        </div>
                        <div class="col-4">
                            <small class="text-muted d-block">内存</small>
                            <span class="${node.memory > 70 ? 'text-warning' : 'text-success'}">${node.memory}%</span>
                        </div>
                        <div class="col-4">
                            <small class="text-muted d-block">网络</small>
                            <span>${node.network} Mbps</span>
                        </div>
                    </div>
                    
                    <div class="mt-3 pt-3 border-top">
                        <small class="text-muted">最后活动: ${node.lastSeen}</small>
                    </div>
                `;
                
                container.appendChild(card);
            });
            
            // 添加卡片事件监听
            attachNodeCardEvents();
        }
        
        // 渲染网络拓扑
        function renderNetworkTopology(nodes) {
            const container = document.getElementById('topologyContainer');
            container.innerHTML = '';
            
            // 创建拓扑图容器
            const topologyWrapper = document.createElement('div');
            topologyWrapper.style.position = 'relative';
            topologyWrapper.style.width = '100%';
            topologyWrapper.style.height = '100%';
            topologyWrapper.id = 'topologyWrapper';
            
            container.appendChild(topologyWrapper);
            
            const width = container.clientWidth;
            const height = container.clientHeight;
            
            // 计算节点位置 (圆形布局)
            const centerX = width / 2;
            const centerY = height / 2;
            const radius = Math.min(width, height) * 0.35;
            
            // 创建连接线
            const connections = [];
            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    // 随机创建连接，但确保每个节点至少有一个连接
                    if (Math.random() > 0.7 || (i === 0 && j < 5)) {
                        connections.push({ from: i, to: j });
                    }
                }
            }
            
            // 绘制连接线
            connections.forEach(conn => {
                const fromAngle = (conn.from / nodes.length) * 2 * Math.PI;
                const toAngle = (conn.to / nodes.length) * 2 * Math.PI;
                
                const fromX = centerX + radius * Math.cos(fromAngle);
                const fromY = centerY + radius * Math.sin(fromAngle);
                const toX = centerX + radius * Math.cos(toAngle);
                const toY = centerY + radius * Math.sin(toAngle);
                
                const connection = document.createElement('div');
                connection.className = 'topology-connection';
                connection.style.left = `${fromX}px`;
                connection.style.top = `${fromY}px`;
                connection.style.width = `${Math.sqrt(Math.pow(toX - fromX, 2) + Math.pow(toY - fromY, 2))}px`;
                connection.style.transform = `rotate(${Math.atan2(toY - fromY, toX - fromX)}rad)`;
                connection.style.transformOrigin = '0 0';
                
                topologyWrapper.appendChild(connection);
            });
            
            // 绘制节点
            nodes.forEach((node, index) => {
                const angle = (index / nodes.length) * 2 * Math.PI;
                const x = centerX + radius * Math.cos(angle);
                const y = centerY + radius * Math.sin(angle);
                
                const nodeElement = document.createElement('div');
                nodeElement.className = `topology-node ${node.status}`;
                nodeElement.style.left = `${x - 30}px`;
                nodeElement.style.top = `${y - 30}px`;
                nodeElement.setAttribute('data-id', node.id);
                nodeElement.setAttribute('data-index', index);
                nodeElement.innerHTML = `
                    <div class="text-center">
                        <div style="font-size: 12px;">${node.id}</div>
                        <div style="font-size: 10px; margin-top: 2px;">${node.location}</div>
                    </div>
                `;
                
                // 添加节点点击事件
                nodeElement.addEventListener('click', function() {
                    const nodeId = this.getAttribute('data-id');
                    showNodeDetail(nodeId);
                });
                
                // 添加鼠标悬停效果
                nodeElement.addEventListener('mouseenter', function() {
                    this.style.zIndex = '100';
                    this.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.3)';
                });
                
                nodeElement.addEventListener('mouseleave', function() {
                    this.style.zIndex = '2';
                    this.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.3)';
                });
                
                topologyWrapper.appendChild(nodeElement);
            });
            
            // 添加中心节点（主节点）
            const mainNode = document.createElement('div');
            mainNode.className = 'topology-node online pulse';
            mainNode.style.left = `${centerX - 40}px`;
            mainNode.style.top = `${centerY - 40}px`;
            mainNode.style.width = '80px';
            mainNode.style.height = '80px';
            mainNode.style.backgroundColor = '#1e3c72';
            mainNode.style.fontSize = '14px';
            mainNode.innerHTML = `
                <div class="text-center">
                    <div>主网络</div>
                    <div style="font-size: 10px; margin-top: 5px;">渝车链</div>
                </div>
            `;
            
            topologyWrapper.appendChild(mainNode);
        }
        
        // 渲染分页
        function renderNodesPagination(totalNodes, currentPage, pageSize) {
            const totalPages = Math.ceil(totalNodes / pageSize);
            const pagination = document.getElementById('nodesPagination');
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
                        renderNodesTable(filteredNodes, page, 10);
                    }
                });
            });
        }
        
        // 附加节点事件
        function attachNodeEvents() {
            // 查看节点
            document.querySelectorAll('.view-node').forEach(btn => {
                btn.addEventListener('click', function() {
                    const nodeId = this.getAttribute('data-id');
                    showNodeDetail(nodeId);
                });
            });
            
            // 编辑节点
            document.querySelectorAll('.edit-node').forEach(btn => {
                btn.addEventListener('click', function() {
                    const nodeId = this.getAttribute('data-id');
                    editNode(nodeId);
                });
            });
            
            // 删除节点
            document.querySelectorAll('.delete-node').forEach(btn => {
                btn.addEventListener('click', function() {
                    const nodeId = this.getAttribute('data-id');
                    deleteNode(nodeId);
                });
            });
            
            // 全选/取消全选
            document.getElementById('selectAllNodes').addEventListener('change', function() {
                const checkboxes = document.querySelectorAll('.node-checkbox');
                checkboxes.forEach(checkbox => {
                    checkbox.checked = this.checked;
                });
            });
        }
        
        // 附加节点卡片事件
        function attachNodeCardEvents() {
            // 查看节点详情（卡片）
            document.querySelectorAll('.view-node-card').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.preventDefault();
                    const nodeId = this.getAttribute('data-id');
                    showNodeDetail(nodeId);
                });
            });
            
            // 编辑节点（卡片）
            document.querySelectorAll('.edit-node-card').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.preventDefault();
                    const nodeId = this.getAttribute('data-id');
                    editNode(nodeId);
                });
            });
            
            // 重启节点（卡片）
            document.querySelectorAll('.restart-node-card').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.preventDefault();
                    const nodeId = this.getAttribute('data-id');
                    restartNode(nodeId);
                });
            });
            
            // 删除节点（卡片）
            document.querySelectorAll('.delete-node-card').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.preventDefault();
                    const nodeId = this.getAttribute('data-id');
                    deleteNode(nodeId);
                });
            });
        }
        
        // 显示节点详情
        function showNodeDetail(nodeId) {
            const node = nodesData.find(n => n.id === nodeId);
            if (!node) return;
            
            // 获取状态徽章颜色
            let statusBadgeClass = 'bg-secondary';
            if (node.status === 'online') statusBadgeClass = 'bg-success';
            if (node.status === 'warning') statusBadgeClass = 'bg-warning';
            
            // 获取类型徽章颜色
            let typeBadgeClass = 'bg-secondary';
            if (node.type === 'validator') typeBadgeClass = 'bg-primary';
            if (node.type === 'full') typeBadgeClass = 'bg-info';
            if (node.type === 'light') typeBadgeClass = 'bg-success';
            if (node.type === 'archive') typeBadgeClass = 'bg-purple';
            if (node.type === 'gateway') typeBadgeClass = 'bg-indigo';
            
            const detailContent = document.getElementById('nodeDetailContent');
            detailContent.innerHTML = `
                <div class="node-detail-card">
                    <div class="d-flex justify-content-between align-items-start mb-3">
                        <div>
                            <h5>${node.name} <span class="badge ${typeBadgeClass}">${node.typeLabel}</span></h5>
                            <div class="d-flex align-items-center">
                                <div class="node-status-indicator ${node.status === 'online' ? 'node-status-online' : node.status === 'warning' ? 'node-status-warning' : 'node-status-offline'}"></div>
                                <span class="badge ${statusBadgeClass} ms-2">${node.statusLabel}</span>
                                <span class="ms-2">ID: ${node.id}</span>
                            </div>
                        </div>
                        <div class="text-end">
                            <small class="text-muted">添加时间: ${node.addedDate}</small>
                        </div>
                    </div>
                    
                    <div class="row mb-4">
                        <div class="col-md-6">
                            <h6>基本信息</h6>
                            <table class="table table-sm">
                                <tr>
                                    <td width="40%"><strong>IP地址:</strong></td>
                                    <td><code>${node.ip}</code></td>
                                </tr>
                                <tr>
                                    <td><strong>地理位置:</strong></td>
                                    <td>${node.location}</td>
                                </tr>
                                <tr>
                                    <td><strong>节点版本:</strong></td>
                                    <td>${node.version}</td>
                                </tr>
                                <tr>
                                    <td><strong>上线时间:</strong></td>
                                    <td>${node.uptime}</td>
                                </tr>
                                <tr>
                                    <td><strong>对等节点:</strong></td>
                                    <td>${node.peers} 个</td>
                                </tr>
                            </table>
                        </div>
                        <div class="col-md-6">
                            <h6>区块链信息</h6>
                            <table class="table table-sm">
                                <tr>
                                    <td width="40%"><strong>区块高度:</strong></td>
                                    <td>${node.blockHeight}</td>
                                </tr>
                                <tr>
                                    <td><strong>同步状态:</strong></td>
                                    <td>
                                        <div class="d-flex align-items-center">
                                            <div class="progress progress-thin flex-grow-1 me-2">
                                                <div class="progress-bar ${node.syncStatus === '100%' ? 'bg-success' : 'bg-warning'}" 
                                                     style="width: ${node.syncStatus}"></div>
                                            </div>
                                            <span>${node.syncStatus}</span>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td><strong>最后活动:</strong></td>
                                    <td>${node.lastSeen}</td>
                                </tr>
                                <tr>
                                    <td><strong>节点哈希:</strong></td>
                                    <td><code class="text-truncate">0x8f4a32b...c3d2e1f</code></td>
                                </tr>
                            </table>
                        </div>
                    </div>
                    
                    <div class="mb-4">
                        <h6>性能指标</h6>
                        <div class="row">
                            <div class="col-md-3 text-center">
                                <div class="mb-2">
                                    <small class="text-muted">CPU使用率</small>
                                </div>
                                <div class="position-relative d-inline-block">
                                    <div class="progress rounded-circle" style="width: 60px; height: 60px;">
                                        <div class="progress-bar ${node.cpu > 70 ? 'bg-warning' : 'bg-success'}" 
                                             style="width: ${node.cpu}%"></div>
                                    </div>
                                    <div class="position-absolute top-50 start-50 translate-middle">
                                        <strong>${node.cpu}%</strong>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-3 text-center">
                                <div class="mb-2">
                                    <small class="text-muted">内存使用率</small>
                                </div>
                                <div class="position-relative d-inline-block">
                                    <div class="progress rounded-circle" style="width: 60px; height: 60px;">
                                        <div class="progress-bar ${node.memory > 70 ? 'bg-warning' : 'bg-info'}" 
                                             style="width: ${node.memory}%"></div>
                                    </div>
                                    <div class="position-absolute top-50 start-50 translate-middle">
                                        <strong>${node.memory}%</strong>
                                    </div>
                                </div>
                            </div>
                            <div class="col-md-3 text-center">
                                <div class="mb-2">
                                    <small class="text-muted">网络流量</small>
                                </div>
                                <div>
                                    <h4>${node.network} <small>Mbps</small></h4>
                                </div>
                            </div>
                            <div class="col-md-3 text-center">
                                <div class="mb-2">
                                    <small class="text-muted">健康度</small>
                                </div>
                                <div>
                                    ${node.status === 'online' ? 
                                        '<span class="badge bg-success">优秀</span>' : 
                                        node.status === 'warning' ? 
                                        '<span class="badge bg-warning">警告</span>' : 
                                        '<span class="badge bg-danger">离线</span>'}
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="mb-3">
                        <h6>节点描述</h6>
                        <p>${node.description}</p>
                    </div>
                    
                    <div class="alert alert-info">
                        <i class="bi bi-info-circle me-2"></i>
                        此节点是区块链网络的重要组成部分，负责${node.type === 'validator' ? '验证交易和创建新区块' : 
                        node.type === 'full' ? '存储完整的区块链数据' : 
                        node.type === 'light' ? '提供轻量级客户端服务' : 
                        node.type === 'archive' ? '存储完整的历史数据用于审计' : 
                        '处理网络请求和连接'}。
                    </div>
                </div>
            `;
            
            // 设置编辑和删除按钮的数据
            document.getElementById('editNodeBtn').setAttribute('data-id', nodeId);
            document.getElementById('deleteNodeBtn').setAttribute('data-id', nodeId);
            
            // 显示模态框
            const modal = new bootstrap.Modal(document.getElementById('nodeDetailModal'));
            modal.show();
        }
        
        // 编辑节点
        function editNode(nodeId) {
            const node = nodesData.find(n => n.id === nodeId);
            if (!node) return;
            
            // 在实际应用中，这里会打开编辑表单并加载节点数据
            alert(`编辑节点: ${nodeId}\n节点名称: ${node.name}\n在实际应用中，这里会打开编辑表单。`);
        }
        
        // 重启节点
        function restartNode(nodeId) {
            if (confirm(`确定要重启节点 ${nodeId} 吗？重启期间节点将暂时不可用。`)) {
                // 在实际应用中，这里会调用API重启节点
                alert(`节点 ${nodeId} 重启命令已发送。`);
            }
        }
        
        // 删除节点
        function deleteNode(nodeId) {
            if (confirm(`确定要删除节点 ${nodeId} 吗？此操作将从区块链网络中移除该节点。`)) {
                // 在实际应用中，这里会调用API删除节点
                alert(`节点 ${nodeId} 删除命令已发送。`);
                // 刷新节点列表
                filteredNodes = filteredNodes.filter(n => n.id !== nodeId);
                renderNodesTable(filteredNodes, 1, 10);
                renderNodeCards(filteredNodes);
                updateNodeStats();
            }
        }
        
        // 更新节点统计信息
        function updateNodeStats() {
            const totalNodes = nodesData.length;
            const onlineNodes = nodesData.filter(n => n.status === 'online').length;
            const offlineNodes = nodesData.filter(n => n.status === 'offline').length;
            const warningNodes = nodesData.filter(n => n.status === 'warning').length;
            
            document.getElementById('totalNodes').textContent = totalNodes;
            document.getElementById('onlineNodes').textContent = onlineNodes;
            document.getElementById('offlineNodes').textContent = offlineNodes;
            
            // 计算网络负载（平均CPU使用率）
            const avgCpu = nodesData.reduce((sum, node) => sum + node.cpu, 0) / totalNodes;
            document.getElementById('networkLoad').textContent = `${Math.round(avgCpu)}%`;
        }
        
        // 搜索节点
        function searchNodes(query) {
            if (!query.trim()) {
                return nodesData;
            }
            
            const lowerQuery = query.toLowerCase();
            return nodesData.filter(node => 
                node.id.toLowerCase().includes(lowerQuery) ||
                node.name.toLowerCase().includes(lowerQuery) ||
                node.ip.toLowerCase().includes(lowerQuery) ||
                node.location.toLowerCase().includes(lowerQuery) ||
                node.typeLabel.toLowerCase().includes(lowerQuery)
            );
        }
        
        // 筛选节点
        function filterNodes(filterType) {
            if (filterType === 'all') {
                return nodesData;
            }
            
            if (['online', 'offline', 'warning'].includes(filterType)) {
                return nodesData.filter(node => node.status === filterType);
            }
            
            if (['validator', 'full', 'light', 'archive'].includes(filterType)) {
                return nodesData.filter(node => node.type === filterType);
            }
            
            return nodesData;
        }
        
        // 初始化
        let filteredNodes = nodesData;
        
        document.addEventListener('DOMContentLoaded', function() {
            // 渲染节点表格
            renderNodesTable(filteredNodes, 1, 10);
            
            // 渲染节点卡片
            renderNodeCards(filteredNodes);
            
            // 渲染网络拓扑
            setTimeout(() => {
                renderNetworkTopology(filteredNodes);
            }, 500);
            
            // 更新统计信息
            updateNodeStats();
            
            // 表单提交处理
            document.getElementById('addNodeForm').addEventListener('submit', function(e) {
                e.preventDefault();
                
                // 获取表单数据
                const nodeName = document.getElementById('nodeName').value;
                const nodeType = document.getElementById('nodeType').value;
                const nodeIP = document.getElementById('nodeIP').value;
                const nodePort = document.getElementById('nodePort').value;
                
                if (!nodeName || !nodeType || !nodeIP || !nodePort) {
                    alert('请填写所有必填字段！');
                    return;
                }
                
                // 在实际应用中，这里会调用API添加节点
                alert('节点添加成功！新节点正在初始化中...');
                
                // 关闭模态框
                const modal = bootstrap.Modal.getInstance(document.getElementById('addNodeModal'));
                modal.hide();
                
                // 重置表单
                this.reset();
                
                // 刷新节点列表
                // 在实际应用中，这里会重新从服务器获取数据
            });
            
            // 搜索功能
            document.getElementById('searchBtn').addEventListener('click', function() {
                const query = document.getElementById('nodeSearch').value;
                filteredNodes = searchNodes(query);
                renderNodesTable(filteredNodes, 1, 10);
                renderNodeCards(filteredNodes);
            });
            
            document.getElementById('nodeSearch').addEventListener('keyup', function(e) {
                if (e.key === 'Enter') {
                    const query = this.value;
                    filteredNodes = searchNodes(query);
                    renderNodesTable(filteredNodes, 1, 10);
                    renderNodeCards(filteredNodes);
                }
            });
            
            // 筛选功能
            document.querySelectorAll('.filter-option').forEach(option => {
                option.addEventListener('click', function(e) {
                    e.preventDefault();
                    const filterType = this.getAttribute('data-filter');
                    filteredNodes = filterNodes(filterType);
                    renderNodesTable(filteredNodes, 1, 10);
                    renderNodeCards(filteredNodes);
                    
                    // 更新按钮文本
                    document.querySelector('.btn-light.dropdown-toggle').innerHTML = 
                        `<i class="bi bi-filter"></i> ${this.textContent}`;
                });
            });
            
            // 刷新节点
            document.getElementById('refreshNodes').addEventListener('click', function() {
                // 在实际应用中，这里会重新从服务器获取数据
                filteredNodes = nodesData;
                renderNodesTable(filteredNodes, 1, 10);
                renderNodeCards(filteredNodes);
                updateNodeStats();
                alert('节点列表已刷新！');
            });
            
            // 标签页切换时重新渲染拓扑图
            document.getElementById('topology-tab').addEventListener('click', function() {
                setTimeout(() => {
                    renderNetworkTopology(filteredNodes);
                }, 300);
            });
            
            // 拓扑图控制按钮
            document.getElementById('autoLayoutBtn').addEventListener('click', function() {
                renderNetworkTopology(filteredNodes);
                alert('网络拓扑已自动重新布局。');
            });
            
            document.getElementById('resetViewBtn').addEventListener('click', function() {
                renderNetworkTopology(filteredNodes);
                alert('视图已重置。');
            });
            
            document.getElementById('fullscreenBtn').addEventListener('click', function() {
                const container = document.getElementById('topologyContainer');
                if (!document.fullscreenElement) {
                    container.requestFullscreen().catch(err => {
                        alert(`全屏请求失败: ${err.message}`);
                    });
                } else {
                    document.exitFullscreen();
                }
            });
            
            // 视图模式切换
            document.getElementById('viewDetailed').addEventListener('change', function() {
                if (this.checked) {
                    document.getElementById('nodeCardsContainer').classList.add('detailed-view');
                }
            });
            
            document.getElementById('viewCompact').addEventListener('change', function() {
                if (this.checked) {
                    document.getElementById('nodeCardsContainer').classList.remove('detailed-view');
                }
            });
            
            // 编辑节点按钮（在详情模态框中）
            document.getElementById('editNodeBtn').addEventListener('click', function() {
                const nodeId = this.getAttribute('data-id');
                editNode(nodeId);
                
                // 关闭详情模态框
                const modal = bootstrap.Modal.getInstance(document.getElementById('nodeDetailModal'));
                modal.hide();
            });
            
            // 删除节点按钮（在详情模态框中）
            document.getElementById('deleteNodeBtn').addEventListener('click', function() {
                const nodeId = this.getAttribute('data-id');
                deleteNode(nodeId);
                
                // 关闭详情模态框
                const modal = bootstrap.Modal.getInstance(document.getElementById('nodeDetailModal'));
                modal.hide();
            });
            
            // 时间范围选择
            document.getElementById('timeRangeSelect').addEventListener('change', function() {
                alert(`时间范围已切换为: ${this.options[this.selectedIndex].text}`);
                // 在实际应用中，这里会重新获取对应时间范围的性能数据
            });
        });