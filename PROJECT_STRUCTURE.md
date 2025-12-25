# 📂 Project Structure

```
casinothemezen/
│
├── 📄 index.html                 # HTML entry point
├── 📄 package.json              # Dependencies & scripts
├── 📄 vite.config.ts            # Vite configuration (JSX enabled)
├── 📄 tsconfig.json             # TypeScript root config
├── 📄 tsconfig.app.json         # App TypeScript config (JSX enabled)
├── 📄 tsconfig.node.json        # Node TypeScript config
│
├── 📄 README.md                 # Full project documentation
├── 📄 QUICKSTART.md             # Quick start guide
├── 📄 DEVELOPMENT_GUIDE.md      # Best practices & patterns
│
├── 📁 public/                   # Static assets
│
└── 📁 src/
    │
    ├── 📄 main.ts               # App entry point
    ├── 📄 App.tsx               # Root component (TSX)
    │
    ├── 📁 assets/               # Media files
    │   ├── 📁 images/           # Game images, banners
    │   └── 📁 icons/            # UI icons
    │
    ├── 📁 styles/               # Global styles
    │   ├── 📄 base.css          # CSS variables, reset, typography
    │   └── 📄 mobile.css        # Mobile components & utilities
    │
    ├── 📁 components/           # Reusable components
    │   │
    │   ├── 📁 ui/               # Generic UI components
    │   │   ├── 📄 Button.tsx    # Button with variants
    │   │   ├── 📄 Card.tsx      # Card wrapper
    │   │   └── 📄 Modal.tsx     # Modal overlay
    │   │
    │   └── 📁 casino/           # Casino-specific components
    │       ├── 📄 GameCard.tsx      # Game display card
    │       ├── 📄 WalletCard.tsx    # Balance display
    │       └── 📄 BottomNav.tsx     # Bottom navigation
    │
    ├── 📁 layouts/              # Layout components
    │   └── 📄 MobileLayout.tsx  # Main mobile layout
    │
    ├── 📁 pages/                # Page components
    │   ├── 📄 Home.tsx          # Homepage
    │   ├── 📄 Games.tsx         # Games catalog
    │   └── 📄 Wallet.tsx        # Wallet page
    │
    └── 📁 router/               # Vue Router (to be added)
        └── 📄 index.ts          # Router configuration
```

## 🎯 Component Hierarchy

```
App.tsx (Root)
│
├── Header Section
│   └── Title
│
├── Main Content
│   │
│   ├── WalletCard
│   │   ├── Balance Display
│   │   └── Action Buttons
│   │
│   ├── Quick Actions
│   │   ├── Deposit Button
│   │   └── Bonuses Button
│   │
│   └── Games Grid
│       ├── GameCard (Slots)
│       ├── GameCard (Blackjack)
│       ├── GameCard (Dice)
│       └── GameCard (Roulette)
│
└── BottomNav
    ├── Home Tab
    ├── Games Tab
    ├── Wallet Tab
    └── Profile Tab
```

## 🔄 Data Flow (Future with Router)

```
User Interaction
      ↓
  Component
      ↓
   Event Handler
      ↓
  State Update (ref/reactive)
      ↓
  Re-render (Vue Reactivity)
```

## 📦 Build Output

```
dist/
├── index.html
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── [other assets]
└── [static files from public/]
```

## 🎨 Component Relationships

### UI Components (Generic)
```
Button ──┐
Card ────┼──→ Used by multiple pages
Modal ───┘
```

### Casino Components (Specific)
```
GameCard ────┬──→ Used in Home, Games
WalletCard ──┼──→ Used in Home, Wallet
BottomNav ───┴──→ Used in App root
```

### Pages
```
Home ────┬──→ Uses: WalletCard, GameCard, BottomNav
Games ───┼──→ Uses: GameCard, Button, BottomNav
Wallet ──┴──→ Uses: WalletCard, Card, BottomNav
```

## 🔧 Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite build config, plugins, server settings |
| `tsconfig.json` | Root TypeScript config |
| `tsconfig.app.json` | App-specific TypeScript (JSX enabled) |
| `tsconfig.node.json` | Node.js TypeScript config |
| `package.json` | Dependencies, scripts, project metadata |

## 🎯 Feature Modules (Future)

```
src/
├── api/              # API integration
│   ├── client.ts
│   ├── games.ts
│   └── wallet.ts
│
├── composables/      # Reusable logic
│   ├── useGame.ts
│   └── useWallet.ts
│
├── stores/           # Pinia stores
│   ├── user.ts
│   └── games.ts
│
└── types/            # TypeScript types
    ├── game.ts
    └── wallet.ts
```

## 📱 Mobile-First CSS Structure

```
base.css
├── CSS Variables (colors, spacing, etc.)
├── Reset & Normalize
├── Typography
├── Scrollbar
└── Safe Area Support

mobile.css
├── Card Styles
├── Button Styles
├── Game Components
├── Bottom Navigation
├── Modal/Overlay
└── Responsive Grid
```

## 🚀 Development Workflow

```
1. npm run dev        → Start dev server
2. Edit files         → Changes hot-reload
3. Test on mobile     → Use network URL
4. npm run build      → Build for production
5. npm run preview    → Test production build
```

---

**This structure is designed for:**
- ✅ Easy navigation
- ✅ Scalable architecture
- ✅ Clear separation of concerns
- ✅ Mobile-first development
- ✅ Future feature expansion
