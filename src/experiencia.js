const itens = [
    {
        role: "Software Engineer III",
        period: "Out 2023 – Atual",
        company: "Casas Bahia Tecnologia LTDA",
        description: "Atuação no desenvolvimento, modernização e integração do serviços de backend responsáveis pelo fluxo de entrada, conferência e processamento de mercadorias e documentos fiscais.",
        achievements: [
            'Contribuição para a modernização e integração dos serviços de backend do fluxo de entrada e conferência de mercadorias.',
            'Atuação no processamento de documentos fiscais, apoiando a integração entre as etapas do fluxo.'
        ],
        tags: ['Spring Boot','Java','PostgreSQL','Redis','Api REST','Docker']
    },
    {
        role: "SR Backend Developer",
        period: "Set 2021 – Out 2023",
        company: "Invillia - Desenvolvimento de Produtos Digitais LTDA",
        description: "Atuação no desenvolvimento, modernização e integração do serviços de backend responsáveis pelo fluxo de entrada, conferência e processamento de mercadorias e documentos fiscais.",
        achievements: [
            'Desenvolvimento e integração de serviços de backend para os processos de recebimento e conferência de mercadorias.',
            'Participação na modernização do processamento de mercadorias e documentos fiscais.'
        ],
        tags: ['Spring Boot','Java','PostgreSQL','Redis','Api REST','Docker']
    },
    {
        role: "Desenvolvedor Backend II",
        period: "Nov 2020 – Set 2021",
        company: "Ilia Digital S.A",
        description: "Criação/Manutenção de microservices. Implementação de novas funcionalidades, execução de atividades mensais usando o SCRUM como ferramenta de gerenciamento de atividades.",
        achievements: [
            'Implementação de novas funcionalidades em microsserviços utilizando Java e Spring Boot.',
            'Contribuição para a manutenção e evolução dos serviços em ciclos de trabalho Scrum.'
        ],
        tags: ['Spring Boot','Java','PostgreSQL','Oracle Database','Api REST','Docker']
    },
    {
        role: "Desenvolvedor Sênior",
        period: "Ago 2018 – Nov 2020",
        company: "Infoway Tecnologia e Gestão em Saúde",
        description: "Manutenção de ERP para planos de saúde. Correções de falhas, implementação de novas funcionalidades, participação de planejamento e execução de atividades mensais usando o SCRUM como ferramenta de gerenciamento de atividades. Participação de definições de planejamento estratégico. Implementação de novas features para a mudança de arquitetura da aplicação. Criação de biblioteca REST para comunição entre aplicações.",
        achievements: [
            'Criação de uma biblioteca REST para facilitar a comunicação entre aplicações.',
            'Participação na evolução arquitetural do ERP por meio da implementação de novas funcionalidades.'
        ],
        tags: ['Java','PostgreSQL','SQL','HTML CSS','JUnit','Servlet','Jquery','Api REST']
    },
    {
        role: "Desenvolvedor Pleno",
        period: "Ago 2015 – Jul 2018",
        company: "Infoway Tecnologia e Gestão em Saúde",
        description: "Manutenção de ERP para planos de saúde. Correções de falhas, implementação de novas funcionalidades, participação de planejamento e execução de atividades mensais usando o SCRUM como ferramenta de gerenciamento de atividades. Participação de definições de planejamento estratégico. Implementação de novas features para a mudança de arquitetura da aplicação. Criação de biblioteca REST para comunição entre aplicações.",
        achievements: [
            'Implementação de funcionalidades para a evolução do ERP de planos de saúde.',
            'Contribuição para a transição arquitetural da aplicação e manutenção de seus módulos.'
        ],
        tags: ['Java','PostgreSQL','SQL','HTML CSS','JUnit','Servlet','Jquery','Api Rest']
    },
    {
        role: "Desenvolvedor Júnior",
        period: "Ago 2014 – Jul 2015",
        company: "Infoway Tecnologia e Gestão em Saúde",
        description: "Manutenção de ERP para planos de saúde. Correções de falhas, implementação de novas funcionalidades, participação de planejamento e execução de atividades mensais usando o SCRUM como ferramenta de gerenciamento de atividades.",
        achievements: [
            'Correção de falhas e implementação de funcionalidades no ERP de planos de saúde.',
            'Participação no planejamento e na execução das atividades em ciclos Scrum.'
        ],
        tags: ['Java','PostgreSQL','SQL','HTML CSS','JUnit','Servlet','Jquery','Api Rest']
    },
    {
        role: "Estagiário em Programação",
        period: "Jan 2013 – Jul 2014",
        company: "Infoway Tecnologia e Gestão em Saúde",
        description: "Manutenção de ERP para planos de saúde. Correções de falhas, implementação de novas funcionalidades e execução de tarefas usando SCRUM.",
        achievements: [
            'Contribuição para a manutenção e evolução do ERP de planos de saúde.',
            'Execução de tarefas de desenvolvimento e correção de falhas em ciclos Scrum.'
        ],
        tags: ['Java','PostgreSQL','SQL','HTML CSS','JUnit','Servlet','Jquery']
    },
    {
        role: "Técnico em Informática",
        period: "Ago 2008 – Dez 2012",
        company: "Freelancer",
        description: "Suporte técnico em computadores, notebooks, impressoras etc.",
        achievements: [
            'Prestação de suporte técnico para computadores, notebooks e impressoras.',
            'Diagnóstico e resolução de problemas técnicos em equipamentos de informática.'
        ],
        tags: ['Windows XP', 'Office']
    },
    {
        role: "Técnico em Suporte",
        period: "Jul 2007 – Jul 2008",
        company: "Netsoft Tecnologia",
        description: "Suporte de sistema para controle de vendas e estoque de fármacias e comércios em geral.",
        achievements: [
            'Atendimento de suporte ao sistema de controle de vendas e estoque para farmácias e comércios.',
            'Apoio aos usuários na utilização e resolução de problemas do sistema.'
        ],
        tags: ['DBF','Clipper']
    }
]

export function renderizarExperiencia(element) {
    element.outerHTML = itens.map(item => 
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