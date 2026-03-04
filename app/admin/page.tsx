'use client';

import { mockBrokers, mockTransactions, mockQuotas, mockCreditLeads } from '@/lib/mock-data';
import { formatBRL, formatDateTime, statusLabel, statusColor, categoryLabel } from '@/lib/format';
import {
  TrendingUp,
  DollarSign,
  Building2,
  ShieldCheck,
  BarChart3,
  ArrowUpRight,
  Clock,
} from 'lucide-react';
import Link from 'next/link';

const totalEscrowLocked = mockTransactions
  .filter((t) => ['funds_locked', 'docs_validated'].includes(t.status))
  .reduce((sum, t) => sum + t.transaction_amount, 0);

const totalTakeRate = mockTransactions
  .filter((t) => t.status === 'completed')
  .reduce((sum, t) => sum + t.take_rate_amount, 0);

const kpis = [
  {
    label: 'Receita de Take Rate',
    value: formatBRL(totalTakeRate + 42800),
    sub: '+18% este mês',
    icon: DollarSign,
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  {
    label: 'Em Escrow (Bloqueado)',
    value: formatBRL(totalEscrowLocked + 195000),
    sub: `${mockTransactions.filter((t) => t.status !== 'completed').length} transações ativas`,
    icon: ShieldCheck,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    label: 'Corretoras Ativas',
    value: mockBrokers.filter((b) => b.is_active).length.toString(),
    sub: `${mockBrokers.length} total cadastradas`,
    icon: Building2,
    color: 'text-purple-600',
    bg: 'bg-purple-50',
  },
  {
    label: 'Cotas no Estoque',
    value: mockQuotas.filter((q) => q.status === 'available').length.toString(),
    sub: `${mockQuotas.length} total cadastradas`,
    icon: BarChart3,
    color: 'text-orange-600',
    bg: 'bg-orange-50',
  },
];

export default function AdminDashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-900">Dashboard Global</h1>
        <p className="text-gray-500 mt-1">Visão 360° de toda a rede MaaS</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 ${kpi.bg} rounded-xl flex items-center justify-center`}>
                <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
              </div>
              <ArrowUpRight className="w-4 h-4 text-gray-300" />
            </div>
            <p className="text-2xl font-black text-gray-900 mb-1">{kpi.value}</p>
            <p className="text-sm font-medium text-gray-700 mb-0.5">{kpi.label}</p>
            <p className="text-xs text-gray-400">{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Link
          href="/admin/radar"
          className="bg-gradient-to-br from-blue-900 to-indigo-900 text-white rounded-2xl p-6 hover:from-blue-800 hover:to-indigo-800 transition-all group"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 bg-blue-700 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <ArrowUpRight className="w-5 h-5 text-blue-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
          <h3 className="text-xl font-black mb-1">Radar FIDC</h3>
          <p className="text-blue-200 text-sm">
            {mockQuotas.filter((q) => q.discount_percentage > 25).length} cotas com desconto &gt;25% disponíveis
          </p>
        </Link>

        <Link
          href="/admin/escrow"
          className="bg-gradient-to-br from-green-800 to-emerald-900 text-white rounded-2xl p-6 hover:from-green-700 hover:to-emerald-800 transition-all group"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <ArrowUpRight className="w-5 h-5 text-green-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
          <h3 className="text-xl font-black mb-1">Painel de Escrow</h3>
          <p className="text-green-200 text-sm">
            {mockTransactions.filter((t) => t.status === 'docs_validated').length} transação(ões) aguardando liberação
          </p>
        </Link>

        <Link
          href="/admin/credit-leads"
          className="bg-gradient-to-br from-orange-800 to-red-900 text-white rounded-2xl p-6 hover:from-orange-700 hover:to-red-800 transition-all group"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 bg-orange-600 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <ArrowUpRight className="w-5 h-5 text-orange-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
          <h3 className="text-xl font-black mb-1">Leads de Crédito</h3>
          <p className="text-orange-200 text-sm">
            {mockCreditLeads.filter((c) => c.status === 'under_review').length} lead(s) em análise no back-office
          </p>
        </Link>
      </div>

      {/* Recent transactions */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex justify-between items-center">
          <h2 className="font-bold text-gray-900">Transações Recentes</h2>
          <Link href="/admin/escrow" className="text-sm text-blue-600 hover:text-blue-800 font-medium">
            Ver todas →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-400 text-xs uppercase bg-gray-50 border-b border-gray-100">
                <th className="px-5 py-3 font-medium">ID</th>
                <th className="px-5 py-3 font-medium">Cota</th>
                <th className="px-5 py-3 font-medium">Categoria</th>
                <th className="px-5 py-3 font-medium">Valor Total</th>
                <th className="px-5 py-3 font-medium">Taxa Plataforma</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Data</th>
              </tr>
            </thead>
            <tbody>
              {mockTransactions.map((tx) => (
                <tr key={tx.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-4 font-mono text-sm text-gray-600">{tx.id}</td>
                  <td className="px-5 py-4 text-sm font-medium text-gray-900">{tx.quota_id}</td>
                  <td className="px-5 py-4 text-sm text-gray-600">
                    {tx.quota ? categoryLabel[tx.quota.category] : '—'}
                  </td>
                  <td className="px-5 py-4 text-sm font-bold text-gray-900">
                    {formatBRL(tx.transaction_amount)}
                  </td>
                  <td className="px-5 py-4 text-sm font-semibold text-green-700">
                    {formatBRL(tx.take_rate_amount)}
                  </td>
                  <td className="px-5 py-4">
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${statusColor[tx.status]}`}>
                      {statusLabel[tx.status]}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-xs text-gray-400">{formatDateTime(tx.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
