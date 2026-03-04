export const formatBRL = (value: number): string =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);

export const formatPercent = (value: number): string =>
  `${value.toFixed(1)}%`;

export const formatDate = (dateStr: string): string =>
  new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(dateStr));

export const formatDateTime = (dateStr: string): string =>
  new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  }).format(new Date(dateStr));

export const categoryLabel: Record<string, string> = {
  imovel: 'Imóvel',
  auto: 'Veículo',
  eletro: 'Eletrodoméstico',
  servicos: 'Serviços',
};

export const statusLabel: Record<string, string> = {
  available: 'Disponível',
  in_escrow: 'Em Escrow',
  liquidated: 'Liquidado',
  payment_pending: 'Aguardando Pagamento',
  funds_locked: 'Fundos Bloqueados',
  docs_validated: 'Docs Validados',
  completed: 'Concluído',
  cancelled: 'Cancelado',
  under_review: 'Em Análise',
  approved: 'Aprovado',
  rejected: 'Rejeitado',
  disbursed: 'Desembolsado',
};

export const statusColor: Record<string, string> = {
  available: 'bg-green-100 text-green-800',
  in_escrow: 'bg-yellow-100 text-yellow-800',
  liquidated: 'bg-gray-100 text-gray-600',
  payment_pending: 'bg-orange-100 text-orange-800',
  funds_locked: 'bg-blue-100 text-blue-800',
  docs_validated: 'bg-purple-100 text-purple-800',
  completed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
  under_review: 'bg-yellow-100 text-yellow-800',
  approved: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
  disbursed: 'bg-indigo-100 text-indigo-800',
};
