'use client';

import React, { useState } from 'react';
import { mockTransactions } from '@/lib/mock-data';
import { formatBRL, formatDateTime, statusLabel, statusColor, categoryLabel } from '@/lib/format';
import { Transaction, TransactionStatus } from '@/types';
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  Lock,
  DollarSign,
  AlertTriangle,
  Eye,
} from 'lucide-react';

const statusFlow: TransactionStatus[] = [
  'payment_pending',
  'funds_locked',
  'docs_validated',
  'completed',
];

export default function EscrowPanel() {
  const [transactions, setTransactions] = useState(mockTransactions);
  const [releasing, setReleasing] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [selectedTx, setSelectedTx] = useState<Transaction | null>(null);

  const filtered = transactions.filter(
    (t) => filter === 'all' || t.status === filter
  );

  const pendingRelease = transactions.filter((t) => t.status === 'docs_validated');
  const lockedTotal = transactions
    .filter((t) => ['funds_locked', 'docs_validated'].includes(t.status))
    .reduce((sum, t) => sum + t.transaction_amount, 0);

  const handleAdvanceStatus = async (txId: string, currentStatus: TransactionStatus) => {
    const currentIdx = statusFlow.indexOf(currentStatus);
    if (currentIdx === -1 || currentIdx >= statusFlow.length - 1) return;
    const nextStatus = statusFlow[currentIdx + 1];

    setReleasing(txId);
    await new Promise((r) => setTimeout(r, 1500));
    setTransactions((prev) =>
      prev.map((t) => (t.id === txId ? { ...t, status: nextStatus } : t))
    );
    setReleasing(null);
  };

  const handleRelease = async (tx: Transaction) => {
    const confirmed = window.confirm(
      `Confirmar liberação de pagamento para a Transação ${tx.id}?\n\nValor para o vendedor: ${formatBRL(tx.seller_amount)}\nTaxa da plataforma retida: ${formatBRL(tx.take_rate_amount)}\n\nEsta ação acionará o gateway de pagamento para transferir os fundos.`
    );
    if (!confirmed) return;

    setReleasing(tx.id);
    await new Promise((r) => setTimeout(r, 2000));
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === tx.id ? { ...t, status: 'completed', completed_at: new Date().toISOString() } : t
      )
    );
    setReleasing(null);
    alert(`✅ Pagamento liberado com sucesso!\n\n${formatBRL(tx.seller_amount)} transferido para a conta do vendedor.\n${formatBRL(tx.take_rate_amount)} retido como take rate da plataforma.`);
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 flex items-center gap-2">
          <ShieldCheck className="text-green-600" />
          Painel de Escrow
        </h1>
        <p className="text-gray-500 mt-1">
          Controle o fluxo de fundos bloqueados — libere pagamentos após validação documental
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center">
              <Lock className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-sm font-medium text-gray-600">Total Bloqueado em Escrow</p>
          </div>
          <p className="text-2xl font-black text-gray-900">{formatBRL(lockedTotal)}</p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-orange-200 shadow-sm bg-orange-50">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 bg-orange-100 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-orange-600" />
            </div>
            <p className="text-sm font-medium text-orange-700">Aguardando Sua Aprovação</p>
          </div>
          <p className="text-2xl font-black text-orange-800">{pendingRelease.length} transação(ões)</p>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-sm font-medium text-gray-600">Take Rate Acumulado</p>
          </div>
          <p className="text-2xl font-black text-gray-900">
            {formatBRL(
              transactions
                .filter((t) => t.status === 'completed')
                .reduce((s, t) => s + t.take_rate_amount, 0)
            )}
          </p>
        </div>
      </div>

      {/* Alert for pending releases */}
      {pendingRelease.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5 mb-6 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-orange-800">
              {pendingRelease.length} transação(ões) com documentação validada aguardando liberação de fundos
            </p>
            <p className="text-sm text-orange-600 mt-0.5">
              Revise a documentação e clique em "Liberar Pagamento" para cada transação aprovada.
            </p>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {[
          { key: 'all', label: 'Todas' },
          { key: 'payment_pending', label: 'Aguardando Pagamento' },
          { key: 'funds_locked', label: 'Fundos Bloqueados' },
          { key: 'docs_validated', label: 'Docs Validados' },
          { key: 'completed', label: 'Concluídas' },
        ].map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === key
                ? 'bg-blue-900 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300'
            }`}
          >
            {label}
            {key !== 'all' && (
              <span className="ml-1.5 text-xs opacity-70">
                ({transactions.filter((t) => t.status === key).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Transactions table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-400 text-xs uppercase tracking-wider border-b border-gray-100">
                <th className="px-5 py-3 font-medium">Transação</th>
                <th className="px-5 py-3 font-medium">Cota</th>
                <th className="px-5 py-3 font-medium">Valor Total</th>
                <th className="px-5 py-3 font-medium text-green-700">Take Rate</th>
                <th className="px-5 py-3 font-medium">Para Vendedor</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Data</th>
                <th className="px-5 py-3 font-medium text-center">Ação</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-12 text-center text-gray-400">
                    Nenhuma transação encontrada.
                  </td>
                </tr>
              )}
              {filtered.map((tx) => {
                const canRelease = tx.status === 'docs_validated';
                const canAdvance = tx.status !== 'completed' && tx.status !== 'cancelled';
                const isReleasing = releasing === tx.id;

                return (
                  <tr key={tx.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4 font-mono text-sm font-medium text-gray-800">{tx.id}</td>
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {tx.quota_id}
                      {tx.quota && (
                        <span className="ml-1 text-xs text-gray-400">
                          ({categoryLabel[tx.quota.category]})
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-sm font-bold text-gray-900">
                      {formatBRL(tx.transaction_amount)}
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold text-green-700">
                      {formatBRL(tx.take_rate_amount)}
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">{formatBRL(tx.seller_amount)}</td>
                    <td className="px-5 py-4">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColor[tx.status]}`}>
                        {statusLabel[tx.status]}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-gray-400">{formatDateTime(tx.created_at)}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 justify-center">
                        <button
                          onClick={() => setSelectedTx(tx)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                          title="Ver detalhes"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {canRelease && (
                          <button
                            onClick={() => handleRelease(tx)}
                            disabled={isReleasing}
                            className="bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {isReleasing ? 'Liberando...' : 'Liberar Pagamento'}
                          </button>
                        )}
                        {canAdvance && !canRelease && (
                          <button
                            onClick={() => handleAdvanceStatus(tx.id, tx.status)}
                            disabled={isReleasing}
                            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-all flex items-center gap-1.5 whitespace-nowrap"
                          >
                            <Clock className="w-3.5 h-3.5" />
                            {isReleasing ? 'Avançando...' : 'Avançar Status'}
                          </button>
                        )}
                        {tx.status === 'completed' && (
                          <span className="text-xs text-green-600 font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Concluído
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

      {/* Transaction detail modal */}
      {selectedTx && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-gray-900">Detalhes da Transação {selectedTx.id}</h3>
              <button
                onClick={() => setSelectedTx(null)}
                className="text-gray-400 hover:text-gray-600 text-xl font-bold"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Cota</p>
                  <p className="font-bold text-gray-900">{selectedTx.quota_id}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Status Atual</p>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColor[selectedTx.status]}`}>
                    {statusLabel[selectedTx.status]}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Valor Total</p>
                  <p className="font-bold text-gray-900">{formatBRL(selectedTx.transaction_amount)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Take Rate Plataforma</p>
                  <p className="font-bold text-green-700">{formatBRL(selectedTx.take_rate_amount)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Para Vendedor</p>
                  <p className="font-bold text-gray-900">{formatBRL(selectedTx.seller_amount)}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Método de Pagamento</p>
                  <p className="font-bold text-gray-900">{selectedTx.payment_method}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-gray-500 mb-1">ID no Gateway</p>
                  <p className="font-mono text-sm text-gray-700">{selectedTx.gateway_payment_id ?? '—'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Criado em</p>
                  <p className="text-sm text-gray-700">{formatDateTime(selectedTx.created_at)}</p>
                </div>
                {selectedTx.completed_at && (
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Concluído em</p>
                    <p className="text-sm text-gray-700">{formatDateTime(selectedTx.completed_at)}</p>
                  </div>
                )}
              </div>
            </div>
            <div className="p-6 border-t border-gray-100">
              <button
                onClick={() => setSelectedTx(null)}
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
