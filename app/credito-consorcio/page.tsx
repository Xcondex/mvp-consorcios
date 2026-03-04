'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Zap,
  Shield,
  AlertCircle,
  Banknote,
  ArrowRight,
  CheckCircle2,
  ArrowLeft,
  Clock,
  TrendingDown,
  ShieldCheck,
  Phone,
} from 'lucide-react';

type Option = 'credit' | 'sell' | null;

export default function CreditModule() {
  const [paidAmount, setPaidAmount] = useState<number | ''>('');
  const [option, setOption] = useState<Option>(null);
  const [step, setStep] = useState<'simulator' | 'form' | 'success'>('simulator');
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: '',
    cpf: '',
    phone: '',
    email: '',
    administrator: '',
    group: '',
    quota_number: '',
    notes: '',
  });

  const ltvPercentage = 0.40;
  const approvedCredit = paidAmount ? Number(paidAmount) * ltvPercentage : 0;
  const sellingDiscount = paidAmount ? Number(paidAmount) * 0.7 : 0;

  const formatBRL = (val: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(val);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 2000));
    setSubmitting(false);
    setStep('success');
  };

  return (
    <div className="min-h-screen bg-gray-900 font-sans text-white">
      {/* Navigation */}
      <nav className="border-b border-white/10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" />
            ConsórcioPRO
          </Link>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <ShieldCheck className="w-4 h-4 text-green-400" />
            Crédito Fiduciário Seguro
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {step === 'simulator' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 bg-white rounded-3xl overflow-hidden shadow-2xl">
            {/* Left: Pain & Value prop */}
            <div className="p-10 bg-blue-600 flex flex-col justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-5 text-[200px]">
                <Banknote />
              </div>
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 bg-blue-500 px-3 py-1.5 rounded-full text-blue-100 text-sm font-bold mb-6">
                  <Zap className="w-4 h-4 text-yellow-300" />
                  Crédito Instantâneo
                </div>
                <h1 className="text-4xl font-black mb-4 leading-tight text-white">
                  Não cancele seu consórcio. Transforme-o em PIX hoje.
                </h1>
                <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                  Use sua cota como garantia fiduciária. Você recebe o dinheiro agora, continua no grupo e não perde tudo que já pagou para a administradora.
                </p>
                <ul className="space-y-3 text-sm text-blue-50 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-300 flex-shrink-0" />
                    Sem consulta ao SPC/Serasa
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-300 flex-shrink-0" />
                    Dinheiro na conta em até 4 horas
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-300 flex-shrink-0" />
                    Contrato digital com alienação fiduciária
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-300 flex-shrink-0" />
                    Parcelas que cabem no seu bolso
                  </li>
                </ul>
              </div>
            </div>

            {/* Right: Simulator & dual option */}
            <div className="p-10 text-gray-900 flex flex-col justify-center">
              <h2 className="text-2xl font-bold mb-1">Simulador de Limite</h2>
              <p className="text-gray-500 text-sm mb-6">Descubra quanto podemos liberar na sua conta agora.</p>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Quanto você já pagou no consórcio?
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-gray-500 font-bold text-sm">R$</span>
                    <input
                      type="number"
                      value={paidAmount}
                      onChange={(e) => setPaidAmount(Number(e.target.value))}
                      placeholder="Ex: 40000"
                      className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl text-lg font-bold outline-none focus:ring-2 focus:ring-blue-600 transition-all text-gray-900"
                    />
                  </div>
                </div>

                {approvedCredit > 0 && (
                  <>
                    {/* Two options side by side */}
                    <div className="grid grid-cols-1 gap-3">
                      <button
                        onClick={() => { setOption('credit'); setStep('form'); }}
                        className={`p-4 rounded-2xl border-2 text-left transition-all hover:border-blue-500 hover:bg-blue-50 ${
                          option === 'credit' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-white'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                            <Shield className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 text-sm">Crédito com Garantia</p>
                            <p className="text-2xl font-black text-green-600">{formatBRL(approvedCredit)}</p>
                            <p className="text-xs text-gray-500 mt-0.5">
                              Você fica com a cota. Taxa a partir de 2,5% a.m.
                            </p>
                          </div>
                        </div>
                      </button>

                      <button
                        onClick={() => { setOption('sell'); setStep('form'); }}
                        className={`p-4 rounded-2xl border-2 text-left transition-all hover:border-red-400 hover:bg-red-50 ${
                          option === 'sell' ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                            <TrendingDown className="w-5 h-5 text-red-600" />
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 text-sm">Vender com Desconto</p>
                            <p className="text-2xl font-black text-red-600">~{formatBRL(sellingDiscount)}</p>
                            <p className="text-xs text-gray-500 mt-0.5">
                              Liquidez imediata. Receba em até 48h após venda.
                            </p>
                          </div>
                        </div>
                      </button>
                    </div>

                    {approvedCredit > 0 && (
                      <div className={`p-4 rounded-xl border-2 transition-all ${
                        approvedCredit > 0 ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-100'
                      }`}>
                        <div className="flex items-center gap-2 text-gray-500 text-xs font-bold mb-1">
                          <Shield className="w-4 h-4" />
                          Crédito Pré-Aprovado (40% LTV)
                        </div>
                        <div className="text-4xl font-black text-green-600">
                          {formatBRL(approvedCredit)}
                        </div>
                        {approvedCredit > 0 && (
                          <p className="text-xs text-green-700 mt-1.5 font-medium flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />
                            Baseado na garantia fiduciária da sua cota.
                          </p>
                        )}
                      </div>
                    )}
                  </>
                )}

                <button
                  onClick={() => { if (approvedCredit > 0) { setOption('credit'); setStep('form'); } }}
                  disabled={!approvedCredit}
                  className="w-full bg-gray-900 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-black transition-colors"
                >
                  Solicitar Crédito Agora
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 'form' && (
          <div className="max-w-2xl mx-auto bg-white rounded-3xl overflow-hidden shadow-2xl text-gray-900">
            <div className="bg-blue-600 p-6 text-white">
              <button
                onClick={() => setStep('simulator')}
                className="flex items-center gap-1.5 text-blue-200 hover:text-white text-sm mb-4"
              >
                <ArrowLeft className="w-4 h-4" /> Voltar
              </button>
              <h2 className="text-2xl font-black">
                {option === 'credit' ? '💰 Solicitação de Crédito' : '📋 Venda sua Cota'}
              </h2>
              <p className="text-blue-100 text-sm mt-1">
                {option === 'credit'
                  ? `Crédito solicitado: ${formatBRL(approvedCredit)}`
                  : `Valor estimado: ~${formatBRL(sellingDiscount)}`}
              </p>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Nome Completo *</label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">CPF *</label>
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
                  <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Telefone / WhatsApp *</label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder="(11) 99999-9999"
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">E-mail *</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Administradora *</label>
                  <input
                    required
                    type="text"
                    value={form.administrator}
                    onChange={(e) => setForm((f) => ({ ...f, administrator: e.target.value }))}
                    placeholder="Ex: Embracon, Porto Seguro"
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Nº do Grupo</label>
                  <input
                    type="text"
                    value={form.group}
                    onChange={(e) => setForm((f) => ({ ...f, group: e.target.value }))}
                    placeholder="Ex: 1234"
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Nº da Cota</label>
                  <input
                    type="text"
                    value={form.quota_number}
                    onChange={(e) => setForm((f) => ({ ...f, quota_number: e.target.value }))}
                    placeholder="Ex: 042"
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">
                    Valor já Pago (R$) *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-gray-500 font-bold text-sm">R$</span>
                    <input
                      required
                      type="number"
                      value={paidAmount}
                      onChange={(e) => setPaidAmount(Number(e.target.value))}
                      className="w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">Observações (opcional)</label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                  placeholder="Alguma informação adicional sobre sua cota ou situação..."
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              {/* Summary */}
              <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm">
                <p className="font-bold text-gray-700">Resumo da Solicitação</p>
                <div className="flex justify-between">
                  <span className="text-gray-500">Tipo</span>
                  <span className="font-semibold">{option === 'credit' ? 'Crédito com Garantia' : 'Venda de Cota'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Valor pago</span>
                  <span className="font-semibold">{paidAmount ? formatBRL(Number(paidAmount)) : '—'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">
                    {option === 'credit' ? 'Crédito aprovado (40% LTV)' : 'Estimativa de venda'}
                  </span>
                  <span className="font-bold text-green-700">
                    {option === 'credit' ? formatBRL(approvedCredit) : `~${formatBRL(sellingDiscount)}`}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 transition-colors"
              >
                {submitting ? 'Enviando para o back-office...' : 'Enviar Solicitação'}
                {!submitting && <ArrowRight className="w-5 h-5" />}
              </button>
              <p className="text-xs text-gray-400 text-center">
                Nossa equipe entrará em contato em até 2 horas úteis via WhatsApp.
              </p>
            </form>
          </div>
        )}

        {step === 'success' && (
          <div className="max-w-lg mx-auto bg-white rounded-3xl p-10 shadow-2xl text-gray-900 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-3">Solicitação Enviada!</h2>
            <p className="text-gray-500 mb-8">
              Nossa equipe de crédito recebeu sua solicitação e entrará em contato pelo WhatsApp informado em até{' '}
              <strong className="text-gray-800">2 horas úteis</strong>.
            </p>
            <div className="bg-gray-50 rounded-2xl p-6 text-left space-y-3 text-sm mb-8">
              <p className="font-bold text-gray-700 mb-2">Próximos Passos</p>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-black text-xs flex-shrink-0">1</div>
                <p className="text-gray-600">Nossa equipe analisa sua documentação e verifica a cota na administradora</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-black text-xs flex-shrink-0">2</div>
                <p className="text-gray-600">Você recebe a proposta formal com taxa de juros e prazo via WhatsApp</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-black text-xs flex-shrink-0">3</div>
                <p className="text-gray-600">Assina o contrato de alienação fiduciária digitalmente</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-black text-xs flex-shrink-0">4</div>
                <p className="text-gray-600 font-semibold text-green-700">PIX cai na sua conta em até 4 horas!</p>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/5511999999999"
                className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl transition-colors"
              >
                <Phone className="w-5 h-5" />
                Falar pelo WhatsApp
              </a>
              <Link
                href="/"
                className="text-gray-500 hover:text-gray-700 text-sm font-medium transition-colors"
              >
                Voltar para o início
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Trust badges at bottom */}
      {step === 'simulator' && (
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center gap-2">
              <Clock className="w-7 h-7 text-blue-400" />
              <p className="font-bold text-white text-sm">PIX em até 4 horas</p>
              <p className="text-gray-400 text-xs">Após aprovação e assinatura do contrato digital</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Shield className="w-7 h-7 text-green-400" />
              <p className="font-bold text-white text-sm">Contrato juridicamente válido</p>
              <p className="text-gray-400 text-xs">Alienação fiduciária registrada nos termos da lei brasileira</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <CheckCircle2 className="w-7 h-7 text-yellow-400" />
              <p className="font-bold text-white text-sm">Sem burocracia excessiva</p>
              <p className="text-gray-400 text-xs">Sem consulta ao SPC/Serasa. Só sua cota como garantia.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
