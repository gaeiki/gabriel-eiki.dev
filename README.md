<h1 align="center">
  Portfólio — Gabriel Eiki Oshiro
</h1>

<p align="center">
  Aplicação web de portfólio pessoal desenvolvida com <strong>React</strong>, <strong>Vite</strong> e <strong>Tailwind CSS</strong>, com suporte a múltiplos idiomas, temas dinâmicos e pipeline automatizado de qualidade.
</p>

<p align="center">
  <a href="https://github.com/gaeiki/gabriel-eiki.dev/actions/workflows/ci.yml">
    <img src="https://github.com/gaeiki/gabriel-eiki.dev/actions/workflows/ci.yml/badge.svg" alt="CI Status" />
  </a>
  <a href="https://gabriel-eiki-dev.vercel.app/">
    <img src="https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white" alt="Vercel Deploy" />
  </a>
  <img src="https://img.shields.io/badge/React-18.2-61DAFB?logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/Vite-4.2-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.2-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

<p align="center">
  <a href="#-sobre-o-projeto">Sobre</a> •
  <a href="#-demonstração">Demonstração</a> •
  <a href="#-funcionalidades">Funcionalidades</a> •
  <a href="#-tecnologias">Tecnologias</a> •
  <a href="#-estrutura-do-projeto">Estrutura</a> •
  <a href="#-como-executar">Como Executar</a> •
  <a href="#-qualidade-e-cicd">Qualidade & CI/CD</a> •
  <a href="#-autor">Autor</a>
</p>

---

## 💻 Sobre o Projeto

Este repositório contém o código-fonte do meu portfólio profissional, projetado para apresentar minha trajetória na engenharia e no desenvolvimento de software, experiências profissionais, projetos desenvolvidos, habilidades técnicas e canais de contato.

A aplicação foi construída com foco em **performance**, **acessibilidade**, **responsividade** e **boas práticas de engenharia de software**, contando com internacionalização completa (Português, Inglês e Espanhol), detecção automática de preferências do sistema operacional e integração contínua via GitHub Actions.

---

## 🌐 Demonstração

Acesse a versão em produção hospedada na Vercel:

👉 **[https://gabriel-eiki-dev.vercel.app/](https://gabriel-eiki-dev.vercel.app/)**

---

## ⚙️ Funcionalidades

- **Temas Light & Dark Inteligentes**:
  - Reconhecimento automático da preferência do sistema operacional (`prefers-color-scheme`) no primeiro acesso.
  - Alternância manual com persistência em `localStorage` e script anti-FOUC (*Flash of Unstyled Content*) no carregamento inicial.
- **Internacionalização (i18n)**:
  - Tradução completa para **Português (`PT`)**, **Inglês (`EN`)** e **Espanhol (`ES`)** utilizando `i18next` e `react-i18next`.
  - Detecção automática do idioma configurado no navegador e seletor com bandeiras em SVG compatíveis com qualquer sistema operacional.
- **Linha do Tempo de Experiência Profissional**:
  - Layout em timeline alternada no desktop e vertical no mobile, com animações suaves acionadas pelo scroll via `IntersectionObserver` (respeitando `prefers-reduced-motion`).
- **Vitrine de Projetos & Habilidades**:
  - Exibição em grid no desktop e carrossel interativo (`Swiper`) em dispositivos móveis, com links diretos para código-fonte e demonstração.
- **Design Responsivo**:
  - Interface adaptada para diferentes tamanhos de tela, com barra de navegação desktop e menu lateral (*drawer*) para mobile.

---

## 🛠 Tecnologias

### Front-end & UI
- **[React 18](https://react.dev/)** — Biblioteca para construção da interface de usuário
- **[Vite](https://vitejs.dev/)** — Bundler e servidor de desenvolvimento rápido
- **[Tailwind CSS](https://tailwindcss.com/)** — Estilização utilitária e sistema de temas (`darkMode: "class"`)
- **[Heroicons](https://heroicons.com/)** & **[React Icons](https://react-icons.github.io/react-icons/)** — Ícones vetoriais
- **[Swiper](https://swiperjs.com/)** — Carrossel touch responsivo na visualização mobile de projetos
- **[Typewriter Effect](https://github.com/tameemsafi/typewriterjs)** — Efeito de digitação na seção inicial

### Internacionalização
- **[i18next](https://www.i18next.com/)** & **[react-i18next](https://react.i18next.com/)** — Gerenciamento de traduções
- **[i18next-browser-languagedetector](https://github.com/i18next/i18next-browser-languageDetector)** — Detecção de idioma no navegador e cache em `localStorage`

### Qualidade, Testes & CI/CD
- **[ESLint 9](https://eslint.org/)** — Análise estática de código (Flat Config) com plugins para React, React Hooks e React Refresh
- **[Vitest](https://vitest.dev/)**, **[React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)** & **[jsdom](https://github.com/jsdom/jsdom)** — Testes unitários, de componentes e de integridade
- **[GitHub Actions](https://github.com/features/actions)** — Pipeline de Integração Contínua

---

## 📂 Estrutura do Projeto

```text
gabriel-eiki.dev/
├── .github/
│   └── workflows/
│       └── ci.yml                 # Pipeline de CI (Lint, Test & Build)
├── src/
│   ├── assets/                    # Imagens, ilustrações SVG e currículo em PDF
│   ├── components/                # Componentes React organizados por seção
│   │   ├── About/                 # Seção Sobre Mim e download do currículo
│   │   ├── Contact/               # Canais de contato e redes sociais
│   │   ├── Experience/            # Linha do tempo de Experiência Profissional
│   │   ├── Footer/                # Rodapé da aplicação
│   │   ├── Home/                  # Seção principal (Hero + Typewriter)
│   │   ├── LanguageSelector/      # Seletor de idiomas (PT/EN/ES) com bandeiras SVG
│   │   ├── Navbar/ & NavLinks/    # Navegação desktop e menu lateral mobile
│   │   ├── Portfolio/             # Seção de projetos (Desktop + Mobile Swiper)
│   │   ├── Skills/ & SkillsBelt/  # Seção de habilidades técnicas
│   │   └── ToggleTheme/           # Botão de alternância de tema Light/Dark
│   ├── context/                   # Contexto global e hook de gerenciamento de tema
│   ├── i18n/                      # Configuração do i18next e arquivos de tradução (pt, en, es)
│   ├── json/                      # Dados estruturados de projetos e habilidades
│   └── test/                      # Configuração e suítes de testes automatizados (Vitest)
├── eslint.config.js               # Configuração do ESLint (Flat Config)
├── index.html                     # Documento HTML principal com script anti-FOUC
├── tailwind.config.cjs            # Configuração de tema e escalas de cores do Tailwind
└── vite.config.js                 # Configuração do Vite e do Vitest
```

---

## 🧭 Como Executar

### Pré-requisitos
- **[Node.js](https://nodejs.org/)** (versão 18+ recomendada) e **npm**

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/gaeiki/gabriel-eiki.dev.git

# 2. Acesse a pasta do projeto
cd gabriel-eiki.dev

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173/`.

### Scripts disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor de desenvolvimento do Vite com Hot Module Replacement (HMR) |
| `npm run build` | Gera o bundle otimizado para produção na pasta `dist/` |
| `npm run preview` | Serve localmente o build de produção gerado em `dist/` |
| `npm run lint` | Executa a análise estática de código com ESLint em todo o repositório |
| `npm test` | Executa todas as suítes de testes automatizados com Vitest |
| `npm run test:watch` | Executa o Vitest em modo interativo (*watch mode*) |

---

## ✅ Qualidade e CI/CD

O repositório conta com um workflow de Integração Contínua em [`.github/workflows/ci.yml`](.github/workflows/ci.yml) executado automaticamente a cada `push` ou `pull_request` para a branch `main`. O pipeline valida três etapas obrigatórias:

1. **Lint (`npm run lint`)**: verifica padrões de código, regras dos Hooks do React, compatibilidade com Fast Refresh e ausência de variáveis/imports não utilizados.
2. **Testes Automatizados (`npm test`)**:
   - Paridade e integridade das chaves de tradução entre `pt.json`, `en.json` e `es.json`.
   - Integridade dos dados de projetos, habilidades e escalas de cores do Tailwind.
   - Detecção automática de tema do sistema, persistência em `localStorage` e prevenção de regressões no menu mobile.
   - Renderização e interatividade do seletor de idiomas e da seção de experiência profissional.
3. **Build (`npm run build`)**: garante que o pacote de produção e todos os assets compilam sem erros.

---

## 👤 Autor

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/gaeiki">
        <img src="https://avatars.githubusercontent.com/u/64814663?v=4" width="100px;" alt="Gabriel Eiki Oshiro" style="border-radius: 50%;" />
        <br />
        <sub><b>Gabriel Eiki Oshiro</b></sub>
      </a>
    </td>
  </tr>
</table>

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Gabriel_Eiki_Oshiro-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/gabriel-eiki-oshiro-07b324b0/)
[![GitHub](https://img.shields.io/badge/GitHub-gaeiki-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/gaeiki)
[![Gmail](https://img.shields.io/badge/Email-gabueiki96%40gmail.com-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:gabueiki96@gmail.com)
