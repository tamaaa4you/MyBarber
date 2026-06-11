// API Configuration
const API_BASE_URL = 'http://localhost:3001/api';
let authToken = null;
let currentTab = 'bookings';

// Check if already logged in or auto-login via JWT
window.addEventListener('DOMContentLoaded', () => {
    // Check for JWT token in URL (auto-login)
    const urlParams = new URLSearchParams(window.location.search);
    const jwtFromUrl = urlParams.get('jwt') || urlParams.get('token');
    
    if (jwtFromUrl) {
        console.log('🔐 Auto-login: JWT token detected in URL');
        // Store token and redirect to clean URL
        authToken = jwtFromUrl;
        localStorage.setItem('adminToken', jwtFromUrl);
        
        // Clean URL (remove token from address bar)
        window.history.replaceState({}, document.title, '/admin/');
        
        showDashboard();
        loadAllData();
        return;
    }
    
    // Check for existing token in localStorage
    const token = localStorage.getItem('adminToken');
    if (token) {
        authToken = token;
        showDashboard();
        loadAllData();
    }
});

// Login Handler
async function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            // Check if user is admin
            if (data.user && data.user.role === 'admin') {
                authToken = data.token;
                localStorage.setItem('adminToken', data.token);
                localStorage.setItem('adminName', data.user.name);
                
                showDashboard();
                loadAllData();
            } else {
                showError('Akses ditolak! Hanya admin yang dapat login.');
            }
        } else {
            showError(data.error || 'Login gagal. Periksa email dan password Anda.');
        }
    } catch (error) {
        console.error('Login error:', error);
        showError('Tidak dapat terhubung ke server. Pastikan backend berjalan di localhost:3000');
    }
}

// Logout Handler
function handleLogout() {
    authToken = null;
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminName');
    
    document.getElementById('dashboard').classList.remove('show');
    document.getElementById('loginForm').style.display = 'block';
}

// Show Dashboard
function showDashboard() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('dashboard').classList.add('show');
    
    const adminName = localStorage.getItem('adminName') || 'Admin';
    document.getElementById('adminName').textContent = adminName;
}

// Show Error Message
function showError(message) {
    const errorElement = document.getElementById('errorMessage');
    errorElement.textContent = message;
    errorElement.classList.add('show');
    
    setTimeout(() => {
        errorElement.classList.remove('show');
    }, 5000);
}

