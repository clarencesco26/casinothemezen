import { defineComponent, ref, onMounted, onUnmounted } from 'vue'
import Header from './components/Header'
import GameGrid from './components/GameGrid'
import Footer from './components/casino/BottomNav'
import PopupManager from './components/modals/PopupManager'

export default defineComponent({
  name: 'App',
  setup() {
    // Shared state
    const showBanner = ref(true)
    const siteData = ref<any>(null)
    const isLoading = ref(true)

    const mapImage = (img: any, idx: number) => ({
      id: String(img?.id ?? idx),
      url: img?.imageUrl ?? img?.url ?? '',
      isPinned: img?.isPinned ?? false
    })

    const normalizeSiteData = (raw: any) => {
      const palette = ['#8B5CF6', '#EC4899', '#F59E0B', '#10B981', '#3B82F6', '#EF4444', '#F97316', '#06B6D4']
      const data = raw?.success ? raw.data : raw || {}

      const systemSettings = data.systemSettings ?? {}

      const categories = Array.isArray(data.categories)
        ? data.categories.map((c: any) => c?.title ?? c).filter(Boolean)
        : Array.isArray(data?.categories)
          ? data.categories
          : ['All Websites']

      const gamesFromBoards = Array.isArray(data.categories)
        ? data.categories.flatMap((cat: any, catIndex: number) => {
            const categoryTitle = cat?.title ?? `Category ${catIndex + 1}`
            return (cat?.boards ?? []).map((board: any, boardIndex: number) => {
              const color = palette[(boardIndex + catIndex) % palette.length]
              const href = board?.href ?? '#'
              const link = systemSettings.redirectDomain ? `${systemSettings.redirectDomain}${href}` : href
              return {
                id: String(board?.id ?? `${catIndex}-${boardIndex}`),
                title: board?.title ?? board?.brandName ?? categoryTitle,
                brandName: board?.brandName ?? board?.title ?? categoryTitle,
                brandImage: board?.brandImage ?? '',
                prize: board?.prize ?? board?.brandName ?? board?.title ?? '',
                prizeDescription: board?.prizeDescription ?? '',
                isPinned: Boolean(board?.isPinned),
                category: categoryTitle,
                color,
                link
              }
            })
          })
        : []

      const baseGames = Array.isArray(data.games) && data.games.length > 0 ? data.games : gamesFromBoards

      // Ensure we have enough samples (up to 36) by duplicating existing entries with unique ids
      let games = baseGames
      if (games.length > 0 && games.length < 36) {
        const padded: any[] = []
        const repeats = Math.ceil(36 / games.length)
        for (let r = 0; r < repeats; r++) {
          games.forEach((g: any, idx: number) => {
            padded.push({
              ...g,
              id: `${g.id}-dup-${r}-${idx}`,
              title: r === 0 ? g.title : `${g.title} (${r + 1})`,
              brandName: g.brandName ?? g.title,
              prize: g.prize ?? g.brandName ?? g.title
            })
          })
        }
        games = padded.slice(0, 36)
      }

      const popups = data.popups
        ? {
            popup1: { images: (data.popups.first ?? data.popups.popup1 ?? []).map(mapImage) },
            popup2: { images: (data.popups.bigSingle ?? data.popups.popup2 ?? []).map(mapImage) },
            popup3: { images: (data.popups.second ?? data.popups.popup3 ?? []).map(mapImage) }
          }
        : { popup1: { images: [] }, popup2: { images: [] }, popup3: { images: [] } }

      const banners = data.banners ?? {
        topBanner: data.textBanners?.header?.[0]?.title ?? '🎉 Welcome!',
        footerBanner: data.textBanners?.footer?.[0]?.title ?? '🎰 Play Responsibly • 18+ Only'
      }

      const footer = data.footer ?? {
        copyright: data.site?.themeName ? `© 2025 ${data.site.themeName}. All rights reserved.` : '© 2025 ZenCasino. All rights reserved.'
      }

      return {
        systemSettings,
        banners,
        categories: categories.length ? categories : ['All Websites'],
        games,
        popups,
        footer
      }
    }

    // Load site.json
    const loadSiteData = async () => {
      try {
        const response = await fetch('/site.json')
        const json = await response.json()
        siteData.value = normalizeSiteData(json)
      } catch (error) {
        console.error('Failed to load site.json:', error)
        // Fallback data
        siteData.value = normalizeSiteData({
          systemSettings: {},
          banners: { topBanner: '🎉 Welcome!', footerBanner: '🎰 Play Responsibly' },
          categories: ['All Websites'],
          games: [],
          popups: { popup1: { images: [] }, popup2: { images: [] }, popup3: { images: [] } },
          footer: { copyright: '© 2025 ZenCasino. All rights reserved.' }
        })
      } finally {
        isLoading.value = false
      }
    }

    onMounted(() => {
      loadSiteData()
    })

    // Scroll direction detection
    let lastScrollY = 0
    let ticking = false
    let scrollTimeout: number | null = null

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY

          // Clear any existing timeout
          if (scrollTimeout) {
            clearTimeout(scrollTimeout)
          }

          // Debounce state updates slightly to reduce re-renders
          scrollTimeout = window.setTimeout(() => {
            // Show banner when scrolling up, hide when scrolling down
            if (currentScrollY > lastScrollY && currentScrollY > 50) {
              // Scrolling down
              if (showBanner.value) showBanner.value = false
            } else if (currentScrollY < lastScrollY) {
              // Scrolling up
              if (!showBanner.value) showBanner.value = true
            }

            lastScrollY = currentScrollY
          }, 10)

          ticking = false
        })
        ticking = true
      }
    }

    onMounted(() => {
      window.addEventListener('scroll', handleScroll, { passive: true })
    })

    onUnmounted(() => {
      window.removeEventListener('scroll', handleScroll)
    })

    return () => (
      <div class="min-h-screen bg-deep-charcoal font-sans text-white selection:bg-electric selection:text-deep-charcoal">
        {isLoading.value ? (
          <div class="flex items-center justify-center min-h-screen">
            <div class="text-electric text-lg">Loading...</div>
          </div>
        ) : (
          <>
            {/* Popup System */}
            <PopupManager siteData={siteData.value} />
            
            <div class="mx-auto max-w-md min-h-screen bg-soft-black shadow-2xl relative">
              {/* Sticky Banner & Header */}
              <div class="sticky top-0 z-50 bg-soft-black">
                {/* Top Banner with scroll-aware visibility */}
                <div 
                  class={[
                    'bg-electric text-deep-charcoal text-center text-sm font-medium',
                    'transform transition-transform duration-300 ease-out',
                    'py-2 px-6',
                    showBanner.value ? 'translate-y-0' : '-translate-y-full'
                  ]}
                  style={{ 
                    position: showBanner.value ? 'relative' : 'absolute',
                    width: '100%',
                    willChange: 'transform'
                  }}
                >
                  {siteData.value?.banners?.topBanner || '🎉 Welcome!'}
                </div>
                <Header />
              </div>

              {/* Main Content */}
              <main class="relative z-0">
                <GameGrid siteData={siteData.value} />
              </main>

              {/* Footer */}
              <Footer siteData={siteData.value} />
            </div>
          </>
        )}
      </div>
    )
  }
})
