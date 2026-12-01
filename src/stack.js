const itens = [
    {
        title: "Linguagens & Backend",
        tags: ["Java","Spring Boot","Spring Security","JavaScript","Node.js"]
    },
    {
        title: "Banco de Dados",
        tags: ["PostgreSQL","MongoDB","MySQL","Redis"]
    },
    {
        title: "DevOps & Ferramentas",
        tags: ["Docker","Git","Github","CI | CD","Linux","Kafka"]
    },
    {
        title: "Frontend",
        tags: ["JavaScript (ES6+)","Angular","HTML5","CSS3"]
    }
]

export function renderizarStack(element) {
    element.outerHTML = itens.map(item => 
    `
    <div class="skill-group">
        <h3>${item.title}</h3>
        <div class="tech-tags">
            ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
    </div>
    `).join('')
}