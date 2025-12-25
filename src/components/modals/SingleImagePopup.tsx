import { defineComponent } from 'vue'
import type { PropType } from 'vue'
import { X } from '../ui/Icons'

interface PopupImage {
  id: string
  url: string
  isPinned?: boolean
}

export default defineComponent({
  name: 'SingleImagePopup',
  props: {
    image: {
      type: Object as PropType<PopupImage>,
      required: true
    }
  },
  emits: ['close'],
  setup(props, { emit }) {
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
          class="relative bg-soft-black rounded-2xl shadow-2xl max-w-sm w-[85%] mx-4 overflow-hidden"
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

          {/* Large Image */}
          <div class="relative bg-deep-charcoal">
            <img 
              src={props.image.url}
              alt="Featured content"
              class="w-full h-auto max-h-[80vh] object-contain"
            />
          </div>
        </div>
      </div>
    )
  }
})
