# 🚀 Quick Start Guide

## Your Vite + Vue 3 + TSX Casino Project is Ready!

### ✅ What's Been Set Up

1. **TSX/JSX Support** - Write Vue components with JSX syntax
2. **Mobile-First Design** - Optimized for 360-430px screens
3. **Casino Theme** - Dark theme with gold accents
4. **Component Library** - Reusable UI and casino-specific components
5. **Project Structure** - Organized folders for scalability

### 🎯 Getting Started

#### 1. Start Development Server
```bash
npm run dev
```

Your app is now running at:
- **Local**: http://localhost:5173
- **Mobile**: http://192.168.18.52:5173 (use your network IP)

#### 2. View Your App
Open the local URL in your browser to see the casino mobile website!

#### 3. Test on Your Phone
1. Make sure your phone is on the same WiFi network
2. Open http://YOUR_IP:5173 on your mobile browser
3. Add to home screen for app-like experience

### 📱 What You'll See

- **Wallet Card** - Balance display with deposit/bonus buttons
- **Game Grid** - 4 example casino games (Slots, Blackjack, Dice, Roulette)
- **Bottom Navigation** - Home, Games, Wallet, Profile tabs
- **Mobile-Optimized** - Touch-friendly buttons, smooth animations

### 🎨 Available Components

#### UI Components (`src/components/ui/`)
- **Button.tsx** - Primary, secondary, success, danger variants
- **Card.tsx** - Default and premium card styles
- **Modal.tsx** - Overlay modal component

#### Casino Components (`src/components/casino/`)
- **GameCard.tsx** - Display game with rating and tags
- **WalletCard.tsx** - Show balance and VIP points
- **BottomNav.tsx** - Bottom navigation bar

#### Pages (`src/pages/`)
- **Home.tsx** - Homepage with welcome, promotions, and games
- **Games.tsx** - Full game catalog with filters
- **Wallet.tsx** - Balance, stats, and transactions

### 🔧 Next Steps

#### Add Vue Router (Recommended)
```bash
npm install vue-router@4
```

Then create `src/router/index.ts`:
```tsx
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: () => import('@/pages/Home.tsx') },
  { path: '/games', component: () => import('@/pages/Games.tsx') },
  { path: '/wallet', component: () => import('@/pages/Wallet.tsx') }
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})
```

Update `src/main.ts`:
```tsx
import { createApp } from 'vue'
import App from './App'
import { router } from './router'

createApp(App)
  .use(router)
  .mount('#app')
```

#### Add State Management (Optional)
```bash
npm install pinia
```

#### Add Tailwind CSS (Optional)
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 📚 Documentation

- **README.md** - Full project documentation
- **DEVELOPMENT_GUIDE.md** - Best practices and patterns
- **This file** - Quick reference

### 🎰 Example Usage

#### Using GameCard Component
```tsx
import GameCard from '@/components/casino/GameCard'

<GameCard
  emoji="🎰"
  name="Mega Slots"
  rating={4.8}
  tag="Hot"
  onClick={() => console.log('Play game!')}
/>
```

#### Using Button Component
```tsx
import Button from '@/components/ui/Button'

<Button 
  variant="primary" 
  size="md" 
  onClick={handleDeposit}
>
  💰 Deposit
</Button>
```

#### Using Modal Component
```tsx
import { ref } from 'vue'
import Modal from '@/components/ui/Modal'

const showModal = ref(false)

<Modal 
  show={showModal.value} 
  title="Confirm Deposit"
  onClose={() => showModal.value = false}
>
  <p>Are you sure you want to deposit $100?</p>
  <button onClick={confirmDeposit}>Confirm</button>
</Modal>
```

### 🏗️ Build for Production

```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

### 🐛 Troubleshooting

**Server won't start?**
- Check if port 5173 is available
- Try `npm install` again

**TypeScript errors?**
- Run `npm run build` to see all errors
- Check that all imports use correct paths

**Mobile not connecting?**
- Ensure phone is on same WiFi
- Check firewall settings
- Try using IP address instead of localhost

### 🎉 You're All Set!

Start editing files and see changes instantly with hot module replacement (HMR).

**Happy coding! 🎰**

---

### 📞 Need Help?

- Check [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md) for detailed patterns
- Check [README.md](./README.md) for full documentation
- Vue 3 Docs: https://vuejs.org
- Vite Docs: https://vitejs.dev
