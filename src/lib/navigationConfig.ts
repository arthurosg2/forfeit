/**
 * LÓGICA DE NAVEGAÇÃO – O que vai no Header vs Sidebar
 *
 * REGRA GERAL:
 * - HEADER = Ações globais, de alto nível e alta frequência. Máximo 4–5 itens.
 *   Não são "por jogo": a pessoa acessa de qualquer tela sem precisar escolher jogo antes.
 *
 * - SIDEBAR (dropdown por jogo) = Tudo que é POR JOGO (escopo do jogo).
 *   Cada jogo tem: Missões, Estatísticas, Deduce (aposta específica daquele jogo).
 *
 * O QUE VAI NO DROPDOWN DO JOGO:
 * - Missões: conteúdo por jogo.
 * - Estatísticas: conteúdo por jogo.
 * - Deduce: tela de aposta que identifica o jogo pela URL (/dashboard/valorant/bet, etc).
 */

/** Itens do header (ações globais, sempre visíveis no topo). Depósito/Saque ficam no botão azul e no dropdown do perfil. */
export const HEADER_NAV_ITEMS = [
  { href: '/dashboard', label: 'Home' },
  { href: '/dashboard/shop', label: 'Loja' },
] as const

export type HeaderNavItem = (typeof HEADER_NAV_ITEMS)[number]

/** Retorna o href correto. Loja e Depositar sempre apontam para /dashboard para evitar 404. */
export function getNavHref(item: HeaderNavItem, pathname: string | null): string {
  return item.href
}

/**
 * Sub-itens que aparecem dentro do dropdown de cada jogo na sidebar.
 * Só incluir aqui rotas que são POR JOGO (path inclui :gameId).
 */
export const SIDEBAR_GAME_SUB_ITEMS = [
  { pathSegment: 'connect', label: 'Conectar' },
  { pathSegment: 'missions', label: 'Missões' },
  { pathSegment: 'stats', label: 'Estatísticas' },
  { pathSegment: 'bet', label: 'Deduce' },
] as const

export type SidebarGameSubItem = (typeof SIDEBAR_GAME_SUB_ITEMS)[number]
