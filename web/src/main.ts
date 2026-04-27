import { createApp } from 'vue'
// @if pinia
import { createPinia } from 'pinia'
// @endif

import App from './App.vue'
// @if router
import router from './router'
// @endif

const app = createApp(App)

// @if pinia
app.use(createPinia())
// @endif
// @if router
app.use(router)
// @endif

app.mount('#app')
