const itens = [
    {
        role: "Project Lunch One",
        linkHref: "https://gitlab.com/jardielsousa/project-lunch-one",
        descricao: "Projeto de exemplo para o Spring Boot. Usando Thymeleaf"
    },
    {
        role: "jas-ktl-api",
        linkHref: "https://github.com/JardielSousa/jas-ktl-api",
        descricao: "Projeto de uma API implementada com Spring Boot com Kotlin"
    },{
        role: "jas-qrk-api",
        linkHref: "https://github.com/JardielSousa/jas-qrk-api",
        descricao: "Projeto de exemplo para o Quarkus."
    },{
        role: "jas-api",
        linkHref: "https://github.com/JardielSousa/jas-api",
        descricao: "Projeto de uma API implementada com Spring Boot"
    }
]


export function renderizarProjeto(element) {
    element.outerHTML = itens.map(item => 
        `
        <div class="experience-item">
            <div class="exp-header">
                <span class="exp-role">${item.role}</span>
                <span class="exp-date"><a href="${item.linkHref}" target="_blank">Ver código
                    ↗</a></span>
            </div>
            <p class="exp-description">
                ${item.descricao}
            </p>
        </div>
        `).join('')
}