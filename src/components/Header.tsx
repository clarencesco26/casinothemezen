import { defineComponent } from 'vue'

export default defineComponent({
  name: 'Header',
  setup() {
    return () => (
      <header class="px-6 py-4 bg-soft-black/95 backdrop-blur-md border-b border-deep-charcoal">
        <div class="flex items-center max-w-md mx-auto">
          {/* Logo / Brand */}
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 bg-electric rounded-full flex items-center justify-center">
              <span class="text-deep-charcoal font-bold text-lg">Z</span>
            </div>
            <span class="font-semibold text-white tracking-tight">
              ZenCasino
            </span>
          </div>
        </div>
      </header>
    )
  }
})
