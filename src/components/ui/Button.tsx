import { defineComponent } from 'vue'

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'success' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  onClick?: () => void
}

export default defineComponent({
  name: 'Button',
  props: {
    variant: {
      type: String as () => ButtonProps['variant'],
      default: 'primary'
    },
    size: {
      type: String as () => ButtonProps['size'],
      default: 'md'
    },
    disabled: Boolean,
    loading: Boolean
  },
  setup(props, { slots, emit }) {
    const handleClick = () => {
      if (!props.disabled && !props.loading) {
        emit('click')
      }
    }

    return () => {
      const classes = ['btn', `btn-${props.variant}`]
      
      const sizeStyles = {
        sm: { padding: '8px 16px', fontSize: '0.875rem', minHeight: '36px' },
        md: { padding: '12px 24px', fontSize: '1rem', minHeight: '48px' },
        lg: { padding: '16px 32px', fontSize: '1.125rem', minHeight: '56px' }
      }

      return (
        <button
          class={classes.join(' ')}
          style={sizeStyles[props.size]}
          disabled={props.disabled || props.loading}
          onClick={handleClick}
        >
          {props.loading ? <span class="spinner"></span> : slots.default?.()}
        </button>
      )
    }
  }
})
