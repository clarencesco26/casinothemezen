import { defineComponent } from 'vue'

export default defineComponent({
  name: 'MobileLayout',
  setup(_, { slots }) {
    return () => (
      <div class="mobile-layout">
        <header class="mobile-header">
          {slots.header?.()}
        </header>
        
        <main class="mobile-content">
          {slots.default?.()}
        </main>
        
        <footer class="mobile-footer">
          {slots.footer?.()}
        </footer>
      </div>
    )
  }
})
