'use client';

import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import Link from 'next/link';
import { ShieldCheck, ArrowLeft, Upload, Clock, Phone, FileText, AlertCircle } from 'lucide-react';

interface CaptureFormData {
  nomeCorretor: string;
  whatsapp: string;
  administradora: string;
  extratoPdf: FileList;
  contexto?: string;
}

export default function CapturaPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CaptureFormData>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const onSubmit = async (data: CaptureFormData) => {
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append('nomeCorretor', data.nomeCorretor);
    formData.append('whatsapp', data.whatsapp);
    formData.append('administradora', data.administradora);
    formData.append('contexto', data.contexto || '');
    if (data.extratoPdf?.[0]) {
      formData.append('extratoPdf', data.extratoPdf[0]);
    }

    try {
      const response = await fetch('/api/capture', {
        method: 'POST',
        body: formData,
      });
      if (response.ok) setSuccess(true);
    } catch {
      alert('Falha ao enviar. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const { ref: fileRegRef, ...fileRegRest } = register('extratoPdf', { required: true });

  if (success) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-center items-center p-6 font-sans">
        <div className="max-w-2xl text-center">
          <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-10 h-10 text-emerald-500" />
          </div>
          <h1 className="text-4xl font-bold text-emerald-500 mb-4">Dossiê Recebido com Sucesso.</h1>
          <p className="text-xl text-slate-300 mb-8 leading-relaxed">
            Nossa equipe de estruturação já recebeu o extrato. O relógio está correndo.
            Dentro das próximas <strong className="text-white">2 horas</strong>, você receberá
            a Proposta de Liquidação à Vista no WhatsApp.
          </p>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-left space-y-3 mb-8">
            <div className="flex items-center gap-3 text-sm">
              <Clock className="w-5 h-5 text-emerald-500 flex-shrink-0" />
              <span className="text-slate-300">Análise em até <strong className="text-white">2 horas úteis</strong></span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-5 h-5 text-emerald-500 flex-shrink-0" />
              <span className="text-slate-300">Proposta enviada via <strong className="text-white">WhatsApp</strong></span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <FileText className="w-5 h-5 text-emerald-500 flex-shrink-0" />
              <span className="text-slate-300">Liquidação e comissão em até <strong className="text-white">48 horas</strong></span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href="https://wa.me/5511999999999"
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-md text-lg transition-colors flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              FALAR COM A MESA DE OPERAÇÕES
            </a>
            <Link
              href="/"
              className="text-slate-400 hover:text-white text-sm font-medium transition-colors"
            >
              Voltar para o início
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      {/* Header */}
      <nav className="border-b border-slate-800 px-6 py-4">
        <div className="max-w-3xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Link>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-500" />
            <span className="font-black text-white text-sm">COTA <span className="text-blue-500">SEGURA</span></span>
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto p-6 md:p-12">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 text-slate-50">
          Nós compramos o &ldquo;lixo&rdquo; da sua carteira. Transforme Cotas Canceladas em Comissão Imediata.
        </h1>
        <p className="text-lg text-slate-400 mb-10 leading-relaxed">
          Seu cliente cancelou o consórcio? A COTA SEGURA compra direitos creditórios à vista.
          Seu cliente sai do sufoco, e você embolsa a sua comissão hoje.
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-slate-900 p-6 md:p-8 rounded-xl border border-slate-800 shadow-2xl shadow-black/50"
        >
          {/* Nome */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-2 uppercase tracking-wide">
              Seu Nome (Corretor/Parceiro)
            </label>
            <input
              {...register('nomeCorretor', { required: true })}
              className="w-full p-3 rounded-md bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition"
              placeholder="Ex: João Silva"
            />
            {errors.nomeCorretor && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Campo obrigatório</p>
            )}
          </div>

          {/* WhatsApp */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-2 uppercase tracking-wide">
              WhatsApp com DDD
            </label>
            <input
              type="tel"
              {...register('whatsapp', { required: true })}
              className="w-full p-3 rounded-md bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition"
              placeholder="(00) 90000-0000"
            />
            {errors.whatsapp && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Campo obrigatório</p>
            )}
          </div>

          {/* Administradora */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-2 uppercase tracking-wide">
              Administradora da Cota
            </label>
            <select
              {...register('administradora', { required: true })}
              className="w-full p-3 rounded-md bg-slate-800 border border-slate-700 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition"
            >
              <option value="">Selecione...</option>
              <option value="bradesco">Bradesco Consórcios</option>
              <option value="porto_seguro">Porto Seguro</option>
              <option value="itau">Itaú</option>
              <option value="embracon">Embracon</option>
              <option value="caixa">Caixa Consórcios</option>
              <option value="racon">Racon</option>
              <option value="ademicon">Ademicon</option>
              <option value="outra">Outra</option>
            </select>
            {errors.administradora && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Selecione uma administradora</p>
            )}
          </div>

          {/* PDF Upload */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-300 mb-2 uppercase tracking-wide">
              Upload do Extrato (PDF) — Obrigatório
            </label>
            <div
              onClick={() => fileRef.current?.click()}
              className="w-full p-4 rounded-md bg-slate-800 border-2 border-dashed border-slate-700 hover:border-blue-500 transition cursor-pointer flex items-center gap-4"
            >
              <Upload className="w-6 h-6 text-slate-400 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                {fileName ? (
                  <p className="text-sm text-emerald-400 font-medium truncate">{fileName}</p>
                ) : (
                  <p className="text-sm text-slate-400">Clique para selecionar o extrato em PDF</p>
                )}
              </div>
            </div>
            <input
              type="file"
              accept=".pdf"
              className="hidden"
              {...fileRegRest}
              ref={(e) => {
                fileRegRef(e);
                fileRef.current = e;
              }}
              onChange={(e) => {
                fileRegRest.onChange(e);
                setFileName(e.target.files?.[0]?.name || null);
              }}
            />
            {errors.extratoPdf && (
              <p className="text-red-400 text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Anexe o extrato em PDF</p>
            )}
          </div>

          {/* Contexto */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-slate-300 mb-2 uppercase tracking-wide">
              Situação do Cliente (Opcional)
            </label>
            <textarea
              {...register('contexto')}
              rows={3}
              className="w-full p-3 rounded-md bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition resize-none"
              placeholder="Ex: Cliente desempregado, precisa de dinheiro para ontem."
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-4 px-6 rounded-md text-lg transition-colors uppercase tracking-wide"
          >
            {isSubmitting ? 'ENVIANDO DOSSIÊ...' : 'ENVIAR PARA A MESA DE OPERAÇÕES'}
          </button>

          <p className="text-xs text-slate-500 text-center mt-4">
            Seus dados e o extrato são protegidos por criptografia end-to-end.
          </p>
        </form>
      </div>
    </div>
  );
}
