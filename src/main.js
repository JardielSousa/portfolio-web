import './style.css'
import { renderizarExperiencia } from './experiencia.js'
import { version } from '../package.json'

renderizarExperiencia(document.querySelector('#experiencia'))
document.querySelector('#app-version').textContent = version
