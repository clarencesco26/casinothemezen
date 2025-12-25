import { defineComponent, ref, onMounted } from 'vue'
import { Play } from '../ui/Icons'

export default defineComponent({
  name: 'GameCard',
  props: {
    title: {
      type: String,
      required: true
    },
    category: {
      type: String,
      required: true
    },
    color: {
      type: String,
      required: true
    },
    index: {
      type: Number,
      default: 0
    },
    link: {
      type: String,
      default: '#'
    }
  },
  setup(props) {
    const isVisible = ref(false)

    onMounted(() => {
      // Trigger animation after mount with staggered delay
      setTimeout(() => {
        isVisible.value = true
      }, props.index * 50)
    })

    const handleClick = () => {
      window.location.href = props.link
    }

    return () => (
      <div 
        onClick={handleClick}
        class={[
          'group relative aspect-square rounded-3xl overflow-hidden bg-deep-charcoal shadow-sm hover:shadow-md hover:shadow-electric/20 transition-all duration-500 cursor-pointer border border-soft-black hover:border-electric/50',
          isVisible.value ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
        ]}
      >
        {/* Background with soft gradient */}
        <div 
          class="absolute inset-0 opacity-20" 
          style={{ backgroundColor: props.color }}
        />

        {/* Content */}
        <div class="absolute inset-0 p-4 flex flex-col justify-between">
          <div class="flex justify-end">
            <div class="w-8 h-8 rounded-full bg-electric/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Play size={14} class="text-electric" />
            </div>
          </div>

          <div>
            <span class="text-[10px] uppercase tracking-wider text-muted-grey font-medium">
              {props.category}
            </span>
            <h3 class="text-white font-semibold text-lg leading-tight mt-0.5">
              {props.title}
            </h3>
          </div>
        </div>

        {/* Decorative Circle */}
        <div 
          class={`absolute -bottom-4 -right-4 w-24 h-24 rounded-full ${props.color} opacity-10 blur-xl group-hover:scale-150 transition-transform duration-700`} 
        />
      </div>
    )
  }
})
