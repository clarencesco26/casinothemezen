import { defineComponent, ref, computed, watch, type PropType } from 'vue'
import BonusCard from './casino/BonusCard'

interface Game {
  id: string
  title: string
  category: string
  color: string
  link: string
  brandName?: string
  brandImage?: string
  prize?: string
  prizeDescription?: string
  isPinned?: boolean
}

interface SiteData {
  categories: string[]
  games: Game[]
  systemSettings: {
    redirectDomain?: string
  }
}

export default defineComponent({
  name: 'GameGrid',
  props: {
    siteData: {
      type: Object as PropType<SiteData>,
      required: true
    }
  },
  setup(props) {
    const selectedCategory = ref<string>(props.siteData.categories[0] || 'All Websites')
    const searchQuery = ref('')
    const displayedCount = ref(12)
    const gridRef = ref<HTMLElement | null>(null)

    const filteredGames = computed(() => {
      return props.siteData.games.filter(game => {
        const matchesCategory = selectedCategory.value === props.siteData.categories[0] || 
                               game.category === selectedCategory.value
        const matchesSearch = game.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
                             game.brandName?.toLowerCase().includes(searchQuery.value.toLowerCase())
        return matchesCategory && matchesSearch
      })
    })

    const visibleGames = computed(() => filteredGames.value.slice(0, displayedCount.value))

    // Reset pagination when filters change
    watch([selectedCategory, searchQuery], () => {
      displayedCount.value = 12
    })

    const scrollToTop = () => {
      if (gridRef.value) {
        gridRef.value.scrollIntoView({ behavior: 'smooth', block: 'start' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }

    return () => (
      <div ref={gridRef} class="p-6 transition-all duration-500 bg-deep-charcoal">
        {/* Hero Section */}
        <div class="mb-6 text-center animate-fade-in">
          <h1 class="text-3xl font-bold text-white mb-2">
            Discover Your Game
          </h1>
          <p class="text-muted-grey text-sm max-w-md mx-auto">
            Explore the best casino games and find your favorites. Play responsibly and enjoy the thrill.
          </p>
        </div>

        {/* Search Bar */}
        <div class="mb-4 animate-fade-in">
          <div class="relative">
            <input
              type="text"
              placeholder="Search games..."
              value={searchQuery.value}
              onInput={(e: any) => searchQuery.value = e.target.value}
              class="w-full bg-soft-black text-white placeholder-muted-grey px-4 py-3 pl-10 rounded-xl border border-soft-black focus:border-electric focus:outline-none focus:ring-1 focus:ring-electric transition-all"
            />
            <svg
              class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-grey"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8" stroke-width="2" />
              <path d="m21 21-4.35-4.35" stroke-width="2" stroke-linecap="round" />
            </svg>
          </div>
        </div>

        {/* Category Selection */}
        <div class="mb-4 animate-fade-in">
          <div class="grid grid-cols-2 gap-3">
            {props.siteData.categories.slice(0, 2).map((cat) => (
              <button
                key={cat}
                onClick={() => selectedCategory.value = cat}
                class={[
                  'py-3 px-4 rounded-xl font-medium text-sm transition-all',
                  selectedCategory.value === cat
                    ? 'bg-electric text-deep-charcoal'
                    : 'bg-soft-black text-muted-grey hover:text-white hover:border-electric border border-transparent'
                ]}
              >
                {cat}
              </button>
            ))}
            {props.siteData.categories[2] && (
              <button
                onClick={() => {
                  const cat = props.siteData.categories[2]
                  if (cat) selectedCategory.value = cat
                }}
                class={[
                  'col-span-2 py-3 px-4 rounded-xl font-medium text-sm transition-all',
                  selectedCategory.value === props.siteData.categories[2]
                    ? 'bg-electric text-deep-charcoal'
                    : 'bg-soft-black text-muted-grey hover:text-white hover:border-electric border border-transparent'
                ]}
              >
                {props.siteData.categories[2]}
              </button>
            )}
          </div>
        </div>

        {/* Section Title */}
        <div class="mb-4 animate-fade-in">
          <h2 class="text-xl font-semibold text-white">
            {selectedCategory.value}
          </h2>
          <p class="text-muted-grey text-sm">Relax and play responsibly</p>
        </div>

        {/* Bonus Cards */}
        <div class="space-y-3">
          {visibleGames.value.map((game, index) => {
            const gameLink = props.siteData.systemSettings.redirectDomain 
              ? `${props.siteData.systemSettings.redirectDomain}${game.link}`
              : game.link
            
            return (
              <BonusCard
                key={game.id}
                id={game.id}
                brandName={game.brandName || game.title}
                brandImage={game.brandImage || 'https://via.assets.so/img.jpg?w=120&h=40&bg=e5e7eb&f=gif'}
                title={game.title}
                prize={game.prize || game.brandName || game.title}
                prizeDescription={game.prizeDescription || game.category}
                href={gameLink}
                isPinned={game.isPinned || false}
                index={index}
              />
            )
          })}
        </div>

        {/* Show More */}
        {filteredGames.value.length > displayedCount.value && (
          <div class="text-center mt-4">
            <button
              class="text-electric font-semibold hover:underline"
              onClick={() => {
                displayedCount.value = Math.min(filteredGames.value.length, displayedCount.value + 12)
              }}
            >
              Show more
            </button>
          </div>
        )}

        {/* All items shown */}
        {filteredGames.value.length > 0 && filteredGames.value.length <= displayedCount.value && (
          <div class="text-center mt-4">
            <button
              class="text-electric font-semibold hover:underline"
              onClick={scrollToTop}
            >
              That's all, go back to the top
            </button>
          </div>
        )}

        {/* Empty State */}
        {filteredGames.value.length === 0 && (
          <div class="text-center py-12 animate-fade-in">
            <p class="text-muted-grey text-sm">No games found matching your search.</p>
          </div>
        )}

        {/* Spacer for bottom nav */}
        <div class="h-20" />
      </div>
    )
  }
})
