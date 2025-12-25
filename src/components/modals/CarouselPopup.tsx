import { defineComponent, ref, computed, onMounted, onUnmounted, type PropType } from 'vue'
import { X } from '../ui/Icons'

interface PopupImage {
  id: string
  url: string
  isPinned?: boolean
}

export default defineComponent({
  name: 'CarouselPopup',
  props: {
    images: {
      type: Array as PropType<PopupImage[]>,
      required: true
    }
  },
  emits: ['close'],
  setup(props, { emit }) {
    const currentIndex = ref(0)
    const touchStartX = ref(0)
    const touchEndX = ref(0)
    const isDragging = ref(false)

    const displayImages = computed(() => props.images.slice(0, 4))
    const autoTimer = ref<number | null>(null)

    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches.item(0)
      if (!touch) return
      touchStartX.value = touch.clientX
      isDragging.value = true
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging.value) return
      const touch = e.touches.item(0)
      if (!touch) return
      touchEndX.value = touch.clientX
    }

    const handleTouchEnd = () => {
      if (!isDragging.value) return
      
      const diff = touchStartX.value - touchEndX.value
      const threshold = 50
      const len = displayImages.value.length

      if (len > 1 && Math.abs(diff) > threshold) {
        if (diff > 0) {
          // Swipe left - next (wrap)
          currentIndex.value = (currentIndex.value + 1) % len
        } else {
          // Swipe right - previous (wrap)
          currentIndex.value = (currentIndex.value - 1 + len) % len
        }
      }

      isDragging.value = false
    }

    const goToSlide = (index: number) => {
      currentIndex.value = index
    }

    // Auto-advance with infinite loop
    onMounted(() => {
      const len = displayImages.value.length
      if (len > 1) {
        autoTimer.value = window.setInterval(() => {
          currentIndex.value = (currentIndex.value + 1) % displayImages.value.length
        }, 3000)
      }
    })

    onUnmounted(() => {
      if (autoTimer.value) {
        clearInterval(autoTimer.value)
      }
    })

    const handleBackdropClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).classList.contains('popup-backdrop')) {
        emit('close')
      }
    }

    return () => (
      <div 
        class="popup-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fade-in"
        onClick={handleBackdropClick}
      >
        <div 
          class="relative bg-soft-black rounded-2xl shadow-2xl max-w-md w-[92%] mx-4 overflow-hidden"
          style={{
            animation: 'slideUpScale 0.3s ease-out'
          }}
        >
          {/* Close Button */}
          <button
            onClick={() => emit('close')}
            class="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-deep-charcoal/80 hover:bg-deep-charcoal rounded-full transition-colors"
            aria-label="Close"
          >
            <X size={20} class="text-white" />
          </button>

          {/* Carousel Container */}
          <div 
            class="relative overflow-hidden"
            onTouchstart={handleTouchStart}
            onTouchmove={handleTouchMove}
            onTouchend={handleTouchEnd}
          >
            <div 
              class="flex transition-transform duration-300 ease-out"
              style={{ transform: `translateX(-${currentIndex.value * 100}%)` }}
            >
              {displayImages.value.map((image) => (
                <div 
                  key={image.id}
                  class="min-w-full flex-shrink-0 bg-deep-charcoal flex items-center justify-center overflow-hidden"
                >
                  <img 
                    src={image.url}
                    alt="Popup content"
                    class="w-full h-full max-h-[60vh] max-w-[90vw] object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Indicators */}
          {displayImages.value.length > 1 && (
            <div class="flex justify-center gap-2 py-4 bg-deep-charcoal/50">
              {displayImages.value.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  class={[
                    'h-2 rounded-full transition-all duration-300',
                    currentIndex.value === index 
                      ? 'w-8 bg-electric' 
                      : 'w-2 bg-muted-grey/50 hover:bg-muted-grey'
                  ]}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }
})
