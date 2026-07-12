import { mount } from 'svelte'
import './styles/tokens/primitives.css'
import './styles/tokens/semantic.css'
import './app.css'
import App from './App.svelte'

const app = mount(App, {
  target: document.getElementById('app')!,
})

export default app
