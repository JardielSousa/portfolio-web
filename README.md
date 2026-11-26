# Portfolio Web

Site de currículo e portfólio profissional desenvolvido com HTML, CSS e JavaScript. O projeto apresenta o resumo profissional, experiências, competências técnicas, formação acadêmica e idiomas.

As experiências profissionais são renderizadas dinamicamente a partir dos dados definidos em `src/experiencia.js`. O projeto utiliza Vite para desenvolvimento local e geração da versão de produção.

## Requisitos

- Node.js
- npm (instalado junto com o Node.js)

## Como inicializar

1. Abra um terminal na pasta do projeto.
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

4. Acesse no navegador o endereço exibido pelo Vite no terminal (normalmente `http://localhost:5173`).

## Comandos disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento com atualização automática. |
| `npm run build` | Gera os arquivos otimizados de produção na pasta `dist/`. |
| `npm run preview` | Serve localmente a versão gerada em `dist/` para conferência. |

Para conferir a versão de produção, execute `npm run build` e depois `npm run preview`.

## Estrutura do projeto

```text
.
├── index.html             # Conteúdo e estrutura da página
├── public/                # Ícones e arquivos públicos
├── src/
│   ├── experiencia.js     # Dados e renderização das experiências
│   ├── main.js            # Inicialização da aplicação
│   ├── style.css          # Estilos e layout responsivo
│   └── assets/            # Imagens e recursos usados pela aplicação
├── package.json           # Scripts e dependências
└── vite.config.js         # Configuração do Vite
```
