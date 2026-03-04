import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(router)

if (!location.hash) {
  location.replace('#/')
}

app.mount('#app')
