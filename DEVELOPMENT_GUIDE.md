# 🎰 Casino Mobile Development Guide

## 📋 Best Practices for Scalable Development

### 1. Component Organization

#### Keep Components Small
- Each component should do ONE thing well
- If a component exceeds 200 lines, consider breaking it down
- Extract reusable logic into composables

#### File Naming Convention
```
- PascalCase for components: GameCard.tsx, WalletCard.tsx
- camelCase for utilities: gameUtils.ts, formatCurrency.ts
- kebab-case for CSS: mobile-casino.css
```

### 2. Mobile-First Development

#### Touch Targets
```tsx
// ✅ GOOD - Minimum 48px height
<button style={{ minHeight: '48px', padding: '12px 24px' }}>
  Play Now
</button>

// ❌ BAD - Too small for touch
<button style={{ height: '32px' }}>
  Play Now
</button>
```

#### Performance
- Use CSS transforms for animations (not width/height)
- Lazy load images with `loading="lazy"`
- Avoid heavy JavaScript on scroll events
- Use `will-change` sparingly

```tsx
// Optimize animations
const gameCard = {
  transition: 'transform 0.2s ease',
  willChange: 'transform' // Only when animating
}
```

### 3. State Management

#### When to Use What
- **Local State (ref/reactive)**: UI state, form inputs, toggles
- **Props**: Parent-to-child data flow
- **Composables**: Shared logic across components
- **Pinia (future)**: Global app state, user data, game state

```tsx
// Example: Game state composable
import { ref } from 'vue'

export function useGame() {
  const balance = ref(1000)
  const isPlaying = ref(false)
  
  const placeBet = (amount: number) => {
    if (balance.value >= amount) {
      balance.value -= amount
      isPlaying.value = true
    }
  }
  
  return { balance, isPlaying, placeBet }
}
```

### 4. TypeScript Best Practices

#### Define Interfaces
```tsx
// Good: Explicit types
interface Game {
  id: string
  name: string
  category: 'slots' | 'table' | 'arcade'
  rating: number
  minBet: number
}

// Use in component
const games = ref<Game[]>([])
```

#### Props with Types
```tsx
interface GameCardProps {
  game: Game
  onClick?: (game: Game) => void
}

export default defineComponent({
  props: {
    game: {
      type: Object as PropType<Game>,
      required: true
    }
  }
})
```

### 5. CSS Architecture

#### Use CSS Variables
```css
/* ✅ GOOD - Easy to theme */
.button {
  background: var(--accent-gold);
  padding: var(--spacing-md);
}

/* ❌ BAD - Hard-coded values */
.button {
  background: #ffd700;
  padding: 16px;
}
```

#### Mobile Breakpoints
```css
/* Base styles for mobile (360-430px) */
.game-grid {
  grid-template-columns: repeat(2, 1fr);
}

/* Tablet and up */
@media (min-width: 768px) {
  .game-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Desktop */
@media (min-width: 1024px) {
  .game-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

### 6. API Integration (Future)

#### Structure
```
src/
├── api/
│   ├── client.ts        # Axios/fetch setup
│   ├── games.ts         # Game endpoints
│   ├── wallet.ts        # Wallet endpoints
│   └── auth.ts          # Authentication
```

#### Example API Service
```tsx
// src/api/games.ts
import { apiClient } from './client'

export interface Game {
  id: string
  name: string
  // ... other fields
}

export const gamesApi = {
  getAll: () => apiClient.get<Game[]>('/games'),
  getById: (id: string) => apiClient.get<Game>(`/games/${id}`),
  play: (id: string, bet: number) => apiClient.post(`/games/${id}/play`, { bet })
}
```

#### Usage in Component
```tsx
import { ref, onMounted } from 'vue'
import { gamesApi } from '@/api/games'

export default defineComponent({
  setup() {
    const games = ref<Game[]>([])
    const loading = ref(true)
    
    onMounted(async () => {
      try {
        const response = await gamesApi.getAll()
        games.value = response.data
      } catch (error) {
        console.error('Failed to load games:', error)
      } finally {
        loading.value = false
      }
    })
    
    return { games, loading }
  }
})
```

### 7. Error Handling

```tsx
// Create error boundary component
const ErrorBoundary = defineComponent({
  setup(_, { slots }) {
    const error = ref<Error | null>(null)
    
    const handleError = (err: Error) => {
      error.value = err
      console.error(err)
    }
    
    return () => {
      if (error.value) {
        return (
          <div class="error-screen">
            <h2>Something went wrong</h2>
            <button onClick={() => error.value = null}>
              Try Again
            </button>
          </div>
        )
      }
      return slots.default?.()
    }
  }
})
```

### 8. Testing Strategy (Future)

#### Unit Tests
```bash
npm install -D vitest @vue/test-utils
```

```tsx
// GameCard.spec.ts
import { mount } from '@vue/test-utils'
import GameCard from '@/components/casino/GameCard'

