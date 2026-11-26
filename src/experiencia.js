const itens = [
    {
        role: "Software Engineer III",
        period: "Out 2023 – Atual",
        company: "Casas Bahia Tecnologia LTDA",
        description: "Atuação no desenvolvimento, modernização e integração do serviços de backend responsáveis pelo fluxo de entrada, conferência e processamento de mercadorias e documentos fiscais.",
        achievements: ['Integração segura entre serviços utilizando mensageria assíncrona e comunicação via Feign/REST.','Participação ativa em Code Reviews, refinamento técnico e cerimônias Scrum.'],
        tags: ['Spring Boot','Java','PostgreSQL','Redis','Api REST','Docker']
    },
    {
        role: "SR Backend Developer",
        period: "Set 2021 – Out 2023",
        company: "Invillia - Desenvolvimento de Produtos Digitais LTDA",
        description: "Atuação no desenvolvimento, modernização e integração do serviços de backend responsáveis pelo fluxo de entrada, conferência e processamento de mercadorias e documentos fiscais.",
        achievements: ['Integração segura entre serviços utilizando mensageria assíncrona e comunicação via Feign/REST.','Participação ativa em Code Reviews, refinamento técnico e cerimônias Scrum.'],
        tags: ['Spring Boot','Java','PostgreSQL','Redis','Api REST','Docker']
    },
    {
        role: "Desenvolvedor Backend II",
        period: "Nov 2020 – Set 2021",
        company: "Ilia Digital S.A",
        description: "Criação/Manutenção de microservices. Implementação de novas funcionalidades, execução de atividades mensais usando o SCRUM como ferramenta de gerenciamento de atividades.",
        achievements: ['Integração segura entre serviços utilizando mensageria assíncrona e comunicação via Feign/REST.','Participação ativa em Code Reviews, refinamento técnico e cerimônias Scrum.'],
        tags: ['Spring Boot','Java','PostgreSQL','Oracle Database','Api REST','Docker']
    },
    {
        role: "Desenvolvedor Sênior",
        period: "Ago 2018 – Nov 2020",
        company: "Infoway Tecnologia e Gestão em Saúde",
        description: "Manutenção de ERP para planos de saúde. Correções de falhas, implementação de novas funcionalidades, participação de planejamento e execução de atividades mensais usando o SCRUM como ferramenta de gerenciamento de atividades. Participação de definições de planejamento estratégico. Implementação de novas features para a mudança de arquitetura da aplicação. Criação de biblioteca REST para comunição entre aplicações.",
        achievements: ['Integração segura entre serviços utilizando mensageria assíncrona e comunicação via Feign/REST.','Participação ativa em Code Reviews, refinamento técnico e cerimônias Scrum.'],
        tags: ['Java','PostgreSQL','SQL','HTML CSS','JUnit','Servlet','Jquery','Api REST']
    },
    {
        role: "Desenvolvedor Pleno",
        period: "Ago 2015 – Jul 2018",
        company: "Infoway Tecnologia e Gestão em Saúde",
        description: "Manutenção de ERP para planos de saúde. Correções de falhas, implementação de novas funcionalidades, participação de planejamento e execução de atividades mensais usando o SCRUM como ferramenta de gerenciamento de atividades. Participação de definições de planejamento estratégico. Implementação de novas features para a mudança de arquitetura da aplicação. Criação de biblioteca REST para comunição entre aplicações.",
        achievements: ['Integração segura entre serviços utilizando mensageria assíncrona e comunicação via Feign/REST.','Participação ativa em Code Reviews, refinamento técnico e cerimônias Scrum.'],
        tags: ['Java','PostgreSQL','SQL','HTML CSS','JUnit','Servlet','Jquery','Api Rest']
    },
    {
        role: "Desenvolvedor Júnior",
        period: "Ago 2014 – Jul 2015",
        company: "Infoway Tecnologia e Gestão em Saúde",
        description: "Manutenção de ERP para planos de saúde. Correções de falhas, implementação de novas funcionalidades, participação de planejamento e execução de atividades mensais usando o SCRUM como ferramenta de gerenciamento de atividades.",
        achievements: ['Integração segura entre serviços utilizando mensageria assíncrona e comunicação via Feign/REST.','Participação ativa em Code Reviews, refinamento técnico e cerimônias Scrum.'],
        tags: ['Java','PostgreSQL','SQL','HTML CSS','JUnit','Servlet','Jquery','Api Rest']
    },
    {
        role: "Estagiário em Programação",
        period: "Jan 2013 – Jul 2014",
        company: "Infoway Tecnologia e Gestão em Saúde",
        description: "Manutenção de ERP para planos de saúde. Correções de falhas, implementação de novas funcionalidades e execução de tarefas usando SCRUM.",
        achievements: ['Integração segura entre serviços utilizando mensageria assíncrona e comunicação via Feign/REST.','Participação ativa em Code Reviews, refinamento técnico e cerimônias Scrum.'],
        tags: ['Java','PostgreSQL','SQL','HTML CSS','JUnit','Servlet','Jquery']
    },
    {
        role: "Técnico em Informática",
        period: "Ago 2008 – Dez 2012",
        company: "Freelancer",
        description: "Suporte técnico em computadores, notebooks, impressoras etc.",
        achievements: [],
        tags: ['Windows XP', 'Office']
    },
    {
        role: "Técnico em Suporte",
        period: "Jul 2007 – Jul 2008",
        company: "Netsoft Tecnologia",
        description: "Suporte de sistema para controle de vendas e estoque de fármacias e comércios em geral.",
        achievements: ['Integração segura entre serviços utilizando mensageria assíncrona e comunicação via Feign/REST.','Participação ativa em Code Reviews, refinamento técnico e cerimônias Scrum.'],
        tags: ['DBF','Clipper']
    }
]

export function renderizarExperiencia(element) {
    element.innerHTML = itens.map(item => 
        `
        <article class="experience-item">
            <div class="exp-header">
              <span class="exp-role">${item.role}</span>
              <span class="exp-date">${item.period}</span>
            </div>
            <div class="exp-company">${item.company}</div>
            <p class="exp-description">
              ${item.description}
            </p>
            <ul class="exp-achievements">
              ${item.achievements.map(ach => `<li>${ach}</li>`).join('')}
            </ul>
            <div class="tech-tags">
              ${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
          </article>

        `).join('')
}