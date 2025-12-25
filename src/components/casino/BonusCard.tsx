import { defineComponent, ref, onMounted } from 'vue'

export default defineComponent({
  name: 'BonusCard',
  props: {
    id: {
      type: [String, Number],
      required: true
    },
    brandName: {
      type: String,
      required: true
    },
    brandImage: {
      type: String,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    prize: {
      type: String,
      required: true
    },
    prizeDescription: {
      type: String,
      default: ''
    },
    href: {
      type: String,
      required: true
    },
    isPinned: {
      type: Boolean,
      default: false
    },
    index: {
      type: Number,
      default: 0
    }
  },
  setup(props) {
    const isVisible = ref(false)

    onMounted(() => {
      setTimeout(() => {
        isVisible.value = true
      }, props.index * 20)
    })

    const handleClick = () => {
      window.location.href = props.href
    }

    return () => (
      <div
        onClick={handleClick}
        class={[
          'relative group cursor-pointer rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-electric/20',
          isVisible.value ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
        ]}
      >
        {/* Dark gradient background */}
        <div class="absolute inset-0 bg-gradient-to-br from-[#0a3d2e] via-[#071f1a] to-[#050f0d] opacity-90" />
        
        {/* Border gradient effect */}
        <div class="absolute inset-0 bg-gradient-to-r from-electric/20 via-transparent to-electric/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Content */}
        <div class="relative flex items-center gap-3 p-4">
          {/* Left: Brand Logo and Name */}
          <div class="flex-shrink-0 flex flex-col items-center w-[120px]">
            <div class="w-full h-[40px] flex items-center justify-center">
              <img
                src={props.brandImage}
                alt={props.brandName}
                class="w-full h-full object-contain"
              />
            </div>
            <p class="text-[11px] text-white text-center mt-1 font-semibold truncate w-full tracking-wide">
              {props.brandName}
            </p>
          </div>

          {/* Center: Bonus Info - Takes available space */}
          <div class="flex-1 min-w-0 pr-2">
            <div class="flex items-center gap-2 flex-wrap mb-1">
              <h3 class="text-xl font-bold text-electric leading-none">
                {props.prize}
              </h3>
            </div>
            <p class="text-xs font-semibold text-white/95 line-clamp-1 mb-0.5">
              {props.title}
            </p>
            {props.prizeDescription && (
              <p class="text-[10px] text-muted-grey/80 line-clamp-1">
                {props.prizeDescription}
              </p>
            )}
          </div>

          {/* Right: CTA Button */}
          <div class="flex-shrink-0">
            <button
              class="px-4 py-2 bg-gradient-to-r from-electric to-[#3dd68d] text-deep-charcoal font-semibold text-xs rounded-lg shadow-lg shadow-electric/30 hover:shadow-electric/50 hover:scale-105 transition-all duration-300 whitespace-nowrap"
              onClick={(e) => {
                e.stopPropagation()
                window.location.href = props.href
              }}
            >
              Bonus Al
            </button>
          </div>
        </div>

        {/* Decorative shine effect */}
        <div class="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
      </div>
    )
  }
})
