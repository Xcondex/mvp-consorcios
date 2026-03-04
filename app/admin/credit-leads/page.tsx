'use client';

import React, { useState } from 'react';
import { mockCreditLeads } from '@/lib/mock-data';
import { formatBRL, formatDateTime, statusLabel, statusColor, categoryLabel } from '@/lib/format';
import { CreditLead } from '@/types';
import { CreditCard, CheckCircle2, XCircle, Clock, Eye } from 'lucide-react';

export default function CreditLeadsPage() {
  const [leads, setLeads] = useState<CreditLead[]>(mockCreditLeads);
  const [processing, setProcessing] = useState<string | null>(null);
  const [selectedLead, setSelectedLead] = useState<CreditLead | null>(null);

  const handleApprove = async (id: string) => {
    setProcessing(id);
    await new Promise((r) => setTimeout(r, 1200));
    setLeads((prev) =>
      prev.map((l) =>
        l.id === id
          ? {
              ...l,
              status: 'approved',
              approved_loan_amount: l.requested_loan_amount,
              interest_rate: 2.5,
              reviewed_at: new Date().toISOString(),
            }
          : l
      )
    );
    setProcessing(null);
  };

  const handleReject = async (id: string) => {
    setProcessing(id);
    await new Promise((r) => setTimeout(r, 800));
    setLeads((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, status: 'rejected', reviewed_at: new Date().toISOString() } : l
      )
    );
    setProcessing(null);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 flex items-center gap-2">
          <CreditCard className="text-orange-600" />
          Leads de Crédito Fiduciário
        </h1>
        <p className="text-gray-500 mt-1">
          Clientes que solicitaram crédito usando suas cotas como garantia (alienação fiduciária)
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
        {[
          { label: 'Em Análise', count: leads.filter((l) => l.status === 'under_review').length, color: 'text-yellow-700', bg: 'bg-yellow-50' },
          { label: 'Aprovados', count: leads.filter((l) => l.status === 'approved').length, color: 'text-green-700', bg: 'bg-green-50' },
          { label: 'Rejeitados', count: leads.filter((l) => l.status === 'rejected').length, color: 'text-red-700', bg: 'bg-red-50' },
          { label: 'Desembolsados', count: leads.filter((l) => l.status === 'disbursed').length, color: 'text-indigo-700', bg: 'bg-indigo-50' },
        ].map((s) => (
          <div key={s.label} className={`${s.bg} rounded-2xl p-5 border border-gray-100`}>
            <p className={`text-3xl font-black ${s.color}`}>{s.count}</p>
            <p className="text-sm text-gray-600 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-400 text-xs uppercase tracking-wider border-b border-gray-100">
                <th className="px-5 py-3 font-medium">Lead ID</th>
                <th className="px-5 py-3 font-medium">Cota / Categoria</th>
                <th className="px-5 py-3 font-medium">Valor Pago</th>
                <th className="px-5 py-3 font-medium">LTV (40%)</th>
                <th className="px-5 py-3 font-medium">Solicitado</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Solicitado em</th>
                <th className="px-5 py-3 font-medium text-center">Ações</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => {
                const ltvValue = lead.quota ? lead.quota.paid_amount * (lead.ltv_percentage / 100) : 0;
                const isProcessing = processing === lead.id;

                return (
                  <tr key={lead.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4 font-mono text-sm text-gray-700">{lead.id}</td>
                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-gray-900">{lead.quota_id}</p>
                      {lead.quota && (
                        <p className="text-xs text-gray-400">{categoryLabel[lead.quota.category]}</p>
                      )}
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-700">
                      {lead.quota ? formatBRL(lead.quota.paid_amount) : '—'}
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold text-blue-700">
                      {formatBRL(ltvValue)}
                    </td>
                    <td className="px-5 py-4 text-sm font-bold text-gray-900">
                      {formatBRL(lead.requested_loan_amount)}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColor[lead.status]}`}>
                        {statusLabel[lead.status]}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-gray-400">
                      {formatDateTime(lead.created_at)}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 justify-center">
                        <button
                          onClick={() => setSelectedLead(lead)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {lead.status === 'under_review' && (
                          <>
                            <button
                              onClick={() => handleApprove(lead.id)}
                              disabled={isProcessing}
                              className="bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 transition-colors"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {isProcessing ? '...' : 'Aprovar'}
                            </button>
                            <button
                              onClick={() => handleReject(lead.id)}
                              disabled={isProcessing}
                              className="bg-red-500 hover:bg-red-600 disabled:bg-gray-300 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1 transition-colors"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              {isProcessing ? '...' : 'Rejeitar'}
                            </button>
                          </>
                        )}
                        {lead.status === 'approved' && (
                          <span className="text-xs text-green-700 font-bold flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            Aguardando Desembolso
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail modal */}
      {selectedLead && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-6 border-b border-gray-100 flex justify-between">
              <h3 className="font-bold text-gray-900">Lead de Crédito — {selectedLead.id}</h3>
              <button onClick={() => setSelectedLead(null)} className="text-gray-400 hover:text-gray-600 text-xl font-bold">✕</button>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Cota</p>
                <p className="font-bold">{selectedLead.quota_id}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Status</p>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${statusColor[selectedLead.status]}`}>
                  {statusLabel[selectedLead.status]}
                </span>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Valor Pago na Cota</p>
                <p className="font-bold">{selectedLead.quota ? formatBRL(selectedLead.quota.paid_amount) : '—'}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">LTV ({selectedLead.ltv_percentage}%)</p>
                <p className="font-bold text-blue-700">
                  {selectedLead.quota ? formatBRL(selectedLead.quota.paid_amount * (selectedLead.ltv_percentage / 100)) : '—'}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Valor Solicitado</p>
                <p className="font-bold">{formatBRL(selectedLead.requested_loan_amount)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Valor Aprovado</p>
                <p className="font-bold text-green-700">
                  {selectedLead.approved_loan_amount ? formatBRL(selectedLead.approved_loan_amount) : '—'}
                </p>
              </div>
              {selectedLead.interest_rate && (
                <div>
                  <p className="text-xs text-gray-500 mb-1">Taxa de Juros Mensal</p>
                  <p className="font-bold">{selectedLead.interest_rate}% a.m.</p>
                </div>
              )}
              <div>
                <p className="text-xs text-gray-500 mb-1">Solicitado em</p>
                <p className="text-sm">{formatDateTime(selectedLead.created_at)}</p>
              </div>
              {selectedLead.reviewed_at && (
                <div>
                  <p className="text-xs text-gray-500 mb-1">Revisado em</p>
                  <p className="text-sm">{formatDateTime(selectedLead.reviewed_at)}</p>
                </div>
              )}
            </div>
            <div className="p-6 border-t border-gray-100">
              <button
                onClick={() => setSelectedLead(null)}
                className="w-full bg-gray-900 text-white font-bold py-2.5 rounded-xl hover:bg-black transition-colors"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
