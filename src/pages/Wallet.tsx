import { defineComponent, ref } from 'vue'

export default defineComponent({
  name: 'Wallet',
  setup() {
    const balance = ref(1234.56)
    const transactions = [
      { id: 1, type: 'deposit', amount: 500, date: '2025-12-25', status: 'completed' },
      { id: 2, type: 'win', amount: 850.50, date: '2025-12-24', status: 'completed' },
      { id: 3, type: 'withdrawal', amount: -200, date: '2025-12-23', status: 'pending' },
      { id: 4, type: 'bet', amount: -15.94, date: '2025-12-23', status: 'completed' }
    ]

    return () => (
      <div class="page-wallet">
        <div class="container">
          <h1 style={{ marginBottom: '24px' }}>💰 Wallet</h1>

          {/* Balance Card */}
          <div class="wallet-card" style={{ marginBottom: '24px' }}>
            <div style={{ fontSize: '0.875rem', opacity: 0.8 }}>Available Balance</div>
            <div class="balance-amount">${balance.value.toFixed(2)}</div>
            <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
              <button class="btn btn-primary" style={{ flex: 1 }}>
                ➕ Deposit
              </button>
              <button class="btn" style={{ 
                flex: 1, 
                background: 'rgba(0,0,0,0.3)', 
                color: '#fff' 
              }}>
                ➖ Withdraw
              </button>
            </div>
          </div>

          {/* Quick Stats */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '12px',
            marginBottom: '24px'
          }}>
            <div class="card" style={{ textAlign: 'center', padding: '16px' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-green)' }}>
                +$450
              </div>
              <div style={{ fontSize: '0.813rem', color: 'var(--text-secondary)' }}>
                This Week
              </div>
            </div>
            <div class="card" style={{ textAlign: 'center', padding: '16px' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--accent-gold)' }}>
                125
              </div>
              <div style={{ fontSize: '0.813rem', color: 'var(--text-secondary)' }}>
                VIP Points
              </div>
            </div>
          </div>

          {/* Transactions */}
          <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2>Recent Transactions</h2>
            <a href="#" style={{ color: 'var(--accent-gold)', fontSize: '0.875rem', textDecoration: 'none' }}>
              View All →
            </a>
          </div>

          <div class="games-list">
            {transactions.map((tx) => {
              const isPositive = tx.amount > 0
              const typeEmoji = {
                deposit: '💳',
                win: '🎉',
                withdrawal: '💸',
                bet: '🎲'
              }[tx.type]
              
              return (
                <div key={tx.id} class="card" style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px'
                }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <div style={{ fontSize: '1.5rem' }}>{typeEmoji}</div>
                    <div>
                      <div style={{ fontWeight: 600, textTransform: 'capitalize' }}>
                        {tx.type}
                      </div>
                      <div style={{ fontSize: '0.813rem', color: 'var(--text-secondary)' }}>
                        {tx.date}
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ 
                      fontWeight: 700,
                      color: isPositive ? 'var(--accent-green)' : '#fff',
                      fontSize: '1.125rem'
                    }}>
                      {isPositive ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                    </div>
                    <div style={{ 
                      fontSize: '0.75rem',
                      color: tx.status === 'pending' ? 'var(--accent-gold)' : 'var(--text-secondary)'
                    }}>
                      {tx.status}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    )
  }
})
