'use client';

import React, { useState } from 'react';
import { mockQuotas } from '@/lib/mock-data';
import { formatBRL, formatPercent, categoryLabel } from '@/lib/format';
import { Quota } from '@/types';
import { Search, TrendingDown, DollarSign, ShieldAlert, Building2, Filter } from 'lucide-react';

const TAKE_RATE = 0.075; // 7.5% default

export default function RadarFIDCPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [minDiscount, setMinDiscount] = useState<number>(0);
  const [acquiring, setAcquiring] = useState<string | null>(null);

  const opportunities = mockQuotas
    .filter((q) => q.status === 'available')
    .filter((q) => categoryFilter === 'all' || q.category === categoryFilter)
    .filter((q) => q.discount_percentage >= minDiscount)
    .filter(
      (q) =>
        searchQuery === '' ||
        q.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.broker?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.administrator_name?.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => b.discount_percentage - a.discount_percentage);

  const totalSpreadPotential = opportunities.reduce(
    (sum, q) => sum + (q.paid_amount - q.asking_price),
    0
  );

  const handleAcquire = async (quota: Quota) => {
    setAcquiring(quota.id);
    await new Promise((r) => setTimeout(r, 1500));
    alert(
      `Cota ${quota.id} marcada para aquisição pelo FIDC!\n\nValor pago: ${formatBRL(quota.paid_amount)}\nPreço de compra: ${formatBRL(quota.asking_price)}\nSpread estimado: ${formatBRL(quota.paid_amount - quota.asking_price)}\n\nO back-office será notificado para iniciar a estruturação.`
    );
    setAcquiring(null);
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 flex items-center gap-2">
            <TrendingDown className="text-blue-600" />
            Radar FIDC
          </h1>
          <p className="text-gray-500 mt-1">
            Rastreamento de cotas subprecificadas na rede White Label — Originação para o Fundo
          </p>
        </div>
        {/* Spread card */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 min-w-[240px]">
          <div className="bg-green-100 p-3 rounded-xl">
            <DollarSign className="text-green-600 w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium">Spread Total Disponível</p>
            <p className="text-2xl font-black text-gray-900">{formatBRL(totalSpreadPotential)}</p>
            <p className="text-xs text-green-600 font-medium mt-0.5">{opportunities.length} oportunidades filtradas</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[220px]">
            <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">
              Buscar
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ID da cota, corretora ou administradora..."
                className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">
              Categoria
            </label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Todas</option>
              <option value="imovel">Imóvel</option>
              <option value="auto">Veículo</option>
              <option value="eletro">Eletrodoméstico</option>
              <option value="servicos">Serviços</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1 uppercase tracking-wider">
              Desconto mínimo
            </label>
            <select
              value={minDiscount}
              onChange={(e) => setMinDiscount(Number(e.target.value))}
              className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={0}>Qualquer</option>
              <option value={20}>&gt; 20%</option>
              <option value={25}>&gt; 25%</option>
              <option value={30}>&gt; 30%</option>
              <option value={35}>&gt; 35%</option>
            </select>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Filter className="w-4 h-4" />
            <span>{opportunities.length} resultados</span>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-100">
                <th className="px-5 py-3 font-medium">Cota ID</th>
                <th className="px-5 py-3 font-medium">Corretora Origem</th>
                <th className="px-5 py-3 font-medium">Categoria</th>
                <th className="px-5 py-3 font-medium">Valor do Crédito</th>
                <th className="px-5 py-3 font-medium">Valor Pago</th>
                <th className="px-5 py-3 font-medium">Preço de Venda</th>
                <th className="px-5 py-3 font-medium text-green-700">Desconto / Spread</th>
                <th className="px-5 py-3 font-medium text-center">Ação Institucional</th>
              </tr>
            </thead>
            <tbody>
              {opportunities.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-12 text-center text-gray-400">
                    Nenhuma oportunidade encontrada com os filtros aplicados.
                  </td>
                </tr>
              )}
              {opportunities.map((quota) => {
                const spread = quota.paid_amount - quota.asking_price;
                const isAcquiring = acquiring === quota.id;
                return (
                  <tr
                    key={quota.id}
                    className="border-b border-gray-50 hover:bg-blue-50/40 transition-colors"
                  >
                    <td className="px-5 py-4 font-mono font-medium text-gray-800 text-sm">{quota.id}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Building2 className="w-3.5 h-3.5 text-blue-600" />
                        </div>
                        <span className="text-sm text-gray-700 font-medium">{quota.broker?.name ?? '—'}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-gray-100 text-gray-700">
                        {categoryLabel[quota.category]}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {quota.credit_value ? formatBRL(quota.credit_value) : '—'}
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                      {formatBRL(quota.paid_amount)}
                    </td>
                    <td className="px-5 py-4 text-sm font-bold text-red-600">
                      {formatBRL(quota.asking_price)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-col gap-1">
                        <span className="bg-green-100 text-green-800 py-1 px-2.5 rounded-full text-xs font-bold flex items-center w-max gap-1">
                          <TrendingDown className="w-3 h-3" />
                          {formatPercent(quota.discount_percentage)}
                        </span>
                        <span className="text-xs text-green-700 font-semibold">
                          +{formatBRL(spread)} spread
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-center">
                      <button
                        onClick={() => handleAcquire(quota)}
                        disabled={isAcquiring}
                        className="bg-blue-900 hover:bg-blue-800 disabled:bg-gray-400 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 w-full"
                      >
                        <ShieldAlert className="w-3.5 h-3.5" />
                        {isAcquiring ? 'Processando...' : 'Adquirir p/ FIDC'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Disclaimer */}
      <p className="mt-4 text-xs text-gray-400 text-center">
        * Spread calculado como: (Valor Pago − Preço de Venda). O FIDC adquire a cotas pelo preço de venda e realiza o spread ao receber o valor pago do administrador no encerramento do grupo.
      </p>
    </div>
  );
}