describe('GameCard', () => {
  it('renders game name', () => {
    const wrapper = mount(GameCard, {
      props: {
        emoji: '🎰',
        name: 'Mega Slots',
        rating: 4.8
      }
    })
    expect(wrapper.text()).toContain('Mega Slots')
  })
})
```

### 9. Security Considerations

#### Never Store Sensitive Data in Frontend
```tsx
// ❌ BAD
const API_KEY = 'sk_live_xxxxx'

// ✅ GOOD - Use environment variables
const API_URL = import.meta.env.VITE_API_URL
```

#### Validate All Inputs
```tsx
const placeBet = (amount: number) => {
  // Validate
  if (amount < minBet || amount > maxBet) {
    throw new Error('Invalid bet amount')
  }
  if (amount > balance.value) {
    throw new Error('Insufficient balance')
  }
  
  // Process bet
  processBet(amount)
}
```

### 10. Performance Optimization

#### Lazy Load Routes (Future with Vue Router)
```tsx
const routes = [
  {
    path: '/',
    component: () => import('@/pages/Home.tsx')
  },
  {
    path: '/games',
    component: () => import('@/pages/Games.tsx')
  }
]
```

#### Virtualize Long Lists
For lists with 100+ items, use virtual scrolling:
```bash
npm install vue-virtual-scroller
```

#### Image Optimization
```tsx
// Use WebP with fallback
<picture>
  <source srcset="game.webp" type="image/webp" />
  <img src="game.png" alt="Game" loading="lazy" />
</picture>
```

### 11. Accessibility

```tsx
// Add ARIA labels
<button 
  aria-label="Deposit money"
  onClick={handleDeposit}
>
  💰 Deposit
</button>

// Keyboard navigation
<div 
  tabIndex={0}
  onKeyPress={(e) => e.key === 'Enter' && handleClick()}
>
  Game Card
</div>
```

### 12. Git Workflow

```bash
# Feature branches
git checkout -b feature/add-roulette-game
git checkout -b fix/wallet-display-bug

# Commit messages
git commit -m "feat: add roulette game component"
git commit -m "fix: wallet balance display on iOS"
git commit -m "style: update button hover states"
```

### 13. Environment Setup

Create `.env` files:

```bash
# .env.development
VITE_API_URL=http://localhost:3000/api
VITE_ENABLE_MOCK=true

# .env.production
VITE_API_URL=https://api.casino.com
VITE_ENABLE_MOCK=false
```

### 14. Documentation

Always document complex components:

```tsx
/**
 * GameCard Component
 * 
 * Displays a casino game with image, name, rating, and tags.
 * 
 * @example
 * <GameCard
 *   emoji="🎰"
 *   name="Mega Slots"
 *   rating={4.8}
 *   tag="Hot"
 *   onClick={() => console.log('Play')}
 * />
 * 
 * @param emoji - Game icon/emoji
 * @param name - Display name of the game
 * @param rating - User rating (0-5)
 * @param tag - Optional badge (Hot, New, VIP)
 * @param onClick - Callback when card is clicked
 */
```

## 🚀 Deployment Checklist

- [ ] Run `npm run build`
- [ ] Test production build locally with `npm run preview`
- [ ] Check bundle size with `vite-bundle-visualizer`
- [ ] Optimize images (WebP, compression)
- [ ] Enable gzip/brotli compression
- [ ] Set up CDN for static assets
- [ ] Configure caching headers
- [ ] Test on real mobile devices
- [ ] Verify SSL certificate
- [ ] Set up error monitoring (Sentry)

## 📚 Recommended Reading

- [Vue 3 Docs](https://vuejs.org)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Mobile Web Best Practices](https://web.dev/mobile/)
- [Vite Guide](https://vitejs.dev/guide/)

---

**Happy coding! 🎰🚀**
