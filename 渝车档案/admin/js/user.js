        // 用户数据
        const usersData = [
            {
                id: "U-001",
                username: "zhangsan",
                fullName: "张三",
                email: "zhangsan@example.com",
                phone: "13800138001",
                role: "admin",
                roleLabel: "管理员",
                status: "active",
                statusLabel: "活跃",
                department: "信息技术部",
                avatar: "https://ui-avatars.com/api/?name=张三&background=0d6efd&color=fff",
                registeredDate: "2023-01-15",
                lastLogin: "2025-11-28 14:30:22",
                loginCount: 142,
                description: "系统管理员，负责用户管理和系统维护"
            },
            {
                id: "U-002",
                username: "lisi",
                fullName: "李四",
                email: "lisi@example.com",
                phone: "13800138002",
                role: "editor",
                roleLabel: "编辑",
                status: "active",
                statusLabel: "活跃",
                department: "销售部",
                avatar: "https://ui-avatars.com/api/?name=李四&background=198754&color=fff",
                registeredDate: "2023-02-10",
                lastLogin: "2025-11-28 14:25:15",
                loginCount: 128,
                description: "销售部主管，负责车辆信息管理"
            },
            {
                id: "U-003",
                username: "wangwu",
                fullName: "王五",
                email: "wangwu@example.com",
                phone: "13800138003",
                role: "editor",
                roleLabel: "编辑",
                status: "active",
                statusLabel: "活跃",
                department: "售后服务部",
                avatar: "https://ui-avatars.com/api/?name=王五&background=ffc107&color=000",
                registeredDate: "2023-03-05",
                lastLogin: "2025-11-28 14:18:33",
                loginCount: 98,
                description: "售后工程师，负责维修记录管理"
            },
            {
                id: "U-004",
                username: "zhaoliu",
                fullName: "赵六",
                email: "zhaoliu@example.com",
                phone: "13800138004",
                role: "viewer",
                roleLabel: "查看者",
                status: "active",
                statusLabel: "活跃",
                department: "财务部",
                avatar: "https://ui-avatars.com/api/?name=赵六&background=dc3545&color=fff",
                registeredDate: "2023-04-12",
                lastLogin: "2025-11-28 14:10:05",
                loginCount: 115,
                description: "财务审计员，负责数据审计和报表"
            },
            {
                id: "U-005",
                username: "sunqi",
                fullName: "孙七",
                email: "sunqi@example.com",
                phone: "13800138005",
                role: "user",
                roleLabel: "普通用户",
                status: "active",
                statusLabel: "活跃",
                department: "销售部",
                avatar: "https://ui-avatars.com/api/?name=孙七&background=6c757d&color=fff",
                registeredDate: "2023-05-18",
                lastLogin: "2025-11-28 13:55:42",
                loginCount: 76,
                description: "销售代表，查看车辆信息"
            },
            {
                id: "U-006",
                username: "zhouba",
                fullName: "周八",
                email: "zhouba@example.com",
                phone: "13800138006",
                role: "user",
                roleLabel: "普通用户",
                status: "inactive",
                statusLabel: "未激活",
                department: "",
                avatar: "https://ui-avatars.com/api/?name=周八&background=6c757d&color=fff",
                registeredDate: "2025-11-25",
                lastLogin: "从未登录",
                loginCount: 0,
                description: "新注册用户，尚未激活账户"
            },
            {
                id: "U-007",
                username: "wu九",
                fullName: "吴九",
                email: "wu九@example.com",
                phone: "13800138007",
                role: "user",
                roleLabel: "普通用户",
                status: "locked",
                statusLabel: "锁定",
                department: "售后服务部",
                avatar: "https://ui-avatars.com/api/?name=吴九&background=6c757d&color=fff",
                registeredDate: "2023-08-30",
                lastLogin: "2025-11-27 09:15:33",
                loginCount: 45,
                description: "账户因多次密码错误被锁定"
            },
            {
                id: "U-008",
                username: "zhengshi",
                fullName: "郑十",
                email: "zhengshi@example.com",
                phone: "13800138008",
                role: "editor",
                roleLabel: "编辑",
                status: "active",
                statusLabel: "活跃",
                department: "信息技术部",
                avatar: "https://ui-avatars.com/api/?name=郑十&background=0dcaf0&color=fff",
                registeredDate: "2023-09-22",
                lastLogin: "2025-11-28 13:30:18",
                loginCount: 89,
                description: "IT支持工程师，负责系统维护"
            },
            {
                id: "U-009",
                username: "wangshiyi",
                fullName: "王十一",
                email: "wangshiyi@example.com",
                phone: "13800138009",
                role: "viewer",
                roleLabel: "查看者",
                status: "active",
                statusLabel: "活跃",
                department: "管理层",
                avatar: "https://ui-avatars.com/api/?name=王十一&background=0dcaf0&color=fff",
                registeredDate: "2023-10-15",
                lastLogin: "2025-11-28 12:45:27",
                loginCount: 52,
                description: "部门经理，查看业务数据"
            },
            {
                id: "U-010",
                username: "fengshier",
                fullName: "冯十二",
                email: "fengshier@example.com",
                phone: "13800138010",
                role: "user",
                roleLabel: "普通用户",
                status: "active",
                statusLabel: "活跃",
                department: "销售部",
                avatar: "https://ui-avatars.com/api/?name=冯十二&background=6c757d&color=fff",
                registeredDate: "2023-11-05",
                lastLogin: "2025-11-28 11:20:55",
                loginCount: 34,
                description: "销售专员，查看车辆信息"
            }
        ];
        
        // 渲染用户表格
        function renderUsersTable(users, page = 1, pageSize = 10) {
            const tbody = document.getElementById('usersTableBody');
            tbody.innerHTML = '';
            
            // 计算分页
            const startIndex = (page - 1) * pageSize;
            const endIndex = Math.min(startIndex + pageSize, users.length);
            const pageUsers = users.slice(startIndex, endIndex);
            
            // 更新分页信息
            document.getElementById('usersStart').textContent = startIndex + 1;
            document.getElementById('usersEnd').textContent = endIndex;
            document.getElementById('usersTotal').textContent = users.length;
            
            // 渲染用户行
            pageUsers.forEach((user, index) => {
                const row = document.createElement('tr');
                
                // 获取状态徽章颜色
                let statusClass = 'bg-secondary';
                if (user.status === 'active') statusClass = 'bg-success';
                if (user.status === 'inactive') statusClass = 'bg-warning';
                if (user.status === 'locked') statusClass = 'bg-danger';
                
                // 获取角色徽章颜色
                let roleClass = 'bg-secondary';
                if (user.role === 'admin') roleClass = 'bg-danger';
                if (user.role === 'editor') roleClass = 'bg-warning';
                if (user.role === 'viewer') roleClass = 'bg-info';
                if (user.role === 'user') roleClass = 'bg-secondary';
                
                row.innerHTML = `
                    <td>
                        <div class="form-check">
                            <input class="form-check-input user-checkbox" type="checkbox" value="${user.id}">
                        </div>
                    </td>
                    <td>
                        <div class="d-flex align-items-center">
                            <img src="${user.avatar}" class="user-avatar me-3">
                            <div>
                                <div class="fw-medium">${user.fullName}</div>
                                <small class="text-muted">${user.username}</small>
                            </div>
                        </div>
                    </td>
                    <td><span class="role-badge ${roleClass}">${user.roleLabel}</span></td>
                    <td><span class="status-badge ${statusClass}">${user.statusLabel}</span></td>
                    <td>${user.email}</td>
                    <td>${user.phone}</td>
                    <td>${user.registeredDate}</td>
                    <td>${user.lastLogin}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary action-btn view-user" data-id="${user.id}" title="查看">
                            <i class="bi bi-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-warning action-btn edit-user" data-id="${user.id}" title="编辑">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger action-btn delete-user" data-id="${user.id}" title="删除">
                            <i class="bi bi-trash"></i>
                        </button>
                    </td>
                `;
                
                tbody.appendChild(row);
            });
            
            // 渲染分页
            renderUsersPagination(users.length, page, pageSize);
            
            // 添加事件监听
            attachUserEvents();
        }
        
        // 渲染分页
        function renderUsersPagination(totalUsers, currentPage, pageSize) {
            const totalPages = Math.ceil(totalUsers / pageSize);
            const pagination = document.getElementById('usersPagination');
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
                        renderUsersTable(filteredUsers, page, 10);
                    }
                });
            });
        }
        
        // 附加用户事件
        function attachUserEvents() {
            // 查看用户
            document.querySelectorAll('.view-user').forEach(btn => {
                btn.addEventListener('click', function() {
                    const userId = this.getAttribute('data-id');
                    showUserDetail(userId);
                });
            });
            
            // 编辑用户
            document.querySelectorAll('.edit-user').forEach(btn => {
                btn.addEventListener('click', function() {
                    const userId = this.getAttribute('data-id');
                    editUser(userId);
                });
            });
            
            // 删除用户
            document.querySelectorAll('.delete-user').forEach(btn => {
                btn.addEventListener('click', function() {
                    const userId = this.getAttribute('data-id');
                    deleteUser(userId);
                });
            });
            
            // 全选/取消全选
            document.getElementById('selectAllUsers').addEventListener('change', function() {
                const checkboxes = document.querySelectorAll('.user-checkbox');
                checkboxes.forEach(checkbox => {
                    checkbox.checked = this.checked;
                });
            });
        }
        
        // 显示用户详情
        function showUserDetail(userId) {
            const user = usersData.find(u => u.id === userId);
            if (!user) return;
            
            // 获取状态徽章颜色
            let statusClass = 'bg-secondary';
            let statusText = user.statusLabel;
            if (user.status === 'active') {
                statusClass = 'bg-success';
                statusText = '活跃';
            } else if (user.status === 'inactive') {
                statusClass = 'bg-warning';
                statusText = '未激活';
            } else if (user.status === 'locked') {
                statusClass = 'bg-danger';
                statusText = '锁定';
            }
            
            // 获取角色徽章颜色
            let roleClass = 'bg-secondary';
            if (user.role === 'admin') roleClass = 'bg-danger';
            if (user.role === 'editor') roleClass = 'bg-warning';
            if (user.role === 'viewer') roleClass = 'bg-info';
            if (user.role === 'user') roleClass = 'bg-secondary';
            
            const detailContent = document.getElementById('userDetailContent');
            detailContent.innerHTML = `
                <div class="user-detail-card">
                    <div class="d-flex justify-content-between align-items-start mb-4">
                        <div class="d-flex align-items-center">
                            <img src="${user.avatar}" class="user-avatar-lg me-4">
                            <div>
                                <h4>${user.fullName}</h4>
                                <div class="d-flex align-items-center">
                                    <span class="role-badge ${roleClass} me-2">${user.roleLabel}</span>
                                    <span class="badge ${statusClass}">${statusText}</span>
                                </div>
                                <p class="text-muted mb-0 mt-2">${user.username} • ${user.department || '未分配部门'}</p>
                            </div>
                        </div>
                        <div class="text-end">
                            <small class="text-muted">用户ID: ${user.id}</small>
                        </div>
                    </div>
                    
                    <div class="row mb-4">
                        <div class="col-md-6">
                            <h6>基本信息</h6>
                            <table class="table table-sm">
                                <tr>
                                    <td width="40%"><strong>邮箱地址:</strong></td>
                                    <td>${user.email}</td>
                                </tr>
                                <tr>
                                    <td><strong>手机号:</strong></td>
                                    <td>${user.phone}</td>
                                </tr>
                                <tr>
                                    <td><strong>所属部门:</strong></td>
                                    <td>${user.department || '未分配'}</td>
                                </tr>
                                <tr>
                                    <td><strong>注册时间:</strong></td>
                                    <td>${user.registeredDate}</td>
                                </tr>
                            </table>
                        </div>
                        <div class="col-md-6">
                            <h6>登录信息</h6>
                            <table class="table table-sm">
                                <tr>
                                    <td width="40%"><strong>最后登录:</strong></td>
                                    <td>${user.lastLogin}</td>
                                </tr>
                                <tr>
                                    <td><strong>登录次数:</strong></td>
                                    <td>${user.loginCount} 次</td>
                                </tr>
                                <tr>
                                    <td><strong>账户状态:</strong></td>
                                    <td>
                                        <span class="badge ${statusClass}">${statusText}</span>
                                        ${user.status === 'locked' ? '<button class="btn btn-sm btn-outline-success ms-2">解锁账户</button>' : ''}
                                    </td>
                                </tr>
                                <tr>
                                    <td><strong>密码策略:</strong></td>
                                    <td>
                                        <div class="d-flex align-items-center">
                                            <div class="progress progress-thin flex-grow-1 me-2">
                                                <div class="progress-bar bg-success" style="width: 100%"></div>
                                            </div>
                                            <span>强密码</span>
                                        </div>
                                    </td>
                                </tr>
                            </table>
                        </div>
                    </div>
                    
                    <div class="mb-4">
                        <h6>用户描述</h6>
                        <p>${user.description}</p>
                    </div>
                    
                    <div class="mb-4">
                        <h6>权限概览</h6>
                        <div class="permission-card">
                            <div class="row">
                                <div class="col-md-6">
                                    <div class="permission-item">
                                        <input type="checkbox" class="permission-checkbox" id="perm-d1" ${user.role === 'admin' || user.role === 'editor' || user.role === 'viewer' ? 'checked' : ''} ${user.role === 'admin' || user.role === 'editor' ? '' : 'disabled'}>
                                        <label for="perm-d1" class="mb-0 ${user.role === 'admin' || user.role === 'editor' ? '' : 'text-muted'}">车辆管理</label>
                                    </div>
                                    <div class="permission-item">
                                        <input type="checkbox" class="permission-checkbox" id="perm-d2" ${user.role === 'admin' || user.role === 'editor' || user.role === 'viewer' ? 'checked' : ''} ${user.role === 'admin' || user.role === 'editor' ? '' : 'disabled'}>
                                        <label for="perm-d2" class="mb-0 ${user.role === 'admin' || user.role === 'editor' ? '' : 'text-muted'}">记录管理</label>
                                    </div>
                                </div>
                                <div class="col-md-6">
                                    <div class="permission-item">
                                        <input type="checkbox" class="permission-checkbox" id="perm-d3" ${user.role === 'admin' ? 'checked' : ''} ${user.role === 'admin' ? '' : 'disabled'}>
                                        <label for="perm-d3" class="mb-0 ${user.role === 'admin' ? '' : 'text-muted'}">用户管理</label>
                                    </div>
                                    <div class="permission-item">
                                        <input type="checkbox" class="permission-checkbox" id="perm-d4" ${user.role === 'admin' || user.role === 'editor' || user.role === 'viewer' ? 'checked' : ''} ${user.role === 'admin' || user.role === 'editor' ? '' : 'disabled'}>
                                        <label for="perm-d4" class="mb-0 ${user.role === 'admin' || user.role === 'editor' ? '' : 'text-muted'}">数据导出</label>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="alert alert-info">
                        <i class="bi bi-info-circle me-2"></i>
                        用户权限由其角色决定。如需修改权限，请编辑用户角色或直接修改用户角色分配。
                    </div>
                </div>
            `;
            
            // 设置编辑和删除按钮的数据
            document.getElementById('editUserBtn').setAttribute('data-id', userId);
            document.getElementById('deleteUserBtn').setAttribute('data-id', userId);
            
            // 显示模态框
            const modal = new bootstrap.Modal(document.getElementById('userDetailModal'));
            modal.show();
        }
        
        // 编辑用户
        function editUser(userId) {
            const user = usersData.find(u => u.id === userId);
            if (!user) return;
            
            // 在实际应用中，这里会打开编辑表单并加载用户数据
            alert(`编辑用户: ${userId}\n用户名: ${user.fullName}\n在实际应用中，这里会打开编辑表单。`);
        }
        
        // 删除用户
        function deleteUser(userId) {
            if (confirm(`确定要删除用户 ${userId} 吗？此操作将永久删除用户账户和所有相关数据。`)) {
                // 在实际应用中，这里会调用API删除用户
                alert(`用户 ${userId} 删除命令已发送。`);
                // 刷新用户列表
                filteredUsers = filteredUsers.filter(u => u.id !== userId);
                renderUsersTable(filteredUsers, 1, 10);
                updateUserStats();
            }
        }
        
        // 更新用户统计信息
        function updateUserStats() {
            const totalUsers = usersData.length;
            const activeUsers = usersData.filter(u => u.status === 'active').length;
            const newUsers = usersData.filter(u => {
                const regDate = new Date(u.registeredDate);
                const now = new Date();
                const diffTime = Math.abs(now - regDate);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                return diffDays <= 30; // 最近30天内注册的用户
            }).length;
            const lockedUsers = usersData.filter(u => u.status === 'locked').length;
            
            document.getElementById('totalUsers').textContent = totalUsers;
            document.getElementById('activeUsers').textContent = activeUsers;
            document.getElementById('newUsers').textContent = newUsers;
            document.getElementById('lockedUsers').textContent = lockedUsers;
        }
        
        // 搜索用户
        function searchUsers(query) {
            if (!query.trim()) {
                return usersData;
            }
            
            const lowerQuery = query.toLowerCase();
            return usersData.filter(user => 
                user.username.toLowerCase().includes(lowerQuery) ||
                user.fullName.toLowerCase().includes(lowerQuery) ||
                user.email.toLowerCase().includes(lowerQuery) ||
                user.phone.toLowerCase().includes(lowerQuery) ||
                user.department.toLowerCase().includes(lowerQuery) ||
                user.roleLabel.toLowerCase().includes(lowerQuery)
            );
        }
        
        // 筛选用户
        function filterUsers(filterType) {
            if (filterType === 'all') {
                return usersData;
            }
            
            if (['active', 'inactive', 'locked'].includes(filterType)) {
                return usersData.filter(user => user.status === filterType);
            }
            
            if (['admin', 'editor', 'viewer', 'user'].includes(filterType)) {
                return usersData.filter(user => user.role === filterType);
            }
            
            return usersData;
        }
        
        // 初始化
        let filteredUsers = usersData;
        
        document.addEventListener('DOMContentLoaded', function() {
            // 渲染用户表格
            renderUsersTable(filteredUsers, 1, 10);
            
            // 更新统计信息
            updateUserStats();
            
            // 表单提交处理
            document.getElementById('addUserForm').addEventListener('submit', function(e) {
                e.preventDefault();
                
                // 获取表单数据
                const userName = document.getElementById('userName').value;
                const userEmail = document.getElementById('userEmail').value;
                const userPhone = document.getElementById('userPhone').value;
                const userPassword = document.getElementById('userPassword').value;
                const confirmPassword = document.getElementById('confirmPassword').value;
                const userRole = document.getElementById('userRole').value;
                
                if (!userName || !userEmail || !userPhone || !userPassword || !confirmPassword || !userRole) {
                    alert('请填写所有必填字段！');
                    return;
                }
                
                if (userPassword !== confirmPassword) {
                    alert('两次输入的密码不一致！');
                    return;
                }
                
                if (userPassword.length < 8) {
                    alert('密码至少需要8个字符！');
                    return;
                }
                
                // 在实际应用中，这里会调用API添加用户
                alert('用户添加成功！欢迎邮件已发送。');
                
                // 关闭模态框
                const modal = bootstrap.Modal.getInstance(document.getElementById('addUserModal'));
                modal.hide();
                
                // 重置表单
                this.reset();
                
                // 刷新用户列表
                // 在实际应用中，这里会重新从服务器获取数据
            });
            
            // 添加角色表单
            document.getElementById('addRoleForm').addEventListener('submit', function(e) {
                e.preventDefault();
                
                const roleName = document.getElementById('roleName').value;
                const roleCode = document.getElementById('roleCode').value;
                
                if (!roleName || !roleCode) {
                    alert('请填写所有必填字段！');
                    return;
                }
                
                alert(`角色 "${roleName}" 添加成功！`);
                
                // 关闭模态框
                const modal = bootstrap.Modal.getInstance(document.getElementById('addRoleModal'));
                modal.hide();
                
                // 重置表单
                this.reset();
            });
            
            // 搜索功能
            document.getElementById('searchBtn').addEventListener('click', function() {
                const query = document.getElementById('userSearch').value;
                filteredUsers = searchUsers(query);
                renderUsersTable(filteredUsers, 1, 10);
            });
            
            document.getElementById('userSearch').addEventListener('keyup', function(e) {
                if (e.key === 'Enter') {
                    const query = this.value;
                    filteredUsers = searchUsers(query);
                    renderUsersTable(filteredUsers, 1, 10);
                }
            });
            
            // 筛选功能
            document.querySelectorAll('.filter-option').forEach(option => {
                option.addEventListener('click', function(e) {
                    e.preventDefault();
                    const filterType = this.getAttribute('data-filter');
                    filteredUsers = filterUsers(filterType);
                    renderUsersTable(filteredUsers, 1, 10);
                    
                    // 更新按钮文本
                    document.querySelector('.btn-light.dropdown-toggle').innerHTML = 
                        `<i class="bi bi-filter"></i> ${this.textContent}`;
                });
            });
            
            // 刷新用户
            document.getElementById('refreshUsers').addEventListener('click', function() {
                // 在实际应用中，这里会重新从服务器获取数据
                filteredUsers = usersData;
                renderUsersTable(filteredUsers, 1, 10);
                updateUserStats();
                alert('用户列表已刷新！');
            });
            
            // 导出用户
            document.getElementById('exportUsersBtn').addEventListener('click', function() {
                alert('用户数据导出功能将在实际应用中实现。');
            });
            
            // 批量分配角色
            document.getElementById('bulkAssignRoleBtn').addEventListener('click', function() {
                const checkedUsers = Array.from(document.querySelectorAll('.user-checkbox:checked'))
                    .map(cb => cb.value);
                
                if (checkedUsers.length === 0) {
                    alert('请先选择要操作的用户。');
                    return;
                }
                
                alert(`批量分配角色给 ${checkedUsers.length} 个用户\n在实际应用中，这里会打开角色分配界面。`);
            });
            
            // 发送通知
            document.getElementById('sendNotificationBtn').addEventListener('click', function() {
                alert('发送通知功能将在实际应用中实现。');
            });
            
            // 批量停用
            document.getElementById('deactivateUsersBtn').addEventListener('click', function() {
                const checkedUsers = Array.from(document.querySelectorAll('.user-checkbox:checked'))
                    .map(cb => cb.value);
                
                if (checkedUsers.length === 0) {
                    alert('请先选择要操作的用户。');
                    return;
                }
                
                if (confirm(`确定要停用 ${checkedUsers.length} 个用户吗？`)) {
                    alert(`已停用 ${checkedUsers.length} 个用户。`);
                }
            });
            
            // 导出日志
            document.getElementById('exportLogsBtn').addEventListener('click', function() {
                alert('登录日志导出功能将在实际应用中实现。');
            });
            
            // 实时监控切换
            let realtimeEnabled = false;
            document.getElementById('realtimeToggle').addEventListener('click', function() {
                realtimeEnabled = !realtimeEnabled;
                if (realtimeEnabled) {
                    this.innerHTML = '<i class="bi bi-pause-circle"></i> 停止监控';
                    alert('实时监控已开启，用户活动将实时更新。');
                } else {
                    this.innerHTML = '<i class="bi bi-play-circle"></i> 实时监控';
                    alert('实时监控已停止。');
                }
            });
            
            // 编辑用户按钮（在详情模态框中）
            document.getElementById('editUserBtn').addEventListener('click', function() {
                const userId = this.getAttribute('data-id');
                editUser(userId);
                
                // 关闭详情模态框
                const modal = bootstrap.Modal.getInstance(document.getElementById('userDetailModal'));
                modal.hide();
            });
            
            // 删除用户按钮（在详情模态框中）
            document.getElementById('deleteUserBtn').addEventListener('click', function() {
                const userId = this.getAttribute('data-id');
                deleteUser(userId);
                
                // 关闭详情模态框
                const modal = bootstrap.Modal.getInstance(document.getElementById('userDetailModal'));
                modal.hide();
            });
        });