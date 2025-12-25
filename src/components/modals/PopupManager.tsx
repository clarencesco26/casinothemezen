import { defineComponent, ref, onMounted, watch } from 'vue'
import type { PropType } from 'vue'
import CarouselPopup from './CarouselPopup'
import SingleImagePopup from './SingleImagePopup'

interface PopupImage {
  id: string
  url: string
  isPinned?: boolean
}

interface SiteData {
  popups: {
    popup1: { images: PopupImage[] }
    popup2: { images: PopupImage[] }
    popup3: { images: PopupImage[] }
  }
}

export default defineComponent({
  name: 'PopupManager',
  props: {
    siteData: {
      type: Object as PropType<SiteData>,
      required: true
    }
  },
  setup(props) {
    const currentPopup = ref<number>(0) // 0 = none, 1 = first carousel, 2 = single, 3 = second carousel
    const showPopup = ref(false)

    const popup1Images = ref<PopupImage[]>([])
    const popup2Images = ref<PopupImage[]>([])
    const popup3Images = ref<PopupImage[]>([])
    const selectedSingleImage = ref<PopupImage | null>(null)

    // Sort images: pinned first, then randomize the rest
    const sortImages = (images: PopupImage[]): PopupImage[] => {
      const pinned = images.filter(img => img.isPinned)
      const unpinned = images.filter(img => !img.isPinned)
      
      // Shuffle unpinned images
      for (let i = unpinned.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [unpinned[i], unpinned[j]] = [unpinned[j]!, unpinned[i]!]
      }
      
      return [...pinned, ...unpinned]
    }

    // Initialize popup flow
    onMounted(() => {
      if (props.siteData.popups) {
        // Load and sort images from site data
        popup1Images.value = sortImages(props.siteData.popups.popup1?.images || [])
        popup3Images.value = sortImages(props.siteData.popups.popup3?.images || [])
        
        // Randomly select one image for popup 2
        const popup2Imgs = props.siteData.popups.popup2?.images || []
        if (popup2Imgs.length > 0) {
          const randomIndex = Math.floor(Math.random() * popup2Imgs.length)
          const selectedImg = popup2Imgs[randomIndex]
          if (selectedImg) {
            selectedSingleImage.value = selectedImg
          }
        }

        // Only start if we have images
        if (popup1Images.value.length > 0) {
          currentPopup.value = 1
          showPopup.value = true
          document.body.style.overflow = 'hidden'
        }
      }
    })

    // Watch for popup changes to manage body scroll
    watch([showPopup, currentPopup], ([show, popup]) => {
      if (show && popup > 0) {
        document.body.style.overflow = 'hidden'
      } else {
        document.body.style.overflow = ''
      }
    })

    const handleClosePopup = () => {
      showPopup.value = false
      
      setTimeout(() => {
        if (currentPopup.value === 1) {
          // Move to popup 2
          currentPopup.value = 2
          showPopup.value = true
        } else if (currentPopup.value === 2) {
          // Move to popup 3
          currentPopup.value = 3
          showPopup.value = true
        } else if (currentPopup.value === 3) {
          // All popups completed
          currentPopup.value = 0
          document.body.style.overflow = ''
        }
      }, 300) // Match animation duration
    }

    return () => (
      <>
        {showPopup.value && currentPopup.value === 1 && (
          <CarouselPopup
            images={popup1Images.value}
            onClose={handleClosePopup}
          />
        )}
        
        {showPopup.value && currentPopup.value === 2 && selectedSingleImage.value && (
          <SingleImagePopup
            image={selectedSingleImage.value}
            onClose={handleClosePopup}
          />
        )}
        
        {showPopup.value && currentPopup.value === 3 && (
          <CarouselPopup
            images={popup3Images.value}
            onClose={handleClosePopup}
          />
        )}
      </>
    )
  }
})
