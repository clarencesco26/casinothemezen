import { defineComponent } from 'vue'

export default defineComponent({
  name: 'Home',
  setup() {
    return () => (
      <div class="page-home">
        <div class="container">
          {/* Welcome Section */}
          <section style={{ marginBottom: '24px' }}>
            <h1 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>
              Welcome back! 🎉
            </h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Ready to win big today?
            </p>
          </section>

          {/* Balance Card */}
          <div class="wallet-card" style={{ marginBottom: '24px' }}>
            <div style={{ fontSize: '0.875rem', opacity: 0.8 }}>Your Balance</div>
            <div class="balance-amount">$1,234.56</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px' }}>
              <button class="btn btn-primary" style={{ flex: 1, marginRight: '8px' }}>
                💰 Deposit
              </button>
              <button class="btn" style={{ flex: 1, background: 'rgba(0,0,0,0.3)', color: '#fff' }}>
                🎁 Claim Bonus
              </button>
            </div>
          </div>

          {/* Promotions Banner */}
          <div class="card-premium" style={{ marginBottom: '24px', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>🎁</div>
            <h3 style={{ marginBottom: '8px' }}>Welcome Bonus</h3>
            <p style={{ fontSize: '0.875rem', marginBottom: '12px' }}>
              Get 100% match on your first deposit up to $500!
            </p>
            <button class="btn btn-primary" style={{ fontSize: '0.875rem' }}>
              Claim Now
            </button>
          </div>

          {/* Popular Games Section */}
          <section>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2>🔥 Popular Games</h2>
              <a href="#" style={{ color: 'var(--accent-gold)', fontSize: '0.875rem', textDecoration: 'none' }}>
                View All →
              </a>
            </div>

            <div class="games-grid">
              {[
                { emoji: '🎰', name: 'Mega Slots', rating: 4.8, tag: 'Hot' },
                { emoji: '🃏', name: 'Blackjack 21', rating: 4.9, tag: 'VIP' },
                { emoji: '🎲', name: 'Dice Roller', rating: 4.7, tag: 'New' },
                { emoji: '🎡', name: 'Roulette Pro', rating: 4.6, tag: 'Hot' }
              ].map((game) => (
                <div key={game.name} class="game-card">
                  <div class="game-card-image" style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    fontSize: '3rem' 
                  }}>
                    {game.emoji}
                  </div>
                  <div class="game-card-content">
                    <div class="game-card-title">{game.name}</div>
                    <div style={{ fontSize: '0.813rem', color: 'var(--text-secondary)' }}>
                      ⭐ {game.rating} | {game.tag === 'Hot' ? '🔥' : game.tag === 'VIP' ? '💎' : '🆕'} {game.tag}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    )
  }
})
