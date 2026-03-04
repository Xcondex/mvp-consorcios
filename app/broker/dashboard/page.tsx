'use client';

import React, { useState } from 'react';
import { mockQuotas, mockBrokers } from '@/lib/mock-data';
import { formatBRL, statusLabel, statusColor, categoryLabel } from '@/lib/format';
import { Quota, QuotaCategory } from '@/types';
import {
  Upload,
  Link as LinkIcon,
  Copy,
  CheckCircle,
  PlusCircle,
  BarChart3,
  Package,
  DollarSign,
  ExternalLink,
  Trash2,
  Building2,
} from 'lucide-react';

const broker = mockBrokers[0];

interface QuotaForm {
  category: QuotaCategory;
  administrator_name: string;
  credit_value: string;
  paid_amount: string;
  asking_price: string;
  description: string;
}

const emptyForm: QuotaForm = {
  category: 'imovel',
  administrator_name: '',
  credit_value: '',
  paid_amount: '',
  asking_price: '',
  description: '',
};

export default function BrokerDashboard() {
  const [copied, setCopied] = useState(false);
  const [quotas, setQuotas] = useState<Quota[]>(
    mockQuotas.filter((q) => q.broker_id === broker.id)
  );
  const [form, setForm] = useState<QuotaForm>(emptyForm);
  const [publishing, setPublishing] = useState(false);

  const brokerLink = `${typeof window !== 'undefined' ? window.location.origin : 'https://seuapp.com'}/${broker.slug}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(brokerLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const discountCalc =
    form.paid_amount && form.asking_price
      ? (((Number(form.paid_amount) - Number(form.asking_price)) / Number(form.paid_amount)) * 100).toFixed(1)
      : null;

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.paid_amount || !form.asking_price) return;
    setPublishing(true);
    await new Promise((r) => setTimeout(r, 1000));

    const newQuota: Quota = {
      id: `QT-${Math.floor(Math.random() * 9000 + 1000)}`,
      broker_id: broker.id,
      seller_id: 'u_new',
      category: form.category,
      status: 'available',
      administrator_name: form.administrator_name || undefined,
      credit_value: form.credit_value ? Number(form.credit_value) : undefined,
      paid_amount: Number(form.paid_amount),
      asking_price: Number(form.asking_price),
      discount_percentage: Number(discountCalc ?? 0),
      description: form.description || undefined,
      is_micro_consortium: ['eletro', 'servicos'].includes(form.category),
      created_at: new Date().toISOString(),
      broker,
    };

    setQuotas((prev) => [newQuota, ...prev]);
    setForm(emptyForm);
    setPublishing(false);
  };

  const handleRemove = (id: string) => {
    setQuotas((prev) => prev.filter((q) => q.id !== id));
  };

  const totalActive = quotas.filter((q) => q.status === 'available').length;
  const totalSales = quotas.filter((q) => q.status === 'liquidated').length;
  const commissionEstimate = quotas
    .filter((q) => q.status === 'liquidated')
    .reduce((sum, q) => sum + q.asking_price * (broker.split_fee_percentage / 100) * 0.5, 0);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <nav className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-sm"
              style={{ backgroundColor: broker.theme_color }}
            >
              {broker.name.charAt(0)}
            </div>
            <div>
              <p className="font-bold text-gray-900 text-sm">{broker.name}</p>
              <p className="text-xs text-gray-400">Painel do Parceiro — Plano {broker.saas_plan.toUpperCase()}</p>
            </div>
          </div>
          <a
            href={`/${broker.slug}`}
            target="_blank"
            className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            Ver Vitrine
          </a>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* White Label Link Banner */}
        <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-6 mb-8 text-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-blue-200 text-xs font-bold uppercase mb-1 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5" />
                Sua Vitrine White Label Exclusiva
              </p>
              <p className="text-sm text-blue-100">
                Envie este link para seus clientes. Todas as vendas são rastreadas para você.
              </p>
            </div>
            <div className="flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-2.5 rounded-xl backdrop-blur-sm">
              <LinkIcon className="w-4 h-4 text-blue-200 flex-shrink-0" />
              <span className="text-sm font-medium text-white truncate max-w-[220px]">{brokerLink}</span>
              <button
                onClick={copyToClipboard}
                className="ml-2 flex items-center gap-1.5 text-sm font-bold text-blue-200 hover:text-white transition-colors whitespace-nowrap"
              >
                {copied ? (
                  <><CheckCircle className="w-4 h-4 text-green-400" /> Copiado!</>
                ) : (
                  <><Copy className="w-4 h-4" /> Copiar</>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center">
                <Package className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-sm font-medium text-gray-600">Cotas na Vitrine</p>
            </div>
            <p className="text-2xl font-black text-gray-900">{totalActive}</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-sm font-medium text-gray-600">Vendas Realizadas</p>
            </div>
            <p className="text-2xl font-black text-gray-900">{totalSales}</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 bg-yellow-50 rounded-xl flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-yellow-600" />
              </div>
              <p className="text-sm font-medium text-gray-600">Comissão Estimada</p>
            </div>
            <p className="text-2xl font-black text-gray-900">{formatBRL(commissionEstimate)}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Register quota form */}
          <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <PlusCircle className="text-blue-600 w-5 h-5" />
              Cadastrar Nova Cota
            </h2>
            <form className="space-y-4" onSubmit={handlePublish}>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">
                  Categoria
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as QuotaCategory }))}
                  className="w-full border border-gray-200 rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="imovel">Imóvel</option>
                  <option value="auto">Veículo</option>
                  <option value="eletro">Eletrodoméstico (Micro)</option>
                  <option value="servicos">Serviços (Micro)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">
                  Administradora
                </label>
                <input
                  type="text"
                  value={form.administrator_name}
                  onChange={(e) => setForm((f) => ({ ...f, administrator_name: e.target.value }))}
                  placeholder="Ex: Embracon, Porto Seguro"
                  className="w-full border border-gray-200 rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">
                  Crédito Total (R$)
                </label>
                <input
                  type="number"
                  value={form.credit_value}
                  onChange={(e) => setForm((f) => ({ ...f, credit_value: e.target.value }))}
                  placeholder="Ex: 200000"
                  className="w-full border border-gray-200 rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">
                  Valor já Pago (R$) *
                </label>
                <input
                  required
                  type="number"
                  value={form.paid_amount}
                  onChange={(e) => setForm((f) => ({ ...f, paid_amount: e.target.value }))}
                  placeholder="Ex: 50000"
                  className="w-full border border-gray-200 rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">
                  Preço de Venda (R$) *
                </label>
                <input
                  required
                  type="number"
                  value={form.asking_price}
                  onChange={(e) => setForm((f) => ({ ...f, asking_price: e.target.value }))}
                  placeholder="Ex: 35000"
                  className="w-full border border-gray-200 rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {discountCalc && Number(discountCalc) > 0 && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-3 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                  <p className="text-sm font-semibold text-green-800">
                    Desconto calculado: <strong>{discountCalc}%</strong>
                  </p>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1 uppercase tracking-wide">
                  Descrição (opcional)
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  rows={2}
                  placeholder="Detalhes da cota..."
                  className="w-full border border-gray-200 rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={publishing}
                className="w-full bg-gray-900 disabled:bg-gray-400 text-white font-bold py-3 rounded-xl hover:bg-black transition-colors flex items-center justify-center gap-2"
              >
                <Upload className="w-4 h-4" />
                {publishing ? 'Publicando...' : 'Publicar na Vitrine'}
              </button>
            </form>
          </div>

          {/* Active quotas table */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-5 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
              <h2 className="font-bold text-gray-800">Meu Estoque Ativo</h2>
              <span className="text-sm text-gray-400">{quotas.length} cotas</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-gray-400 text-xs uppercase tracking-wider bg-white border-b border-gray-50">
                    <th className="px-5 py-3 font-medium">ID</th>
                    <th className="px-5 py-3 font-medium">Categoria</th>
                    <th className="px-5 py-3 font-medium">Valor Pago</th>
                    <th className="px-5 py-3 font-medium">Preço de Venda</th>
                    <th className="px-5 py-3 font-medium">Desconto</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="px-5 py-3 font-medium text-center">Ação</th>
                  </tr>
                </thead>
                <tbody>
                  {quotas.length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-5 py-12 text-center text-gray-400">
                        Nenhuma cota cadastrada ainda. Use o formulário ao lado para adicionar.
                      </td>
                    </tr>
                  )}
                  {quotas.map((quota) => (
                    <tr key={quota.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-4 font-mono text-xs text-gray-600">{quota.id}</td>
                      <td className="px-5 py-4">
                        <span className="text-xs font-bold px-2 py-1 rounded-full bg-gray-100 text-gray-700">
                          {categoryLabel[quota.category]}
                        </span>
                        {quota.is_micro_consortium && (
                          <span className="ml-1 text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full font-bold">
                            Micro
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-4 text-sm text-gray-600">{formatBRL(quota.paid_amount)}</td>
                      <td className="px-5 py-4 text-sm font-bold text-blue-700">{formatBRL(quota.asking_price)}</td>
                      <td className="px-5 py-4">
                        <span className="text-xs font-bold text-green-700 bg-green-50 px-2 py-1 rounded-full">
                          {quota.discount_percentage.toFixed(1)}%
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColor[quota.status]}`}>
                          {statusLabel[quota.status]}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <button
                          onClick={() => handleRemove(quota.id)}
                          className="p-1.5 rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors"
                          title="Remover cota"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
