// Mock data for dashboard
const mockData = {
    dashboard: {
        totalSales: '15,000',
        newUsers: '1,200',
        pendingOrders: '50',
        salesChartData: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Sales',
                data: [1200, 1900, 3000, 5000, 2300, 4000],
                backgroundColor: 'rgba(52, 152, 219, 0.8)',
                borderColor: 'rgba(52, 152, 219, 1)',
                borderWidth: 1
            }]
        },
        usersChartData: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'New Users',
                data: [300, 500, 700, 600, 900, 1200],
                backgroundColor: 'rgba(230, 126, 34, 0.8)',
                borderColor: 'rgba(230, 126, 34, 1)',
                borderWidth: 1
            }]
        },
        transactions: [
            { id: '#12345', item: 'Laptop', amount: '$1200', status: 'Completed' },
            { id: '#12346', item: 'Mouse', amount: '$25', status: 'Pending' },
            { id: '#12347', item: 'Keyboard', amount: '$75', status: 'Completed' },
            { id: '#12348', item: 'Monitor', amount: '$300', status: 'Completed' },
            { id: '#12349', item: 'Webcam', amount: '$50', status: 'Pending' },
        ]
    },
    products: {
        title: 'Products Management',
        items: [
            { id: 'PROD001', name: 'Wireless Mouse', category: 'Electronics', price: 25.00, stock: 150 },
            { id: 'PROD002', name: 'Mechanical Keyboard', category: 'Electronics', price: 75.00, stock: 80 },
            { id: 'PROD003', name: 'USB-C Hub', category: 'Accessories', price: 40.00, stock: 200 }
        ]
    },
    orders: {
        title: 'Orders Management',
        items: [
            { id: 'ORD001', customer: 'Alice Smith', date: '2023-10-26', total: 1200.00, status: 'Shipped' },
            { id: 'ORD002', customer: 'Bob Johnson', date: '2023-10-25', total: 25.00, status: 'Pending' },
            { id: 'ORD003', customer: 'Charlie Brown', date: '2023-10-24', total: 75.00, status: 'Delivered' }
        ]
    },
    customers: {
        title: 'Customers Management',
        items: [
            { id: 'CUST001', name: 'Alice Smith', email: 'alice@example.com', phone: '555-1234' },
            { id: 'CUST002', name: 'Bob Johnson', email: 'bob@example.com', phone: '555-5678' },
            { id: 'CUST003', name: 'Charlie Brown', email: 'charlie@example.com', phone: '555-9012' }
        ]
    },
    reports: {
        title: 'Reports Overview',
        items: [
            { name: 'Sales Report', description: 'Detailed sales performance over the last quarter.' },
            { name: 'User Engagement Report', description: 'Analysis of user activity and retention.' },
            { name: 'Inventory Report', description: 'Current stock levels and product availability.' }
        ]
    },
    settings: {
        title: 'Settings',
        siteName: 'Admin Dashboard',
        adminEmail: 'admin@example.com',
        emailNotifications: true
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const mainTitle = document.getElementById('main-title');
    const dashboardSections = document.querySelectorAll('.dashboard-section');
    const toggleButton = document.querySelector('.toggle-button');
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');

    // Chart instances
    let salesChart, usersChart;

    // Function to update dashboard cards
    function updateCards(data) {
        document.getElementById('total-sales').textContent = data.totalSales;
        document.getElementById('new-users').textContent = data.newUsers;
        document.getElementById('pending-orders').textContent = data.pendingOrders;
    }

    // Function to update recent transactions
    function updateTransactions(transactions) {
        const transactionList = document.getElementById('transaction-list');
        transactionList.innerHTML = '';
        transactions.forEach(transaction => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${transaction.id}</td>
                <td>${transaction.item}</td>
                <td>$${transaction.amount}</td>
                <td class="status-${transaction.status.toLowerCase()}">${transaction.status}</td>
            `;
            transactionList.appendChild(row);
        });
    }

    // Function to update charts
    let salesChartInstance = null;
    let usersChartInstance = null;

    function updateCharts(salesData, usersData) {
        const salesCtx = document.getElementById('salesChart').getContext('2d');
        const usersCtx = document.getElementById('usersChart').getContext('2d');

        if (salesChartInstance) {
            salesChartInstance.destroy();
        }
        salesChartInstance = new Chart(salesCtx, {
            type: 'line',
            data: {
                labels: salesData.labels,
                datasets: [{
                    label: 'Sales',
                    data: salesData.data,
                    borderColor: 'rgba(75, 192, 192, 1)',
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    fill: true
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });

        if (usersChartInstance) {
            usersChartInstance.destroy();
        }
        usersChartInstance = new Chart(usersCtx, {
            type: 'bar',
            data: {
                labels: usersData.labels,
                datasets: [{
                    label: 'New Users',
                    data: usersData.data,
                    backgroundColor: 'rgba(153, 102, 255, 0.2)',
                    borderColor: 'rgba(153, 102, 255, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    // Function to update products list
    function updateProducts(products) {
        const productListBody = document.querySelector('#products-section .product-list tbody');
        if (productListBody) {
            productListBody.innerHTML = '';
            products.forEach(product => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${product.id}</td>
                    <td>${product.name}</td>
                    <td>${product.category}</td>
                    <td>$${product.price.toFixed(2)}</td>
                    <td>${product.stock}</td>
                    <td><button class="btn-edit">Edit</button> <button class="btn-delete">Delete</button></td>
                `;
                productListBody.appendChild(row);
            });
        }
    }

    // Function to update orders list
    function updateOrders(orders) {
        const orderListBody = document.querySelector('#orders-section .order-list tbody');
        if (orderListBody) {
            orderListBody.innerHTML = '';
            orders.forEach(order => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${order.id}</td>
                    <td>${order.customer}</td>
                    <td>${order.date}</td>
                    <td>$${order.total.toFixed(2)}</td>
                    <td>${order.status}</td>
                    <td><button class="btn-view">View</button></td>
                `;
                orderListBody.appendChild(row);
            });
        }
    }

    // Function to update customers list
    function updateCustomers(customers) {
        const customerListBody = document.querySelector('#customers-section .customer-list tbody');
        if (customerListBody) {
            customerListBody.innerHTML = '';
            customers.forEach(customer => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${customer.id}</td>
                    <td>${customer.name}</td>
                    <td>${customer.email}</td>
                    <td>${customer.phone}</td>
                    <td><button class="btn-edit">Edit</button></td>
                `;
                customerListBody.appendChild(row);
            });
        }
    }

    // Function to update reports content
    function updateReports(reports) {
        const reportsSection = document.getElementById('reports-section');
        if (reportsSection) {
            reportsSection.querySelector('h2').textContent = reports.title;
            const reportOverview = reportsSection.querySelector('.report-overview');
            if (reportOverview) {
                reportOverview.innerHTML = '';
                reports.items.forEach(report => {
                    const reportDiv = document.createElement('div');
                    reportDiv.innerHTML = `
                        <h3>${report.name}</h3>
                        <p>${report.description}</p>
                        <button class="btn-view-report">View ${report.name}</button>
                    `;
                    reportOverview.appendChild(reportDiv);
                });
            }
        }
    }

    // Function to update settings content
    function updateSettings(settings) {
        const settingsSection = document.getElementById('settings-section');
        if (settingsSection) {
            settingsSection.querySelector('h2').textContent = settings.title;
            const settingsForm = settingsSection.querySelector('.settings-form');
            if (settingsForm) {
                settingsForm.querySelector('#site-name').value = settings.siteName;
                settingsForm.querySelector('#admin-email').value = settings.adminEmail;
                settingsForm.querySelector('#notifications').checked = settings.emailNotifications;
            }
        }
    }

    // Function to update main content based on section
    const updateMainContent = (section) => {
        // Hide all sections first
        dashboardSections.forEach(sec => sec.classList.remove('active'));

        // Show the active section
        const activeSection = document.getElementById(`${section}-section`);
        if (activeSection) {
            activeSection.classList.add('active');
            mainTitle.textContent = mockData[section].title || section.charAt(0).toUpperCase() + section.slice(1);

            if (section === 'dashboard') {
                updateCards(mockData.dashboard);
                updateCharts(mockData.dashboard.salesChartData, mockData.dashboard.usersChartData);
                updateTransactions(mockData.dashboard.transactions);
            } else if (section === 'products') {
                updateProducts(mockData.products.items);
            } else if (section === 'orders') {
                updateOrders(mockData.orders.items);
            } else if (section === 'customers') {
                updateCustomers(mockData.customers.items);
            } else if (section === 'reports') {
                updateReports(mockData.reports);
            } else if (section === 'settings') {
                updateSettings(mockData.settings);
            }
        }
    };

    // Event listeners for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Remove active class from all links
            navLinks.forEach(nav => nav.classList.remove('active'));

            // Add active class to clicked link
            link.classList.add('active');

            // Update content
            const section = link.dataset.section;
            updateMainContent(section);
        });
    });

    // Toggle sidebar for mobile responsiveness
    toggleButton.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        mainContent.classList.toggle('sidebar-collapsed');
    });

    // Initial load: display dashboard content
    updateMainContent('dashboard');
});