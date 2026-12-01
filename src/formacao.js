const itens = [
    {
        titulo: "Pós-Graduação em Inteligência Artificial e Tecnologia na Gestão Pública",
        instituicao: "Gran Centro Universitário",
        periodo: "2025 – 2025"
    },
    {
        titulo: "Tecnólogo em Ciência de Dados",
        instituicao: "Centro Universitário FAVIP Wyden",
        periodo: "2021 – 2024"
    },
    {
        titulo: "Técnico em Informática",
        instituicao: "Instituto Federal do Piauí - IFPI",
        periodo: "2006 – 2007"
    }
]

export function renderizarFormacao(element) {
    element.outerHTML = itens.map(item => 
        `
        <div class="edu-item">
            <div class="edu-title">${item.titulo}</div>
            <div class="edu-inst">${item.instituicao}</div>
            <div class="edu-date">${item.periodo}</div>
          </div>
        `).join('')
}