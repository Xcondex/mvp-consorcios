'use client';

import Link from 'next/link';
import {
  ShieldCheck,
  TrendingUp,
  Building2,
  Zap,
  ArrowRight,
  CheckCircle2,
  Lock,
  BarChart3,
  Users,
  Star,
  Phone,
  FileText,
} from 'lucide-react';

const stats = [
  { label: 'Cotas na Plataforma', value: '2.400+' },
  { label: 'Volume em Escrow', value: 'R$ 48M' },
  { label: 'Corretoras Parceiras', value: '127' },
  { label: 'Taxa de Sucesso', value: '98.7%' },
];

const features = [
  {
    icon: Building2,
    title: 'White Label B2B2C',
    description:
      'Ofereça sua tecnologia para corretoras. Cada parceira tem seu próprio link e painel personalizado, mas todo o estoque é centralizado na sua base de dados.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    href: '/parceiro',
  },
  {
    icon: ShieldCheck,
    title: 'Escrow de Taxa Zero Risco',
    description:
      'O dinheiro do comprador fica bloqueado na nossa conta de escrow e só é liberado ao vendedor após a validação da documentação. Monetize o medo gerado pelo STJ.',
    color: 'text-green-600',
    bg: 'bg-green-50',
    href: '/admin/escrow',
  },
  {
    icon: BarChart3,
    title: 'Radar FIDC',
    description:
      'Algoritmo que filtra automaticamente as cotas com maiores descontos da rede, criando o fluxo de originação para estruturar seu Fundo de Investimento em Direitos Creditórios.',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    href: '/admin/radar',
  },
  {
    icon: Lock,
    title: 'Crédito com Garantia Fiduciária',
    description:
      'Transforme cotas em liquidez imediata. Ofereça até 40% do valor pago como crédito com alienação fiduciária. Ganhe nos juros ou execute a garantia.',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    href: '/credito-consorcio',
  },
  {
    icon: Zap,
    title: 'Micro-consórcios Express',
    description:
      'E-commerce de cotas de baixo ticket (eletrônicos, serviços, estética). Aprovação em 3 cliques, pagamento via PIX, taxa fixa de processamento.',
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
    href: '/consorcio-elite',
  },
  {
    icon: TrendingUp,
    title: 'Dashboard Mestre',
    description:
      'Visão 360° de toda a rede. Revenue combinado, pipeline de escrow, oportunidades FIDC e leads de crédito. Tudo em um único painel de controle.',
    color: 'text-red-600',
    bg: 'bg-red-50',
    href: '/admin',
  },
];

