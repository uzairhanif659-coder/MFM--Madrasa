export const Store = {
    state: {
        user: JSON.parse(localStorage.getItem('mfm_user')) || null,
        transactions: JSON.parse(localStorage.getItem('mfm_transactions')) || [
            { id: 1, type: 'income', category: 'Zakat', amount: 5000, date: '2024-03-15', description: 'Monthly Zakat collection' },
            { id: 2, type: 'income', category: 'Sadaqah', amount: 200, date: '2024-03-16', description: 'Friday donation' },
            { id: 3, type: 'expense', category: 'Maintenance', amount: 1500, date: '2024-03-17', description: 'Repairing main hall lights' },
            { id: 4, type: 'income', category: 'Fitrana', amount: 1200, date: '2024-03-18', description: 'Ramadan Fitrana' }
        ],
        theme: localStorage.getItem('mfm_theme') || 'light'
    },

    listeners: [],

    subscribe(callback) {
        this.listeners.push(callback);
    },

    notify() {
        this.listeners.forEach(cb => cb(this.state));
        this.save();
    },

    save() {
        localStorage.setItem('mfm_user', JSON.stringify(this.state.user));
        localStorage.setItem('mfm_transactions', JSON.stringify(this.state.transactions));
        localStorage.setItem('mfm_theme', this.state.theme);
    },

    // Actions
    login(userData) {
        this.state.user = userData;
        this.notify();
    },

    logout() {
        this.state.user = null;
        this.notify();
    },

    addTransaction(data) {
        const newTransaction = {
            id: Date.now(),
            ...data,
            date: data.date || new Date().toISOString().split('T')[0]
        };
        this.state.transactions.unshift(newTransaction);
        this.notify();
    },

    deleteTransaction(id) {
        this.state.transactions = this.state.transactions.filter(t => t.id !== id);
        this.notify();
    },

    setTheme(theme) {
        this.state.theme = theme;
        this.notify();
    },

    // Getters
    getStats() {
        const stats = {
            total: 0,
            zakat: 0,
            fitrana: 0,
            sadaqah: 0,
            general: 0,
            expenses: 0
        };

        this.state.transactions.forEach(t => {
            const amount = parseFloat(t.amount);
            if (t.type === 'income') {
                stats.total += amount;
                if (t.category.toLowerCase() === 'zakat') stats.zakat += amount;
                else if (t.category.toLowerCase() === 'fitrana') stats.fitrana += amount;
                else if (t.category.toLowerCase() === 'sadaqah') stats.sadaqah += amount;
                else stats.general += amount;
            } else {
                stats.total -= amount;
                stats.expenses += amount;
            }
        });

        return stats;
    }
};
