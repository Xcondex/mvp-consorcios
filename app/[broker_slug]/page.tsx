'use client';

import React, { useState, use } from 'react';
import { mockBrokers, mockQuotas } from '@/lib/mock-data';
import { formatBRL } from '@/lib/format';
import { Quota } from '@/types';
import Link from 'next/link';
import {
  ShieldCheck,
  TrendingUp,
  Lock,
  ArrowRight,
  CheckCircle2,
  Zap,
  Building2,
  ArrowLeft,
  X,
  QrCode,
} from 'lucide-react';

const categoryIcon: Record<string, string> = {
  imovel: '🏠',
  auto: '🚗',
  eletro: '📱',
  servicos: '✨',
};

interface CheckoutModalProps {
  quota: Quota;
  onClose: () => void;
}

function CheckoutModal({ quota, onClose }: CheckoutModalProps) {
  const [step, setStep] = useState<'form' | 'pix' | 'success'>('form');
  const [form, setForm] = useState({ name: '', cpf: '', email: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setStep('pix');
  };

  const handlePixConfirm = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setLoading(false);
    setStep('success');
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-blue-900 p-6 text-white flex justify-between items-start">
          <div>
            <div className="flex items-center gap-1.5 text-blue-200 text-xs mb-1">
              <ShieldCheck className="w-3.5 h-3.5 text-green-400" />
              Compra com Escrow Protegido
            </div>
            <p className="font-black text-lg">{categoryIcon[quota.category]} Cota #{quota.id}</p>
            <p className="text-blue-200 text-sm">{formatBRL(quota.asking_price)}</p>
          </div>
          <button onClick={onClose} className="text-blue-200 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Escrow assurance */}
        <div className="bg-green-50 border-b border-green-100 px-6 py-3 flex items-center gap-2">
          <Lock className="w-4 h-4 text-green-600 flex-shrink-0" />
          <p className="text-xs text-green-800 font-medium">
            Seu dinheiro é bloqueado em Escrow e <strong>só liberado ao vendedor após a transferência oficial</strong> na administradora.
          </p>
        </div>

        <div className="p-6">
          {step === 'form' && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-bold text-gray-900">Seus Dados</h3>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Nome Completo</label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">CPF</label>
                <input
                  required
                  type="text"
                  value={form.cpf}
                  onChange={(e) => setForm((f) => ({ ...f, cpf: e.target.value }))}
                  placeholder="000.000.000-00"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">E-mail</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              {/* Price breakdown */}
              <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Preço da cota</span>
                  <span>{formatBRL(quota.asking_price)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Taxa de escrow (5%)</span>
                  <span>{formatBRL(quota.asking_price * 0.05)}</span>
                </div>
                <div className="flex justify-between font-black text-gray-900 border-t border-gray-200 pt-2 mt-2">
                  <span>Total</span>
                  <span>{formatBRL(quota.asking_price)}</span>
                </div>
                <p className="text-xs text-gray-400">
                  * A taxa de escrow já está incluída no preço. Sem surpresas.
                </p>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                {loading ? 'Gerando PIX...' : 'Continuar para o PIX'}
                {!loading && <ArrowRight className="w-5 h-5" />}
              </button>
            </form>
          )}

          {step === 'pix' && (
            <div className="text-center space-y-5">
              <div className="bg-gray-50 rounded-2xl p-6">
                <QrCode className="w-24 h-24 text-gray-800 mx-auto mb-3" />
                <p className="font-bold text-gray-900 text-lg">{formatBRL(quota.asking_price)}</p>
                <p className="text-xs text-gray-500 mt-1">Válido por 30 minutos</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-800">
                <p className="font-bold mb-1">Pague com PIX no seu banco</p>
                <p>Após o pagamento, seu dinheiro ficará em <strong>Escrow</strong> até a transferência oficial da cota.</p>
              </div>
              <div className="bg-gray-100 rounded-xl px-4 py-3 text-xs font-mono text-gray-600 break-all text-left">
                00020126580014br.gov.bcb.pix0136{quota.id}5204000053039865802BR5913CONSORCIOSPRO6009SAO PAULO62140510{Math.random().toString(36).slice(2, 12)}6304
              </div>
              <button
                onClick={handlePixConfirm}
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                {loading ? 'Confirmando...' : 'Confirmar Pagamento'}
                {!loading && <CheckCircle2 className="w-5 h-5" />}
              </button>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center space-y-5 py-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-black text-gray-900">Pagamento Recebido!</h3>
                <p className="text-gray-500 text-sm mt-2">
                  Seus fundos estão seguros em Escrow. Você será notificado por e-mail quando a transferência da cota for confirmada pela administradora.
                </p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 text-left space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Cota</span>
                  <span className="font-bold">#{quota.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Valor pago</span>
                  <span className="font-bold">{formatBRL(quota.asking_price)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Status</span>
                  <span className="font-bold text-blue-700">Fundos Bloqueados (Escrow)</span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-full bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-black transition-colors"
              >
                Fechar
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BrokerStorefront({ params }: { params: Promise<{ broker_slug: string }> }) {
  const { broker_slug } = use(params);
  const broker = mockBrokers.find((b) => b.slug === broker_slug) ?? mockBrokers[0];
  const quotas = mockQuotas.filter((q) => q.broker_id === broker.id && q.status === 'available');

  const [selectedQuota, setSelectedQuota] = useState<Quota | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filtered = quotas.filter(
    (q) => categoryFilter === 'all' || q.category === categoryFilter
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Navbar White Label */}
      <nav style={{ backgroundColor: broker.theme_color }} className="text-white py-4 shadow-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center font-black">
              {broker.name.charAt(0)}
            </div>
            <span className="text-xl font-black">{broker.name}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm">
              <ShieldCheck className="w-4 h-4 text-green-400" />
              <span className="hidden sm:inline">Ambiente 100% Seguro (Escrow)</span>
            </div>
            <Link
              href="/credito-consorcio"
              className="hidden md:flex items-center gap-1.5 text-sm font-semibold bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-full transition-colors"
            >
              <Zap className="w-3.5 h-3.5 text-yellow-300" />
              Precisa de Crédito?
            </Link>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Hero */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 text-sm font-semibold text-gray-500 mb-3">
            <Building2 className="w-4 h-4" />
            Vitrine Oficial — {broker.name}
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Cotas Canceladas com Alta Rentabilidade
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Compre cotas com desconto real. Seu dinheiro só é liberado ao vendedor{' '}
            <strong className="text-gray-800">após a administradora confirmar a transferência</strong> para o seu nome.
          </p>
        </div>

        {/* How escrow works — trust banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {[
            { icon: Lock, title: 'Você Paga via PIX', desc: 'O dinheiro vai para nossa conta de Escrow, não para o vendedor.' },
            { icon: ShieldCheck, title: 'Documentação Validada', desc: 'Nossa equipe verifica a transferência na administradora.' },
            { icon: CheckCircle2, title: 'Liberação Final', desc: 'Apenas após a confirmação, o vendedor recebe. Você está protegido.' },
          ].map((step, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-start gap-3">
              <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <step.icon className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">{step.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Category filters */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {['all', 'imovel', 'auto', 'eletro', 'servicos'].map((cat) => {
            const labels: Record<string, string> = {
              all: 'Todas', imovel: '🏠 Imóvel', auto: '🚗 Veículo',
              eletro: '📱 Eletro', servicos: '✨ Serviços',
            };
            return (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  categoryFilter === cat
                    ? 'bg-blue-900 text-white'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300'
                }`}
              >
                {labels[cat]}
              </button>
            );
          })}
        </div>

        {/* Quota Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>Nenhuma cota disponível nesta categoria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((quota) => (
              <div
                key={quota.id}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-md hover:shadow-xl transition-all relative overflow-hidden"
              >
                {/* Discount Badge */}
                <div className="absolute top-0 right-0 bg-green-500 text-white text-xs font-black px-3 py-1.5 rounded-bl-2xl flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  {quota.discount_percentage.toFixed(0)}% desc.
                </div>

                {/* Micro-consortium badge */}
                {quota.is_micro_consortium && (
                  <div className="absolute top-0 left-0 bg-yellow-400 text-yellow-900 text-xs font-black px-3 py-1.5 rounded-br-2xl flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    Entrega Rápida
                  </div>
                )}

                <div className="mt-4">
                  <p className="text-gray-400 font-semibold uppercase tracking-wider text-xs mb-1">
                    {categoryIcon[quota.category]} {quota.category.charAt(0).toUpperCase() + quota.category.slice(1)}
                    {quota.administrator_name && ` — ${quota.administrator_name}`}
                  </p>

                  {quota.credit_value && (
                    <p className="text-3xl font-black text-gray-900 mb-4">
                      Crédito: {formatBRL(quota.credit_value)}
                    </p>
                  )}

                  <div className="space-y-2 mb-5 bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Valor já pago:</span>
                      <span className="font-semibold text-gray-700">{formatBRL(quota.paid_amount)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold border-t border-gray-200 pt-2 mt-2">
                      <span className="text-gray-900">Preço de venda:</span>
                      <span className="text-blue-700">{formatBRL(quota.asking_price)}</span>
                    </div>
                    <p className="text-xs text-green-600 font-semibold">
                      Você paga {formatBRL(quota.paid_amount - quota.asking_price)} abaixo do valor pago!
                    </p>
                  </div>

                  {quota.description && (
                    <p className="text-xs text-gray-400 mb-4 line-clamp-2">{quota.description}</p>
                  )}

                  <ul className="text-xs text-gray-500 mb-5 space-y-1.5">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                      Documentação pré-verificada
                    </li>
                    <li className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      Compra via Conta Escrow — sem risco STJ
                    </li>
                    {quota.is_micro_consortium && (
                      <li className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-yellow-500 flex-shrink-0" />
                        Processamento express em até 24h
                      </li>
                    )}
                  </ul>

                  <button
                    onClick={() => setSelectedQuota(quota)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
                  >
                    Comprar com Garantia
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Credit CTA */}
        <div className="mt-16 bg-gradient-to-r from-orange-600 to-red-700 rounded-2xl p-8 text-white text-center">
          <Zap className="w-10 h-10 text-yellow-300 mx-auto mb-4" />
          <h2 className="text-2xl font-black mb-2">Precisa de Dinheiro Agora?</h2>
          <p className="text-orange-100 mb-6">
            Use sua cota de consórcio como garantia. Receba até 40% do valor já pago em crédito — sem consulta ao SPC/Serasa.
          </p>
          <Link
            href="/credito-consorcio"
            className="inline-flex items-center gap-2 bg-white text-orange-700 font-black px-6 py-3 rounded-xl hover:bg-orange-50 transition-colors"
          >
            Simular Crédito Agora
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </main>

      {/* Back to home */}
      <div className="max-w-6xl mx-auto px-6 py-6 border-t border-gray-200">
        <Link href="/" className="flex items-center gap-2 text-sm text-gray-400 hover:text-gray-700 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Voltar para ConsórcioPRO
        </Link>
      </div>

      {/* Checkout Modal */}
      {selectedQuota && (
        <CheckoutModal quota={selectedQuota} onClose={() => setSelectedQuota(null)} />
      )}
    </div>
  );
}

// Needed for unused import
function Package({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  );
}
