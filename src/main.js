import './style.css'
import { renderizarExperiencia } from './experiencia.js'
import { renderizarStack } from './stack.js'
import { renderizarFormacao } from './formacao.js'
import { renderizarProjeto } from './projeto.js'
import { version } from '../package.json'

renderizarExperiencia(document.querySelector('div#experiencia'))
renderizarStack(document.querySelector('div#stack'))
renderizarFormacao(document.querySelector('div#formacao'))
renderizarProjeto(document.querySelector('div#projeto'))
document.querySelector('#app-version').textContent = version
