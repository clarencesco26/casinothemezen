# Casino Theme Zen - Mobile Casino Website

A modern, mobile-first casino website built with **Vite + Vue 3 + TypeScript + TSX**.

## 🚀 Tech Stack

- **Vue 3** - Progressive JavaScript framework
- **TypeScript** - Type safety
- **TSX/JSX** - Component syntax
- **Vite** - Lightning-fast build tool
- **Mobile-First** - Optimized for 360-430px screens

## 📁 Project Structure

```
src/
├── assets/
│   ├── images/          # Game images, banners
│   └── icons/           # UI icons
│
├── components/
│   ├── ui/              # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Modal.tsx
│   │
│   └── casino/          # Casino-specific components
│       ├── GameCard.tsx
│       ├── WalletCard.tsx
│       └── BottomNav.tsx
│
├── layouts/
│   └── MobileLayout.tsx # Main layout wrapper
│
├── pages/
│   ├── Home.tsx         # Homepage
│   ├── Games.tsx        # Games catalog
│   └── Wallet.tsx       # Wallet/transactions
│
├── router/
│   └── index.ts         # Vue Router config (to be added)
│
├── styles/
│   ├── base.css         # CSS variables & reset
│   └── mobile.css       # Mobile components
│
├── App.tsx              # Root component
└── main.ts              # App entry point
```

## 🎨 Design System

### Color Palette
- **Primary Background**: `#0b0f1a`
- **Secondary Background**: `#151b2b`
- **Card Background**: `#1a2332`
- **Accent Gold**: `#ffd700`
- **Accent Red**: `#ff3366`
- **Accent Green**: `#00ff88`

### Components
- ✅ Button (primary, secondary, success, danger)
- ✅ Card (default, premium)
- ✅ Modal
- ✅ GameCard
- ✅ WalletCard
- ✅ BottomNav

## 📦 Installation

```bash
npm install
```

## 🧪 Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Test on Mobile Device

1. Find your local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Open `http://YOUR_IP:5173` on your phone

## 🏗️ Build for Production

```bash
npm run build
```

## 📱 Mobile-First Best Practices

1. **Touch Targets**: Minimum 48px height for buttons
2. **Safe Areas**: Supports iPhone notch/dynamic island
3. **Performance**: Lightweight animations, optimized images
4. **Scrolling**: Custom scrollbar, pull-to-refresh disabled
5. **Responsive**: Works on 360px - 430px screens

## 🎰 Casino Features

### Implemented
- ✅ Wallet/Balance display
- ✅ Game cards with ratings
- ✅ Bottom navigation
- ✅ Premium card styling
- ✅ Transaction history

### To Add
- 🔲 Vue Router integration
- 🔲 API integration
- 🔲 Real game logic
- 🔲 User authentication
- 🔲 Payment gateway
- 🔲 PWA support

## 🔧 Configuration

### Enable JSX/TSX
Already configured in `tsconfig.app.json`:
```json
{
  "jsx": "preserve",
  "jsxImportSource": "vue"
}
```

### Vite Config
Mobile access enabled in `vite.config.ts`:
```ts
server: {
  host: true, // Access from mobile devices
  port: 5173
}
```

## 📝 Component Examples

### Using GameCard
```tsx
import GameCard from '@/components/casino/GameCard'

<GameCard
  emoji="🎰"
  name="Mega Slots"
  rating={4.8}
  tag="Hot"
  onClick={() => console.log('Play game')}
/>
```

### Using Button
```tsx
import Button from '@/components/ui/Button'

<Button variant="primary" size="md" onClick={handleDeposit}>
  💰 Deposit
</Button>
```

## 🚀 Next Steps

1. **Add Vue Router**
   ```bash
   npm install vue-router@4
   ```

2. **Add State Management** (Pinia)
   ```bash
   npm install pinia
   ```

3. **Add Tailwind CSS** (optional)
   ```bash
   npm install -D tailwindcss postcss autoprefixer
   ```

4. **PWA Support**
   ```bash
   npm install -D vite-plugin-pwa
   ```

## 📄 License

MIT

---

**Built with ❤️ for mobile casino gaming**
