import { defineComponent } from 'vue'
import type { PropType } from 'vue'

interface SiteData {
  systemSettings: {
    telegramLink?: string
    microsoftTeamsLink?: string
    redirectDomain?: string
  }
  banners: {
    footerBanner?: string
  }
  footer: {
    copyright?: string
  }
}

export default defineComponent({
  name: 'Footer',
  props: {
    siteData: {
      type: Object as PropType<SiteData>,
      required: true
    }
  },
  setup(props) {
    return () => (
      <footer class="bg-deep-charcoal border-t border-soft-black py-8 px-6 mt-12">
        <div class="max-w-md mx-auto">
          {/* System Links */}
          {(props.siteData.systemSettings.telegramLink || props.siteData.systemSettings.microsoftTeamsLink) && (
            <div class="flex justify-center gap-4 mb-6">
              {props.siteData.systemSettings.telegramLink && (
                <a
                  href={props.siteData.systemSettings.telegramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center gap-2 px-4 py-2 bg-soft-black text-muted-grey hover:text-electric hover:bg-electric/10 rounded-lg transition-colors duration-200"
                  aria-label="Telegram"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
                  </svg>
                  <span class="text-sm font-medium">Telegram</span>
                </a>
              )}
              
              {props.siteData.systemSettings.microsoftTeamsLink && (
                <a
                  href={props.siteData.systemSettings.microsoftTeamsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-center gap-2 px-4 py-2 bg-soft-black text-muted-grey hover:text-electric hover:bg-electric/10 rounded-lg transition-colors duration-200"
                  aria-label="Microsoft Teams"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.19 8.77q0-1.5-1.06-2.56t-2.56-1.06h-4.14q-1.5 0-2.56 1.06t-1.06 2.56v6.46q0 1.5 1.06 2.56t2.56 1.06h4.14q1.5 0 2.56-1.06t1.06-2.56V8.77M21.75 8.5v7q0 .41-.29.7t-.71.29h-1.5V8.77q0-1.93-1.36-3.29T14.6 4.12h-3.35V2.62q0-.41.29-.7t.71-.29h7q.41 0 .7.29t.29.7v5.88M7.13 9a2.62 2.62 0 1 1 0-5.25 2.62 2.62 0 0 1 0 5.25m5.37 11v-6.5H9.88V20q0 .83-.59 1.41T7.88 22H2.63q-.83 0-1.42-.59T.62 20v-6.5q0-1.03.73-1.76t1.76-.73h7.76q1.03 0 1.76.73t.73 1.76V20h.16z"/>
                  </svg>
                  <span class="text-sm font-medium">Teams</span>
                </a>
              )}
            </div>
          )}

          {/* Copyright */}
          <div class="text-center text-muted-grey text-xs pt-6 border-t border-soft-black">
            {props.siteData.footer.copyright || '© 2025 ZenCasino. All rights reserved.'}
          </div>

          {/* Bottom Banner */}
          <div class="bg-electric text-deep-charcoal py-3 px-6 text-center text-sm font-medium mt-6 -mx-6">
            {props.siteData.banners.footerBanner || '🎰 Play Responsibly • 18+ Only'}
          </div>
        </div>
      </footer>
    )
  }
})
