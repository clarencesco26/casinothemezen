import { defineComponent } from 'vue'

interface CardProps {
  variant?: 'default' | 'premium'
}

export default defineComponent({
  name: 'Card',
  props: {
    variant: {
      type: String as () => CardProps['variant'],
      default: 'default'
    }
  },
  setup(props, { slots }) {
    return () => (
      <div class={props.variant === 'premium' ? 'card-premium' : 'card'}>
        {slots.default?.()}
      </div>
    )
  }
})
