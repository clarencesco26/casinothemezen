import { defineComponent } from 'vue'

export default defineComponent({
  name: 'Modal',
  props: {
    show: {
      type: Boolean,
      required: true
    },
    title: String
  },
  emits: ['close'],
  setup(props, { slots, emit }) {
    const handleClose = () => {
      emit('close')
    }

    return () => {
      if (!props.show) return null

      return (
        <div class="modal-overlay" onClick={handleClose}>
          <div
            class="modal-content"
            onClick={(e: Event) => e.stopPropagation()}
          >
            {props.title && (
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 'var(--spacing-md)',
                paddingBottom: 'var(--spacing-md)',
                borderBottom: '1px solid var(--border-color)'
              }}>
                <h2 style={{ margin: 0 }}>{props.title}</h2>
                <button
                  onClick={handleClose}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-primary)',
                    fontSize: '1.5rem',
                    cursor: 'pointer',
                    padding: '4px 8px'
                  }}
                >
                  ✕
                </button>
              </div>
            )}
            {slots.default?.()}
          </div>
        </div>
      )
    }
  }
})
