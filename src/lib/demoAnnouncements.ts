import type { AnnouncementItem } from '@/components/AnnouncementBanner'

export const demoAnnouncements: AnnouncementItem[] = [
  {
    id: 'new-missions',
    image: '/images/valorant/thumbbig-1370812.webp',
    badge: 'Novidade',
    variant: 'info',
    title: 'Sistema de Missões por Jogo Disponível',
    message: 'Acompanhe missões diárias e semanais exclusivas para VALORANT, League of Legends e Counter-Strike 2. Complete desafios e ganhe recompensas em coins e tokens.',
    cta: { label: 'Explorar Missões', href: '/dashboard/valorant/missions' },
  },
  {
    id: 'wallet-update',
    image: '/images/lol/jinx-lol-arcane-765@5@l-thumb.jpg',
    badge: 'Atualização',
    variant: 'success',
    title: 'Nova Interface de Carteira',
    message: 'Gerencie seu saldo, visualize histórico completo de transações e resgate cupons promocionais diretamente do dashboard.',
    cta: { label: 'Acessar Carteira', href: '/dashboard/wallet' },
  },
  {
    id: 'premium-teaser',
    image: '/images/cs2/thumbbig-1183755.webp',
    badge: 'Em breve',
    variant: 'warning',
    title: 'ForFeit Premium: Desafios Exclusivos',
    message: 'Desbloqueie desafios especiais, recompensas ampliadas e acesso antecipado a eventos e torneios. Fique por dentro das novidades.',
    cta: { label: 'Conhecer Premium', href: '/premium' },
  },
  {
    id: 'tournament-announcement',
    image: '/images/valorant/thumb-1920-354904.jpeg',
    badge: 'Evento',
    variant: 'info',
    title: 'Liga Premier Valorant: Inscrições Abertas',
    message: 'Participe da maior competição de VALORANT da plataforma. Premiação total de R$ 5.000,00. Inscrições até 15 de fevereiro.',
    cta: { label: 'Inscrever-se', href: '/ligas' },
  },
  {
    id: 'cs2-tournament',
    image: '/images/cs2/thumbbig-1152282.webp',
    badge: 'Evento',
    variant: 'info',
    title: 'Copa Counter-Strike 2: Competição Aberta',
    message: 'Mostre suas habilidades no CS2! Torneio com premiação de R$ 3.000,00. Inscrições abertas para todos os ranks.',
    cta: { label: 'Participar', href: '/ligas' },
  },
  {
    id: 'lol-missions',
    image: '/images/lol/kaisa-lol-685@5@l-thumb.jpg',
    badge: 'Novidade',
    variant: 'info',
    title: 'Missões Especiais de League of Legends',
    message: 'Novas missões semanais exclusivas para LoL! Complete desafios e ganhe tokens e recompensas especiais.',
    cta: { label: 'Ver Missões', href: '/dashboard/lol/missions' },
  },
]

