import { Store } from './store.js';

export const UI = {
    renderApp(state) {
        const app = document.getElementById('app');

        // Update Theme Class
        document.body.className = state.theme === 'dark' ? 'dark-theme' : 'light-theme';

        if (!state.user) {
            app.innerHTML = this.renderLogin();
            this.bindLoginEvents();
        } else {
            app.innerHTML = `
                ${this.renderNavbar(state)}
                <main class="container">
                    ${this.renderDashboard(state)}
                    ${this.renderTransactions(state)}
                </main>
                ${this.renderAddModal()}
            `;
            this.bindDashboardEvents();
        }
    },

    renderNavbar(state) {
        return `
            <nav class="navbar">
                <div class="container nav-content">
                    <a href="#" class="logo">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                        MFM
                    </a>
                    <div class="nav-actions">
                        <button id="theme-toggle" class="theme-toggle" title="Toggle Theme">
                            ${state.theme === 'dark'
                ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>'
                : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>'}
                        </button>
                        <span style="font-size: 0.875rem; font-weight: 500;">${state.user.name}</span>
                        <button id="logout-btn" class="btn btn-outline" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Logout</button>
                    </div>
                </div>
            </nav>
        `;
    },

    renderLogin() {
        return `
            <div class="auth-container">
                <div class="auth-card">
                    <div class="auth-header">
                        <h1>MFM</h1>
                        <p style="color: var(--text-muted);">Madrasa Fund Manager</p>
                    </div>
                    <form id="login-form">
                        <div class="form-group">
                            <label>Username</label>
                            <input type="text" id="username" placeholder="admin" required value="admin">
                        </div>
                        <div class="form-group">
                            <label>Password</label>
                            <input type="password" id="password" placeholder="••••••••" required value="password">
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%;">Sign In</button>
                    </form>
                    <div style="margin-top: 1.5rem; text-align: center;">
                        <button class="btn btn-outline" style="width: 100%; gap: 0.75rem;">
                            <img src="https://www.google.com/favicon.ico" width="16" alt="Google">
                            Sign in with Google
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    renderDashboard(state) {
        const stats = Store.getStats();
        return `
            <div class="dashboard-grid">
                <div class="card stat-card">
                    <h3>Total Balance</h3>
                    <div class="value">₨ ${stats.total.toLocaleString()}</div>
                    <div class="trend" style="color: var(--success);">Net Funds Available</div>
                </div>
                <div class="card stat-card" style="border-left: 4px solid #059669;">
                    <h3>Zakat</h3>
                    <div class="value">₨ ${stats.zakat.toLocaleString()}</div>
                    <div class="trend">Restricted Fund</div>
                </div>
                <div class="card stat-card" style="border-left: 4px solid #d97706;">
                    <h3>Sadaqah</h3>
                    <div class="value">₨ ${stats.sadaqah.toLocaleString()}</div>
                    <div class="trend">General Welfare</div>
                </div>
                <div class="card stat-card" style="border-left: 4px solid #ef4444;">
                    <h3>Total Expenses</h3>
                    <div class="value">₨ ${stats.expenses.toLocaleString()}</div>
                    <div class="trend" style="color: var(--danger);">Year to Date</div>
                </div>
            </div>
        `;
    },

    renderTransactions(state) {
        return `
            <section class="transactions-section">
                <div class="section-header">
                    <h2>Recent Transactions</h2>
                    <button id="add-transaction-btn" class="btn btn-primary">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                        Add New
                    </button>
                </div>
                <table class="transaction-table">
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Description</th>
                            <th>Category</th>
                            <th>Type</th>
                            <th>Amount</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${state.transactions.map(t => `
                            <tr>
                                <td>${t.date}</td>
                                <td>${t.description}</td>
                                <td>${t.category}</td>
                                <td><span class="badge badge-${t.type}">${t.type.toUpperCase()}</span></td>
                                <td style="font-weight: 600; color: ${t.type === 'income' ? 'var(--primary)' : 'var(--danger)'}">
                                    ${t.type === 'income' ? '+' : '-'}₨ ${t.amount.toLocaleString()}
                                </td>
                                <td>
                                    <button class="delete-btn" data-id="${t.id}" style="background: none; border: none; color: var(--danger); cursor: pointer;">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                                    </button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </section>
        `;
    },

    renderAddModal() {
        return `
            <div id="modal-backdrop" style="display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.5); backdrop-filter: blur(4px); z-index: 1000; align-items: center; justify-content: center;">
                <div class="card" style="width: 100%; max-width: 500px; margin: 1rem;">
                    <h2 style="margin-bottom: 1.5rem;">New Transaction</h2>
                    <form id="transaction-form">
                        <div class="form-group">
                            <label>Type</label>
                            <select id="t-type" required>
                                <option value="income">Income</option>
                                <option value="expense">Expense</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Category</label>
                            <select id="t-category" required>
                                <option value="Zakat">Zakat</option>
                                <option value="Fitrana">Fitrana</option>
                                <option value="Sadaqah">Sadaqah</option>
                                <option value="General">General Donation</option>
                                <option value="Maintenance">Maintenance</option>
                                <option value="Salary">Salary</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Amount (₨)</label>
                            <input type="number" id="t-amount" required placeholder="0.00">
                        </div>
                        <div class="form-group">
                            <label>Description</label>
                            <textarea id="t-desc" rows="3" placeholder="Enter details..."></textarea>
                        </div>
                        <div style="display: flex; gap: 1rem; margin-top: 2rem;">
                            <button type="button" id="close-modal" class="btn btn-outline" style="flex: 1;">Cancel</button>
                            <button type="submit" class="btn btn-primary" style="flex: 1;">Save Transaction</button>
                        </div>
                    </form>
                </div>
            </div>
        `;
    },

    bindLoginEvents() {
        document.getElementById('login-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            // Just simulate success for demo
            Store.login({ name: 'Admin User', role: 'admin' });
        });
    },

    bindDashboardEvents() {
        document.getElementById('logout-btn')?.addEventListener('click', () => Store.logout());
        document.getElementById('theme-toggle')?.addEventListener('click', () => {
            const next = Store.state.theme === 'light' ? 'dark' : 'light';
            Store.setTheme(next);
        });

        // Modal Controls
        const backdrop = document.getElementById('modal-backdrop');
        document.getElementById('add-transaction-btn')?.addEventListener('click', () => {
            backdrop.style.display = 'flex';
        });
        document.getElementById('close-modal')?.addEventListener('click', () => {
            backdrop.style.display = 'none';
        });

        // Form Submission
        document.getElementById('transaction-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = {
                type: document.getElementById('t-type').value,
                category: document.getElementById('t-category').value,
                amount: parseFloat(document.getElementById('t-amount').value),
                description: document.getElementById('t-desc').value
            };
            Store.addTransaction(data);
            backdrop.style.display = 'none';
        });

        // Delete Action
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.dataset.id);
                if (confirm('Are you sure you want to delete this record?')) {
                    Store.deleteTransaction(id);
                }
            });
        });
    }
};
