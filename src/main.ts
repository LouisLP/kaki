import { mount } from 'svelte'
import App from './App.svelte'
import './styles/tokens/primitives.css'
import './styles/tokens/semantic.css'
import './app.css'

const app = mount(App, {
  target: document.getElementById('app')!,
})

export default app
