import { defineComponent } from 'vue'

export default defineComponent({
  name: 'WalletCard',
  props: {
    balance: {
      type: Number,
      required: true
    },
    vipPoints: Number
  },
  setup(props, { slots }) {
    return () => (
      <div class="wallet-card">
        <div style={{ fontSize: '0.875rem', opacity: 0.8 }}>
          Your Balance
        </div>
        <div class="balance-amount">
          ${props.balance.toFixed(2)}
        </div>
        {props.vipPoints !== undefined && (
          <div style={{ fontSize: '0.813rem', opacity: 0.7 }}>
            💎 {props.vipPoints} VIP Points
          </div>
        )}
        {slots.default && (
          <div style={{ marginTop: 'var(--spacing-md)' }}>
            {slots.default()}
          </div>
        )}
      </div>
    )
  }
})
