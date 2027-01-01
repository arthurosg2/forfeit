# CHANGELOG - ForFeit

## [1.0.0] - 2026-01-29

### 🎨 Melhorias Visuais

#### Página Principal (`/`)
- ✅ Hero section com imagens de fundo dos jogos que alternam automaticamente (5s)
- ✅ Cards de jogos com imagens rotativas e efeito hover
- ✅ Indicadores de navegação para o carrossel de imagens
- ✅ Seção CTA com background de imagem
- ✅ Scroll indicator animado

#### Páginas de Login e Registro (`/signIn`, `/signUp`)
- ✅ Corrigido erro de módulo não encontrado (`./register`, `./login`)
- ✅ Criados componentes `register.tsx` e `login.tsx`
- ✅ Atualizado tema de cores de purple/pink para slate/sky/cyan (consistente com o resto do site)
- ✅ Formulários completos com validação

---

### 🎮 Páginas de Jogos

#### VALORANT (`/games/valorant`)
- ✅ Hero banner com imagem de Valorant
- ✅ Formulário de conexão de conta Riot Games
- ✅ Interface de apostas com seleção de valor e desafio
- ✅ Seção "Como jogar" com cards estilizados
- ✅ Lista de modos suportados

#### League of Legends (`/games/lol`)
- ✅ Hero banner com imagem de LoL (Jinx)
- ✅ Formulário de conexão de conta Riot Games
- ✅ Interface de apostas completa
- ✅ Seção de requisitos para jogar

#### Counter-Strike 2 (`/games/cs2`)
- ✅ Hero banner com imagem de CS2
- ✅ Botão de conexão via Steam OpenID
- ✅ Cards de desafios e segurança
- ✅ Lista de modos suportados (Competitive, Wingman, Premier, Casual)

---

### 🆕 Novas Páginas Criadas

#### Ligas (`/ligas`) - NOVA
- ✅ Lista de torneios e competições ativas
- ✅ Filtro por jogo (Todos, Valorant, LoL, CS2)
- ✅ Cards com informações de premiação, participantes e taxa de inscrição
- ✅ Badges de status (Inscrições Abertas, Em Andamento, Finalizado)
- ✅ Estatísticas da plataforma (torneios realizados, prêmios distribuídos, etc.)
- ✅ Seção CTA para criar liga personalizada

#### Como Funciona (`/how-it-works`) - NOVA
- ✅ Tutorial passo a passo com linha do tempo visual
- ✅ Seção de benefícios da plataforma
- ✅ Grid de jogos suportados com modos
- ✅ Placeholder para vídeo tutorial
- ✅ Preview de FAQ com perguntas frequentes
- ✅ Seção CTA final

---

### 🧩 Novos Componentes

#### `GameAccountConnector.tsx`
Componente para conectar contas de jogos:
- Suporte para Riot ID (Valorant/LoL) com campos separados para nome e tag
- Suporte para Steam ID (CS2)
- Estados de loading e erro
- Informações de segurança

#### `BettingInterface.tsx`
Interface de apostas completa:
- Card do jogador conectado com informações (nível, rank, winrate)
- Seleção de valores de aposta (R$ 5 a R$ 100) com multiplicadores
- Seleção de desafios com diferentes multiplicadores
- Resumo da aposta com cálculo de ganho potencial
- Regras e termos de uso

---

### 🔧 Correções

#### Header
- ✅ Corrigido menu de navegação - todos os links apontavam para `/games`
- ✅ Links atualizados:
  - **Jogos** → `/games` (lista de jogos disponíveis)
  - **Ligas** → `/ligas` (torneios e competições)
  - **Como Funciona** → `/how-it-works` (tutorial)
  - **FAQ** → `/faq` (perguntas frequentes)
- ✅ Refatorado para usar array de links (DRY)

#### Docker
- ✅ Corrigido `.dockerignore` que bloqueava pasta `.docker`
- ✅ Containers funcionando: MySQL + Next.js

---

### 📁 Estrutura do Menu

```
Header Navigation:
├── Jogos (/games)
│   ├── VALORANT (/games/valorant)
│   ├── League of Legends (/games/lol)
│   └── Counter-Strike 2 (/games/cs2)
├── Ligas (/ligas)
│   └── Lista de torneios e competições
├── Como Funciona (/how-it-works)
│   └── Tutorial passo a passo
├── FAQ (/faq)
│   └── Perguntas frequentes
├── Entrar (/signIn)
└── Criar Conta (/signUp)
```

---

### 🖼️ Imagens Adicionadas

Copiadas das pastas do usuário para `/public/images/`:

#### `/public/images/valorant/`
- thumbbig-1370812.webp
- thumb-1920-354904.jpeg
- thumbbig-1321613.webp
- thumbbig-1306361.webp
- thumbbig-1281981.webp

#### `/public/images/lol/`
- jinx-lol-arcane-765@5@l-thumb.jpg
- kaisa-lol-685@5@l-thumb.jpg
- ahri-lol-spirit-blossom-681@5@l-thumb.jpg
- viego-lol-684@5@l-thumb.jpg

#### `/public/images/cs2/`
- thumbbig-1183755.webp
- thumbbig-1152282.webp
- ct.webp
- thumbbig-825902.webp
- thumb-1920-455534.jpg

---

### 🎯 Próximos Passos Sugeridos

1. **Dashboard** - Implementar painel do usuário após login
2. **Sistema de Apostas Real** - Integrar com backend/API
3. **Sistema de Pagamentos** - Implementar PIX e cartão
4. **Notificações** - Sistema de alertas em tempo real
5. **Histórico** - Página com histórico de apostas e ganhos
6. **Perfil** - Página de perfil do usuário
7. **Admin** - Painel administrativo

---

### 📋 Tecnologias Utilizadas

- **Framework**: Next.js 16 (App Router)
- **Estilização**: Tailwind CSS
- **Banco de Dados**: MySQL (via Docker)
- **ORM**: Prisma
- **Autenticação**: Server Actions + JWT
- **Containerização**: Docker Compose
