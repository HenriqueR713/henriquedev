/* ════════════════════════════════════════════
   DADOS DO PORTFÓLIO
   Para adicionar algo novo: copie um bloco { ... }, cole logo abaixo
   (com vírgula no final) e troque os textos. Não precisa mexer no HTML.
   ════════════════════════════════════════════ */

const PROJETOS = [
    {
        nome: 'Web site Kuro Neko Coffee',
        categoria: 'Software · Web',
        // tipo: 'Solo',                // opcional: mostra uma etiqueta ao lado da categoria
        data: '05/2026',
        imagem: 'imagens/Projetos/KuroNeko_N.JPG',        // imagem do card
        imagemModal: 'imagens/Projetos/KuroNeko_Y.JPG',   // imagem ao abrir o projeto
        resumo: 'Website da cafeteria Kuro Neko Coffee, com história, cardápio, produtos, parceiros e horários de atendimento.',
        descricao: 'Website criado para a Kuro Neko Coffee, com foco em apresentar a personalidade e identidade da marca. A página reúne informações como história do local, cardápio, produtos, parceiros e horários de atendimento, oferecendo aos clientes uma forma simples e atrativa de conhecer melhor a cafeteria.',
        techs: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js'],
        demo: 'https://kuro-neko-coffee.vercel.app/',
        repo: 'https://github.com/HenriqueR713/Reformulacao-do-site-Kuro-Neko-Coffee-e-Co.'
    },
    {
        nome: 'Dev Link - Rockseat',
        categoria: 'Software · Web',
        data: '04/2026',
        imagem: 'imagens/Projetos/DevLINK_N.JPG',
        imagemModal: 'imagens/Projetos/DevLINK_Y.JPG',
        resumo: 'DevLink feito em um curso da Rocketseat: uma página única com links, redes sociais e informações profissionais.',
        descricao: 'Aplicação desenvolvida durante um curso da Rocketseat, criando um DevLink personalizado para reunir links, redes sociais e informações profissionais em uma única página. O projeto busca oferecer uma apresentação mais organizada e moderna, funcionando como um cartão de visita digital.',
        techs: ['HTML', 'CSS', 'JavaScript'],
        demo: 'https://projeto-dev-link-rockseat.vercel.app/',
        repo: 'https://github.com/HenriqueR713/Projeto-DevLink-Rockseat'
    },
    {
        nome: 'Portifólio',
        categoria: 'Software · Web',
        data: '06/2026',
        imagem: 'imagens/Projetos/Portifolio_N.JPG',
        imagemModal: 'imagens/Projetos/Portifolio_Y.JPG',
        resumo: 'Portfólio pessoal responsivo, com animações e navegação intuitiva para apresentar meus projetos e habilidades.',
        descricao: 'Portfólio pessoal desenvolvido para apresentar meus projetos, habilidades e experiências na área de desenvolvimento web. O projeto busca unir uma interface moderna e responsiva com elementos de UI/UX, animações e uma navegação intuitiva, criando uma apresentação profissional da minha trajetória e conhecimentos técnicos.',
        techs: ['HTML', 'CSS', 'JavaScript'],
        demo: 'https://portif-lio-zeta-sable.vercel.app/',
        repo: 'https://github.com/HenriqueR713/Portif-lio'
    }
];

/* Certificados: só as informações aparecem no card.
   A imagem só abre se a pessoa clicar em "Ver certificado".
   Se tiver um link do certificado online, use "link" (ele tem prioridade). */
const CERTIFICADOS = [
    {
        titulo: 'Coletivo Coca-Cola Jovem',
        instituicao: 'Coca-Cola Jovem',
        data: '',                       // ex.: 'Concluído em 05 de outubro de 2025'
        icone: 'ti-award',
        imagem: 'imagens/Certificados/COCACOLAJOVEM_Y.JPG',
        link: ''
    },
    {
        titulo: 'Computação: Fundamentos',
        instituicao: 'IFPE',
        data: '',
        icone: 'ti-certificate',
        imagem: 'imagens/Certificados/IFPE_Y.JPG',
        link: ''
    },
    {
        titulo: 'Especialização em Discover',
        instituicao: 'Rocketseat',
        data: '',
        icone: 'ti-stack-2',
        imagem: 'imagens/Certificados/ROCKSEAT_Y.JPG',
        link: ''
    }
];

/* Habilidades: "icone" é o nome do ícone na biblioteca Tabler Icons */
const HABILIDADES = [
    { nome: 'HTML5',      icone: 'ti-brand-html5' },
    { nome: 'CSS3',       icone: 'ti-brand-css3' },
    { nome: 'JavaScript', icone: 'ti-brand-javascript' },
    { nome: 'Git',        icone: 'ti-brand-git' },
    { nome: 'React',      icone: 'ti-brand-react' },
    { nome: 'Next.js',    icone: 'ti-brand-nextjs' }
];