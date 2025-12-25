import { defineComponent } from 'vue'

export const Eye = defineComponent({
  name: 'Eye',
  props: {
    size: { type: Number, default: 24 }
  },
  setup(props) {
    return () => (
      <svg 
        width={props.size} 
        height={props.size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        stroke-width="2" 
        stroke-linecap="round" 
        stroke-linejoin="round"
      >
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    )
  }
})

export const EyeOff = defineComponent({
  name: 'EyeOff',
  props: {
    size: { type: Number, default: 24 }
  },
  setup(props) {
    return () => (
      <svg 
        width={props.size} 
        height={props.size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        stroke-width="2" 
        stroke-linecap="round" 
        stroke-linejoin="round"
      >
        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/>
        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/>
        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/>
        <line x1="2" x2="22" y1="2" y2="22"/>
      </svg>
    )
  }
})

export const Play = defineComponent({
  name: 'Play',
  props: {
    size: { type: Number, default: 24 }
  },
  setup(props) {
    return () => (
      <svg 
        width={props.size} 
        height={props.size} 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        stroke="currentColor" 
        stroke-width="2" 
        stroke-linecap="round" 
        stroke-linejoin="round"
      >
        <polygon points="5 3 19 12 5 21 5 3"/>
      </svg>
    )
  }
})

export const Gamepad2 = defineComponent({
  name: 'Gamepad2',
  props: {
    size: { type: Number, default: 24 }
  },
  setup(props) {
    return () => (
      <svg 
        width={props.size} 
        height={props.size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        stroke-width="2" 
        stroke-linecap="round" 
        stroke-linejoin="round"
      >
        <line x1="6" x2="10" y1="12" y2="12"/>
        <line x1="8" x2="8" y1="10" y2="14"/>
        <line x1="15" x2="15.01" y1="13" y2="13"/>
        <line x1="18" x2="18.01" y1="11" y2="11"/>
        <rect width="20" height="12" x="2" y="6" rx="2"/>
      </svg>
    )
  }
})

export const Wallet = defineComponent({
  name: 'Wallet',
  props: {
    size: { type: Number, default: 24 }
  },
  setup(props) {
    return () => (
      <svg 
        width={props.size} 
        height={props.size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        stroke-width="2" 
        stroke-linecap="round" 
        stroke-linejoin="round"
      >
        <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/>
        <path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/>
        <path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>
      </svg>
    )
  }
})

export const User = defineComponent({
  name: 'User',
  props: {
    size: { type: Number, default: 24 }
  },
  setup(props) {
    return () => (
      <svg 
        width={props.size} 
        height={props.size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        stroke-width="2" 
        stroke-linecap="round" 
        stroke-linejoin="round"
      >
        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    )
  }
})

export const X = defineComponent({
  name: 'X',
  props: {
    size: { type: Number, default: 24 }
  },
  setup(props) {
    return () => (
      <svg 
        width={props.size} 
        height={props.size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        stroke-width="2" 
        stroke-linecap="round" 
        stroke-linejoin="round"
      >
        <line x1="18" y1="6" x2="6" y2="18"/>
        <line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    )
  }
})