const plans = [
  {
    name: 'Basic',
    price: 'R$ 297',
    period: '/mês',
    description: 'Para corretoras iniciantes',
    features: [
      'Até 50 cotas ativas',
      'Link White Label próprio',
      'Painel de comissões',
      'Suporte por e-mail',
    ],
    cta: 'Começar Grátis',
    highlight: false,
  },
  {
    name: 'Pro',
    price: 'R$ 697',
    period: '/mês',
    description: 'Para corretoras consolidadas',
    features: [
      'Cotas ilimitadas',
      'Link White Label + logo personalizada',
      'Import via planilha Excel',
      'Acesso ao Radar FIDC',
      'Suporte prioritário',
      'Relatórios avançados',
    ],
    cta: 'Assinar Pro',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Sob consulta',
    period: '',
    description: 'Para grupos e redes de corretagem',
    features: [
      'Multi-unidades',
      'API de integração',
      'Gerente de conta dedicado',
      'SLA garantido',
      'Customização total',
    ],
    cta: 'Falar com Vendas',
    highlight: false,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black text-gray-900">
              COTA <span className="text-blue-600">SEGURA</span>
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-gray-900 transition-colors">Funcionalidades</a>
            <a href="#plans" className="hover:text-gray-900 transition-colors">Planos</a>
            <a href="#how-it-works" className="hover:text-gray-900 transition-colors">Como Funciona</a>
            <Link href="/captura" className="hover:text-gray-900 transition-colors">Vender Cotas</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/broker/dashboard"
              className="text-sm font-semibold text-gray-700 hover:text-gray-900 transition-colors"
            >
              Entrar
            </Link>
            <Link
              href="/parceiro"
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-colors"
            >
              Ser Parceiro
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 px-4 py-2 rounded-full text-blue-200 text-sm font-semibold mb-8">
              <Zap className="w-4 h-4 text-yellow-400" />
              Marketplace as a Service — Lançamento MVP
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              O Pedágio Fiduciário do
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                {' '}Mercado Secundário{' '}
              </span>
              de Consórcios
            </h1>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl leading-relaxed">
              Rentabilize as ineficiências do mercado sem assumir risco de capital. Escrow integrado,
              White Label para corretoras, Radar FIDC e crédito com garantia fiduciária — tudo em uma plataforma.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/parceiro"
                className="bg-white text-blue-900 font-black text-lg px-8 py-4 rounded-2xl hover:bg-blue-50 transition-all shadow-xl flex items-center gap-2 justify-center"
              >
                Seja Parceiro
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/captura"
                className="border-2 border-blue-400/50 text-white font-bold text-lg px-8 py-4 rounded-2xl hover:bg-white/10 transition-all flex items-center gap-2 justify-center"
              >
                <FileText className="w-5 h-5" />
                Enviar Cota Cancelada
              </Link>
              <Link
                href="/credito-consorcio"
                className="border border-white/30 text-white font-bold text-lg px-8 py-4 rounded-2xl hover:bg-white/10 transition-all flex items-center gap-2 justify-center"
              >
                Usar Cota como Garantia
              </Link>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="relative border-t border-blue-800/50 bg-blue-950/50">
          <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-black text-white mb-1">{stat.value}</p>
                <p className="text-blue-300 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">
              5 Engrenagens de Monetização
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Um ecossistema onde o principal ativo não é o consórcio em si, mas o monopólio da
              infraestrutura segura para negociá-lo.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Link
                key={feature.title}
                href={feature.href}
                className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-lg hover:border-gray-200 transition-all group"
              >
                <div className={`w-12 h-12 ${feature.bg} rounded-xl flex items-center justify-center mb-5`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
                <div className="mt-4 flex items-center gap-1 text-blue-600 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  Acessar <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Como Funciona</h2>
            <p className="text-lg text-gray-500">Três personas, um ecossistema de valor</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Broker flow */}
            <Link href="/parceiro" className="group">
              <div className="bg-blue-900 text-white rounded-2xl p-8 h-full hover:bg-blue-800 transition-colors">
                <div className="w-10 h-10 bg-blue-700 rounded-xl flex items-center justify-center mb-4">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">A Corretora (B2B)</h3>
                <ol className="space-y-3 text-blue-100 text-sm">
                  <li className="flex gap-3"><span className="font-bold text-white shrink-0">1.</span> <span>Faz login no painel SaaS</span></li>
                  <li className="flex gap-3"><span className="font-bold text-white shrink-0">2.</span> <span>Cadastra cotas via formulário ou planilha Excel</span></li>
                  <li className="flex gap-3"><span className="font-bold text-white shrink-0">3.</span> <span>Obtém o link White Label exclusivo</span></li>
                  <li className="flex gap-3"><span className="font-bold text-white shrink-0">4.</span> <span>Envia o link para seus clientes via WhatsApp/email</span></li>
                  <li className="flex gap-3"><span className="font-bold text-white shrink-0">5.</span> <span>Acompanha comissões em tempo real</span></li>
                </ol>
                <div className="mt-6 flex items-center gap-2 text-blue-200 text-sm font-semibold group-hover:text-white transition-colors">
                  Criar minha vitrine <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>

            {/* Buyer flow */}
            <Link href="/consorcio-elite" className="group">
              <div className="bg-green-700 text-white rounded-2xl p-8 h-full hover:bg-green-600 transition-colors">
                <div className="w-10 h-10 bg-green-600 group-hover:bg-green-500 rounded-xl flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">O Comprador (B2C)</h3>
                <ol className="space-y-3 text-green-100 text-sm">
                  <li className="flex gap-3"><span className="font-bold text-white shrink-0">1.</span> <span>Acessa o link da corretora</span></li>
                  <li className="flex gap-3"><span className="font-bold text-white shrink-0">2.</span> <span>Visualiza cotas com desconto e rentabilidade</span></li>
                  <li className="flex gap-3"><span className="font-bold text-white shrink-0">3.</span> <span>Clica em comprar com garantia</span></li>
                  <li className="flex gap-3"><span className="font-bold text-white shrink-0">4.</span> <span>Paga via PIX — dinheiro vai para Escrow</span></li>
                  <li className="flex gap-3"><span className="font-bold text-white shrink-0">5.</span> <span>Recebe transferência após admin confirmar</span></li>
                </ol>
                <div className="mt-6 flex items-center gap-2 text-green-200 text-sm font-semibold group-hover:text-white transition-colors">
                  Ver vitrine exemplo <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>

            {/* Seller flow */}
            <Link href="/credito-consorcio" className="group">
              <div className="bg-orange-600 text-white rounded-2xl p-8 h-full hover:bg-orange-500 transition-colors">
                <div className="w-10 h-10 bg-orange-500 group-hover:bg-orange-400 rounded-xl flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-4">O Vendedor Urgente</h3>
                <ol className="space-y-3 text-orange-100 text-sm">
                  <li className="flex gap-3"><span className="font-bold text-white shrink-0">1.</span> <span>Acessa &ldquo;Precisa de dinheiro hoje?&rdquo;</span></li>
                  <li className="flex gap-3"><span className="font-bold text-white shrink-0">2.</span> <span>Informa valor pago no consórcio</span></li>
                  <li className="flex gap-3"><span className="font-bold text-white shrink-0">3.</span> <span>Escolhe: vender com desconto OU crédito com garantia</span></li>
                  <li className="flex gap-3"><span className="font-bold text-white shrink-0">4.</span> <span>Lead vai para back-office para aprovação</span></li>
                  <li className="flex gap-3"><span className="font-bold text-white shrink-0">5.</span> <span>Recebe PIX em até 4 horas</span></li>
                </ol>
                <div className="mt-6 flex items-center gap-2 text-orange-200 text-sm font-semibold group-hover:text-white transition-colors">
                  Simular crédito <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section id="plans" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-4">Planos para Corretoras</h2>
            <p className="text-lg text-gray-500">
              Além da mensalidade, cobramos uma taxa de sucesso (split) em cada negócio fechado.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 ${
                  plan.highlight
                    ? 'bg-blue-900 text-white ring-4 ring-blue-400 scale-105'
                    : 'bg-white border border-gray-200'
                }`}
              >
                {plan.highlight && (
                  <div className="flex items-center gap-1 text-yellow-400 text-xs font-bold mb-3">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    MAIS POPULAR
                  </div>
                )}
                <h3 className={`text-xl font-bold mb-1 ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-4 ${plan.highlight ? 'text-blue-200' : 'text-gray-500'}`}>
                  {plan.description}
                </p>
                <div className="mb-6">
                  <span className={`text-4xl font-black ${plan.highlight ? 'text-white' : 'text-gray-900'}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.highlight ? 'text-blue-200' : 'text-gray-400'}`}>
                    {plan.period}
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <CheckCircle2
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                          plan.highlight ? 'text-green-400' : 'text-green-500'
                        }`}
                      />
                      <span className={plan.highlight ? 'text-blue-100' : 'text-gray-600'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/parceiro"
                  className={`block w-full text-center font-bold py-3 rounded-xl transition-colors ${
                    plan.highlight
                      ? 'bg-white text-blue-900 hover:bg-blue-50'
                      : 'bg-gray-900 text-white hover:bg-black'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust signals */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <Lock className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h4 className="font-bold text-gray-900 mb-1">Escrow Regulamentado</h4>
              <p className="text-sm text-gray-500">
                Integração com Asaas e Pagar.me. Fundos bloqueados até validação documental completa.
              </p>
            </div>
            <div>
              <Users className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <h4 className="font-bold text-gray-900 mb-1">Multi-Tenant Seguro</h4>
              <p className="text-sm text-gray-500">
                Cada corretora tem seus dados isolados. Row Level Security ativado no banco de dados.
              </p>
            </div>
            <div>
              <ShieldCheck className="w-8 h-8 text-purple-600 mx-auto mb-3" />
              <h4 className="font-bold text-gray-900 mb-1">Contrato Digital</h4>
              <p className="text-sm text-gray-500">
                Alienação fiduciária digital para operações de crédito. Juridicamente válido no Brasil.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 bg-blue-950 text-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-black mb-4">
            Pronto para dominar o mercado secundário de consórcios?
          </h2>
          <p className="text-blue-200 text-lg mb-8">
            Lance hoje. Escale amanhã. Comece com zero risco de capital.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/parceiro"
              className="bg-white text-blue-900 font-black text-lg px-8 py-4 rounded-2xl hover:bg-blue-50 transition-all"
            >
              Criar Minha Vitrine
            </Link>
            <Link
              href="/captura"
              className="border-2 border-blue-400 text-white font-bold text-lg px-8 py-4 rounded-2xl hover:bg-blue-900 transition-all"
            >
              Enviar Cota Cancelada
            </Link>
            <Link
              href="/admin"
              className="border border-blue-600 text-blue-200 font-bold text-lg px-8 py-4 rounded-2xl hover:bg-blue-900 transition-all"
            >
              Admin Master
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h5 className="font-bold text-white text-sm mb-3">Plataforma</h5>
              <ul className="space-y-2 text-sm">
                <li><Link href="/parceiro" className="hover:text-white transition-colors">Ser Parceiro</Link></li>
                <li><Link href="/broker/dashboard" className="hover:text-white transition-colors">Dashboard Corretora</Link></li>
                <li><Link href="/consorcio-elite" className="hover:text-white transition-colors">Vitrine (Demo)</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-white text-sm mb-3">Para Vendedores</h5>
              <ul className="space-y-2 text-sm">
                <li><Link href="/captura" className="hover:text-white transition-colors">Vender Cota Cancelada</Link></li>
                <li><Link href="/credito-consorcio" className="hover:text-white transition-colors">Crédito com Garantia</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-white text-sm mb-3">Admin</h5>
              <ul className="space-y-2 text-sm">
                <li><Link href="/admin" className="hover:text-white transition-colors">Dashboard Global</Link></li>
                <li><Link href="/admin/radar" className="hover:text-white transition-colors">Radar FIDC</Link></li>
                <li><Link href="/admin/escrow" className="hover:text-white transition-colors">Painel de Escrow</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-white text-sm mb-3">Legal</h5>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-white" />
              </div>
              <span className="font-black text-white">COTA <span className="text-blue-400">SEGURA</span></span>
            </div>
            <p className="text-sm text-center text-gray-500">
              © 2025 Cota Segura — Powered by TollFid INFRA. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