// API Request Helper
async function apiRequest(endpoint, method = 'GET', body = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${authToken}`
        }
    };
    
    if (body) {
        options.body = JSON.stringify(body);
    }
    
    const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
    const data = await response.json();
    
    if (!response.ok) {
        throw new Error(data.error || 'Request failed');
    }
    
    return data;
}

// Load All Data
async function loadAllData() {
    await Promise.all([
        loadStats(),
        loadBookings(),
        loadOrders(),
        loadUsers(),
        loadBarbers(),
        loadProducts()
    ]);
}

// Load Stats
async function loadStats() {
    try {
        // For now, we'll count from the data we fetch
        // In production, you'd have dedicated stats endpoints
        const [bookings, orders, users, barbers] = await Promise.all([
            apiRequest('/admin/bookings'),
            apiRequest('/admin/orders'),
            apiRequest('/admin/users'),
            apiRequest('/admin/barbers')
        ]);
        
        document.getElementById('totalBookings').textContent = bookings.bookings?.length || 0;
        document.getElementById('totalOrders').textContent = orders.orders?.length || 0;
        document.getElementById('totalUsers').textContent = users.users?.length || 0;
        document.getElementById('totalBarbers').textContent = barbers.barbers?.length || 0;
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

// Load Bookings
async function loadBookings() {
    try {
        const data = await apiRequest('/admin/bookings');
        const bookings = data.bookings || [];
        
        console.log('📊 Admin Panel: Loaded bookings:', bookings);
        if (bookings.length > 0) {
            console.log('   Sample booking data:', bookings[0]);
            console.log('   total_price value:', bookings[0].total_price, 'type:', typeof bookings[0].total_price);
        }
        
        const html = `
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>User</th>
                        <th>Barber</th>
                        <th>Tanggal</th>
                        <th>Waktu</th>
                        <th>Status</th>
                        <th>Total</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    ${bookings.map(booking => `
                        <tr>
                            <td>#${booking.id}</td>
                            <td>${booking.user?.name || 'N/A'}</td>
                            <td>${booking.barber?.name || 'N/A'}</td>
                            <td>${booking.booking_date || booking.bookingDate}</td>
                            <td>${booking.booking_time || booking.bookingTime}</td>
                            <td><span class="badge badge-${booking.status}">${booking.status}</span></td>
                            <td>Rp ${formatPrice(booking.total_price || booking.totalPrice)}</td>
                            <td>
                                ${booking.status === 'pending' ? `
                                    <button class="btn-action btn-approve" onclick="approveBooking(${booking.id})">Konfirmasi</button>
                                    <button class="btn-action btn-reject" onclick="rejectBooking(${booking.id})">Tolak</button>
                                ` : `
                                    <button class="btn-action btn-view" onclick="viewBooking(${booking.id})">Lihat</button>
                                `}
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
        
        document.getElementById('bookingsTable').innerHTML = html;
    } catch (error) {
        console.error('Error loading bookings:', error);
        document.getElementById('bookingsTable').innerHTML = '<p>Error loading bookings</p>';
    }
}

// Load Orders
async function loadOrders() {
    try {
        const data = await apiRequest('/admin/orders');
        const orders = data.orders || [];
        
        const html = `
            <table>
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>User</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Payment</th>
                        <th>Tanggal</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    ${orders.map(order => `
                        <tr>
                            <td>${order.order_number || order.orderNumber}</td>
                            <td>${order.user?.name || 'N/A'}</td>
                            <td>Rp ${formatPrice(order.total_amount || order.totalAmount)}</td>
                            <td><span class="badge badge-${order.status}">${order.status}</span></td>
                            <td><span class="badge badge-${order.payment_status || order.paymentStatus}">${order.payment_status || order.paymentStatus}</span></td>
                            <td>${formatDate(order.created_at || order.createdAt)}</td>
                            <td>
                                ${order.status === 'pending' ? `
                                    <button class="btn-action btn-approve" onclick="approveOrder(${order.id})">Proses</button>
                                    <button class="btn-action btn-reject" onclick="cancelOrder(${order.id})">Batalkan</button>
                                ` : `
                                    <button class="btn-action btn-view" onclick="viewOrder(${order.id})">Lihat</button>
                                `}
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
        
        document.getElementById('ordersTable').innerHTML = html;
    } catch (error) {
        console.error('Error loading orders:', error);
        document.getElementById('ordersTable').innerHTML = '<p>Error loading orders</p>';
    }
}

// Load Users
async function loadUsers() {
    try {
        const data = await apiRequest('/admin/users');
        const users = data.users || [];
        
        const html = `
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nama</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    ${users.map(user => `
                        <tr>
                            <td>#${user.id}</td>
                            <td>${user.name}</td>
                            <td>${user.email}</td>
                            <td>${user.phone || 'N/A'}</td>
                            <td><span class="badge badge-${user.role}">${user.role}</span></td>
                            <td><span class="badge badge-${user.is_active ? 'confirmed' : 'cancelled'}">${user.is_active ? 'Active' : 'Inactive'}</span></td>
                            <td>
                                ${!user.is_active ? `
                                    <button class="btn-action btn-approve" onclick="activateUser(${user.id})">Aktifkan</button>
                                ` : `
                                    <button class="btn-action btn-reject" onclick="deactivateUser(${user.id})">Nonaktifkan</button>
                                `}
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
        
        document.getElementById('usersTable').innerHTML = html;
    } catch (error) {
        console.error('Error loading users:', error);
        document.getElementById('usersTable').innerHTML = '<p>Error loading users</p>';
    }
}

// Load Barbers
async function loadBarbers() {
    try {
        const data = await apiRequest('/admin/barbers');
        const barbers = data.barbers || [];
        
        const html = `
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nama</th>
                        <th>Specialty</th>
                        <th>Rating</th>
                        <th>Experience</th>
                        <th>Status</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    ${barbers.map(barber => `
                        <tr>
                            <td>#${barber.id}</td>
                            <td>${barber.name}</td>
                            <td>${barber.specialty || 'N/A'}</td>
                            <td>⭐ ${barber.rating || 0}</td>
                            <td>${barber.experience_years || barber.experienceYears || 0} tahun</td>
                            <td><span class="badge badge-${barber.is_active ? 'confirmed' : 'cancelled'}">${barber.is_active ? 'Active' : 'Inactive'}</span></td>
                            <td>
                                <button class="btn-action btn-view" onclick="editBarber(${barber.id})">Edit</button>
                                ${!barber.is_active ? `
                                    <button class="btn-action btn-approve" onclick="activateBarber(${barber.id})">Aktifkan</button>
                                ` : `
                                    <button class="btn-action btn-reject" onclick="deactivateBarber(${barber.id})">Nonaktifkan</button>
                                `}
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
        
        document.getElementById('barbersTable').innerHTML = html;
    } catch (error) {
        console.error('Error loading barbers:', error);
        document.getElementById('barbersTable').innerHTML = '<p>Error loading barbers</p>';
    }
}

// Load Products
async function loadProducts() {
    try {
        const data = await apiRequest('/admin/products');
        const products = data.products || [];
        
        const html = `
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nama</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Rating</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    ${products.map(product => `
                        <tr>
                            <td>#${product.id}</td>
                            <td>${product.name}</td>
                            <td>${product.category}</td>
                            <td>Rp ${formatPrice(product.price)}</td>
                            <td>${product.stock}</td>
                            <td>⭐ ${product.rating || 0}</td>
                            <td>
                                <button class="btn-action btn-view" onclick="editProduct(${product.id})">Edit</button>
                                <button class="btn-action btn-reject" onclick="deleteProduct(${product.id})">Hapus</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
        
        document.getElementById('productsTable').innerHTML = html;
    } catch (error) {
        console.error('Error loading products:', error);
        document.getElementById('productsTable').innerHTML = '<p>Error loading products</p>';
    }
}

// Tab Switching
function switchTab(tabName) {
    // Update tab buttons
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    
    // Update tab content
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.getElementById(`${tabName}-content`).classList.add('active');
    
    currentTab = tabName;
}

// Action Handlers
async function approveBooking(id) {
    if (confirm('Konfirmasi booking ini?')) {
        try {
            await apiRequest(`/admin/bookings/${id}/approve`, 'PUT');
            alert('Booking berhasil dikonfirmasi!');
            loadBookings();
            loadStats();
        } catch (error) {
            alert('Error: ' + error.message);
        }
    }
}

async function rejectBooking(id) {
    if (confirm('Tolak booking ini?')) {
        try {
            await apiRequest(`/admin/bookings/${id}/reject`, 'PUT');
            alert('Booking berhasil ditolak!');
            loadBookings();
            loadStats();
        } catch (error) {
            alert('Error: ' + error.message);
        }
    }
}

async function approveOrder(id) {
    if (confirm('Proses order ini?')) {
        try {
            await apiRequest(`/admin/orders/${id}/status`, 'PUT', { status: 'processing' });
            alert('Order berhasil diproses!');
            loadOrders();
            loadStats();
        } catch (error) {
            alert('Error: ' + error.message);
        }
    }
}

async function cancelOrder(id) {
    if (confirm('Batalkan order ini?')) {
        try {
            await apiRequest(`/admin/orders/${id}/cancel`, 'PUT');
            alert('Order berhasil dibatalkan!');
            loadOrders();
            loadStats();
        } catch (error) {
            alert('Error: ' + error.message);
        }
    }
}

async function activateUser(id) {
    if (confirm('Aktifkan user ini?')) {
        try {
            await apiRequest(`/admin/users/${id}/activate`, 'PUT');
            alert('User berhasil diaktifkan!');
            loadUsers();
            loadStats();
        } catch (error) {
            alert('Error: ' + error.message);
        }
    }
}

async function deactivateUser(id) {
    if (confirm('Nonaktifkan user ini?')) {
        try {
            await apiRequest(`/admin/users/${id}/deactivate`, 'PUT');
            alert('User berhasil dinonaktifkan!');
            loadUsers();
            loadStats();
        } catch (error) {
            alert('Error: ' + error.message);
        }
    }
}

// Utility Functions
function formatPrice(price) {
    console.log(`formatPrice called with: ${price} (type: ${typeof price})`);
    const formatted = new Intl.NumberFormat('id-ID').format(price);
    console.log(`   Result: ${formatted}`);
    return formatted;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function viewBooking(id) {
    alert(`View booking #${id} - Feature coming soon!`);
}

function viewOrder(id) {
    alert(`View order #${id} - Feature coming soon!`);
}

function editBarber(id) {
    alert(`Edit barber #${id} - Feature coming soon!`);
}

function activateBarber(id) {
    alert(`Activate barber #${id} - Feature coming soon!`);
}

function deactivateBarber(id) {
    alert(`Deactivate barber #${id} - Feature coming soon!`);
}

function editProduct(id) {
    alert(`Edit product #${id} - Feature coming soon!`);
}

function deleteProduct(id) {
    if (confirm('Hapus product ini?')) {
        alert(`Delete product #${id} - Feature coming soon!`);
    }
}
