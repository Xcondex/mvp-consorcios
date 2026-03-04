'use client';

import React, { useState } from 'react';
import { mockBrokers } from '@/lib/mock-data';
import { formatBRL, formatDate } from '@/lib/format';
import { Broker } from '@/types';
import { Building2, Plus, ExternalLink, CheckCircle2, XCircle, Edit3 } from 'lucide-react';

const planBadge: Record<string, string> = {
  basic: 'bg-gray-100 text-gray-700',
  pro: 'bg-blue-100 text-blue-800',
  enterprise: 'bg-purple-100 text-purple-800',
};

export default function BrokersPage() {
  const [brokers, setBrokers] = useState<Broker[]>(mockBrokers);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', slug: '', saas_plan: 'basic', split_fee_percentage: 5 });

  const handleToggle = (id: string) => {
    setBrokers((prev) =>
      prev.map((b) => (b.id === id ? { ...b, is_active: !b.is_active } : b))
    );
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const newBroker: Broker = {
      id: `b${Date.now()}`,
      name: form.name,
      slug: form.slug,
      theme_color: '#1e3a8a',
      saas_plan: form.saas_plan as Broker['saas_plan'],
      split_fee_percentage: Number(form.split_fee_percentage),
      is_active: true,
      created_at: new Date().toISOString(),
    };
    setBrokers((prev) => [...prev, newBroker]);
    setForm({ name: '', slug: '', saas_plan: 'basic', split_fee_percentage: 5 });
    setShowForm(false);
  };

  return (
    <div className="p-8">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-gray-900 flex items-center gap-2">
            <Building2 className="text-blue-600" />
            Corretoras Parceiras
          </h1>
          <p className="text-gray-500 mt-1">Gerencie os tenants White Label da plataforma</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-blue-900 hover:bg-blue-800 text-white font-bold px-5 py-2.5 rounded-xl transition-colors"
        >
          <Plus className="w-4 h-4" />
          Nova Corretora
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-2xl font-black text-gray-900">{brokers.filter((b) => b.is_active).length}</p>
          <p className="text-sm text-gray-500 mt-1">Corretoras Ativas</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-2xl font-black text-gray-900">
            {brokers.filter((b) => b.saas_plan === 'pro').length}
          </p>
          <p className="text-sm text-gray-500 mt-1">Plano Pro</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-2xl font-black text-gray-900">
            {(brokers.reduce((s, b) => s + b.split_fee_percentage, 0) / brokers.length).toFixed(1)}%
          </p>
          <p className="text-sm text-gray-500 mt-1">Split Fee Médio</p>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-400 text-xs uppercase tracking-wider border-b border-gray-100">
                <th className="px-5 py-3 font-medium">Corretora</th>
                <th className="px-5 py-3 font-medium">Slug / URL</th>
                <th className="px-5 py-3 font-medium">Plano SaaS</th>
                <th className="px-5 py-3 font-medium">Split Fee</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Cadastro</th>
                <th className="px-5 py-3 font-medium text-center">Ações</th>
              </tr>
            </thead>
            <tbody>
              {brokers.map((broker) => (
                <tr key={broker.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-black"
                        style={{ backgroundColor: broker.theme_color }}
                      >
                        {broker.name.charAt(0)}
                      </div>
                      <span className="font-semibold text-gray-900 text-sm">{broker.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-lg">
                        /{broker.slug}
                      </span>
                      <a
                        href={`/${broker.slug}`}
                        target="_blank"
                        className="text-blue-500 hover:text-blue-700"
                        title="Abrir vitrine"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${planBadge[broker.saas_plan]}`}>
                      {broker.saas_plan.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                    {broker.split_fee_percentage}%
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`flex items-center gap-1.5 text-xs font-bold w-max ${
                        broker.is_active ? 'text-green-700' : 'text-red-500'
                      }`}
                    >
                      {broker.is_active ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5" />
                      )}
                      {broker.is_active ? 'Ativa' : 'Inativa'}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-xs text-gray-400">{formatDate(broker.created_at)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 justify-center">
                      <button className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleToggle(broker.id)}
                        className={`text-xs font-bold px-3 py-1.5 rounded-xl transition-colors ${
                          broker.is_active
                            ? 'bg-red-50 text-red-600 hover:bg-red-100'
                            : 'bg-green-50 text-green-700 hover:bg-green-100'
                        }`}
                      >
                        {broker.is_active ? 'Desativar' : 'Ativar'}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add broker modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-gray-900">Cadastrar Nova Corretora</h3>
              <button onClick={() => setShowForm(false)} className="text-gray-400 hover:text-gray-600 text-xl font-bold">✕</button>
            </div>
            <form onSubmit={handleAdd} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nome da Corretora</label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Ex: Consórcio Premium SP"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Slug (URL)</label>
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-blue-500">
                  <span className="px-3 py-2.5 text-sm text-gray-400 bg-gray-50 border-r border-gray-200">
                    /
                  </span>
                  <input
                    required
                    type="text"
                    value={form.slug}
                    onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') }))}
                    placeholder="consorcio-premium-sp"
                    className="flex-1 px-3 py-2.5 text-sm outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Plano SaaS</label>
                <select
                  value={form.saas_plan}
                  onChange={(e) => setForm((f) => ({ ...f, saas_plan: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="basic">Basic</option>
                  <option value="pro">Pro</option>
                  <option value="enterprise">Enterprise</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Split Fee (%) por negócio
                </label>
                <input
                  required
                  type="number"
                  min="1"
                  max="20"
                  step="0.5"
                  value={form.split_fee_percentage}
                  onChange={(e) => setForm((f) => ({ ...f, split_fee_percentage: Number(e.target.value) }))}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 border border-gray-200 text-gray-700 font-bold py-2.5 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-blue-900 text-white font-bold py-2.5 rounded-xl hover:bg-blue-800 transition-colors"
                >
                  Cadastrar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
