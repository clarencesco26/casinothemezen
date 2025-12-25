import { defineComponent } from 'vue'

export default defineComponent({
  name: 'Games',
  setup() {
    const games = [
      { id: 1, emoji: '🎰', name: 'Mega Slots', category: 'Slots', rating: 4.8, players: '1.2k' },
      { id: 2, emoji: '🃏', name: 'Blackjack 21', category: 'Table', rating: 4.9, players: '856' },
      { id: 3, emoji: '🎲', name: 'Dice Roller', category: 'Dice', rating: 4.7, players: '2.1k' },
      { id: 4, emoji: '🎡', name: 'Roulette Pro', category: 'Table', rating: 4.6, players: '945' },
      { id: 5, emoji: '🎯', name: 'Plinko Master', category: 'Arcade', rating: 4.5, players: '1.8k' },
      { id: 6, emoji: '🎪', name: 'Wheel of Fortune', category: 'Arcade', rating: 4.8, players: '3.2k' }
    ]

    return () => (
      <div class="page-games">
        <div class="container">
          <h1 style={{ marginBottom: '16px' }}>🎮 All Games</h1>

          {/* Filter Chips */}
          <div style={{ 
            display: 'flex', 
            gap: '8px', 
            overflowX: 'auto', 
            marginBottom: '24px',
            paddingBottom: '8px'
          }}>
            {['All', 'Slots', 'Table', 'Arcade', 'New'].map((filter) => (
              <button
                key={filter}
                class={filter === 'All' ? 'btn btn-primary' : 'btn btn-secondary'}
                style={{ 
                  whiteSpace: 'nowrap',
                  padding: '8px 16px',
                  fontSize: '0.875rem',
                  minHeight: '36px'
                }}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Games List */}
          <div class="games-list">
            {games.map((game) => (
              <div key={game.id} class="card" style={{ 
                display: 'flex', 
                gap: '12px',
                padding: '12px'
              }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.5rem',
                  flexShrink: 0
                }}>
                  {game.emoji}
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ fontWeight: 600, marginBottom: '4px' }}>{game.name}</div>
                  <div style={{ fontSize: '0.813rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                    {game.category} • ⭐ {game.rating} • 👥 {game.players}
                  </div>
                </div>
                <button class="btn btn-primary" style={{ 
                  alignSelf: 'center',
                  padding: '8px 16px',
                  fontSize: '0.875rem',
                  minHeight: '36px'
                }}>
                  Play
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }
})
