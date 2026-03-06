'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Store,
  Lock,
  Radar,
  ArrowRight,
  ArrowLeft,
  Check,
  Copy,
  CheckCircle2,
  CloudUpload,
  Rocket,
} from 'lucide-react';

type Step = 1 | 2 | 3 | 4;

function maskCNPJ(value: string): string {
  const digits = value.replace(/\D/g, '');
  return digits
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2')
    .replace(/(\d{4})(\d)/, '$1-$2')
    .slice(0, 18);
}

function maskCPF(value: string): string {
  const digits = value.replace(/\D/g, '');
  return digits
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
    .slice(0, 14);
}

function maskPhone(value: string): string {
  const digits = value.replace(/\D/g, '');
  return digits
    .replace(/^(\d{2})(\d)/g, '($1) $2')
    .replace(/(\d)(\d{4})$/, '$1-$2')
    .slice(0, 15);
}

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
}

export default function ParceiroPage() {
  const [step, setStep] = useState<Step>(1);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    cnpj: '',
    company: '',
    volume: 'Até R$ 500.000',
    name: '',
    cpf: '',
    email: '',
    whatsapp: '',
    slug: '',
  });

  const progress = step <= 3 ? (step / 3) * 100 : 100;
  const stepTitles = ['Dados da Empresa', 'Contato Principal', 'Setup White Label'];

  const updateField = (field: string, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (field === 'company') {
      setForm((f) => ({ ...f, company: value, slug: slugify(value) }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(4);
  };

  const generatedLink = `cotasegura.com.br/${form.slug || 'sua-corretora'}`;

  const copyLink = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const redirectToWhatsApp = () => {
    const msg = encodeURIComponent(
      `*Solicitação de Ativação B2B - Cota Segura*\n\nOlá, sou *${form.name}* (CPF: ${form.cpf}).\nAcabei de finalizar o pré-cadastro da minha corretora.\n\n*Empresa:* ${form.company}\n*CNPJ:* ${form.cnpj}\n*URL Escolhida:* ${generatedLink}\n\nGostaria de liberar meu acesso ao painel Master!`
    );
    window.open(`https://wa.me/5511999999999?text=${msg}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 py-4 px-6 sm:px-12 flex justify-between items-center sticky top-0 z-50">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-950 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
          </div>
          <span className="text-xl font-black tracking-tight text-gray-900">COTA <span className="text-blue-600">SEGURA</span></span>
          <span className="ml-2 px-2 py-0.5 bg-gray-100 text-gray-500 text-xs font-semibold rounded-full border border-gray-200">
            Para Parceiros
          </span>
        </Link>
        <Link href="/broker/dashboard" className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
          Já sou parceiro (Login)
        </Link>
      </header>

      <main className="flex-grow flex flex-col lg:flex-row">
        {/* Left: Value proposition */}
        <div className="lg:w-5/12 bg-gradient-to-br from-blue-950 to-indigo-950 text-white p-10 lg:p-16 flex flex-col justify-between">
          <div>
            <h1 className="text-4xl lg:text-5xl font-black leading-tight mb-6">
              Multiplique suas vendas de consórcio sem risco.
            </h1>
            <p className="text-lg text-gray-300 mb-10 leading-relaxed">
              A infraestrutura fiduciária definitiva para a sua corretora. Transforme planilhas em uma vitrine White Label com Conta Caução (Escrow) integrada e acesso ao nosso FIDC.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <Store className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-1">Sua Marca, Nossa Tecnologia</h3>
                  <p className="text-sm text-gray-400">Tenha uma plataforma própria com seu logotipo em menos de 5 minutos.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <Lock className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-1">Trava de Segurança (Escrow)</h3>
                  <p className="text-sm text-gray-400">Dinheiro do cliente seguro na conta e comissão garantida direto no seu PIX.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <Radar className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl mb-1">Radar de Liquidez FIDC</h3>
                  <p className="text-sm text-gray-400">Venda cotas canceladas instantaneamente para nossos fundos institucionais.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Powered by */}
          <div className="mt-12 bg-white/10 backdrop-blur-sm border border-white/20 p-5 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span className="font-semibold text-sm tracking-widest text-gray-300 uppercase">Powered by</span>
            </div>
            <div className="text-2xl font-black text-white tracking-tight">
              TOLLFID <span className="text-emerald-400 text-sm align-top">INFRA</span>
            </div>
            <p className="text-xs text-gray-400 mt-1">Arquitetura financeira regulamentada.</p>
          </div>
        </div>

        {/* Right: Wizard form */}
        <div className="lg:w-7/12 p-6 lg:p-16 flex items-center justify-center">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-gray-100 p-8 sm:p-10">
            {/* Progress bar */}
            {step <= 3 && (
              <div className="mb-8">
                <div className="flex justify-between mb-2">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Passo {step} de 3
                  </span>
                  <span className="text-xs font-semibold text-emerald-600">{stepTitles[step - 1]}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* STEP 1: Company */}
              {step === 1 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Informações da Corretora</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">CNPJ</label>
                      <input
                        type="text"
                        value={form.cnpj}
                        onChange={(e) => updateField('cnpj', maskCNPJ(e.target.value))}
                        placeholder="00.000.000/0000-00"
                        maxLength={18}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">Razão Social ou Nome Fantasia</label>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => updateField('company', e.target.value)}
                        placeholder="Ex: Elite Consórcios"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">Volume Mensal Estimado (R$)</label>
                      <select
                        value={form.volume}
                        onChange={(e) => updateField('volume', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition outline-none bg-white"
                      >
                        <option>Até R$ 500.000</option>
                        <option>De R$ 500k a R$ 2 Milhões</option>
                        <option>Mais de R$ 2 Milhões</option>
                      </select>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="mt-8 w-full bg-blue-950 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-900 transition flex justify-center items-center gap-2"
                  >
                    Continuar <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* STEP 2: Contact */}
              {step === 2 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Quem é o Responsável?</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">Nome Completo</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        placeholder="Seu nome"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">CPF</label>
                      <input
                        type="text"
                        value={form.cpf}
                        onChange={(e) => updateField('cpf', maskCPF(e.target.value))}
                        placeholder="000.000.000-00"
                        maxLength={14}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">E-mail Corporativo</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="voce@suacorretora.com.br"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">WhatsApp (com DDD)</label>
                      <input
                        type="tel"
                        value={form.whatsapp}
                        onChange={(e) => updateField('whatsapp', maskPhone(e.target.value))}
                        placeholder="(00) 00000-0000"
                        maxLength={15}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition outline-none"
                        required
                      />
                    </div>
                  </div>
                  <div className="mt-8 flex gap-3">
                    <button type="button" onClick={() => setStep(1)} className="w-1/3 bg-gray-100 text-gray-600 font-semibold py-3 px-4 rounded-lg hover:bg-gray-200 transition flex justify-center items-center gap-2">
                      <ArrowLeft className="w-4 h-4" /> Voltar
                    </button>
                    <button type="button" onClick={() => setStep(3)} className="w-2/3 bg-blue-950 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-900 transition flex justify-center items-center gap-2">
                      Continuar <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: White Label Setup */}
              {step === 3 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Setup da Vitrine (White Label)</h2>
                  <p className="text-sm text-gray-500 mb-6">Personalize como o seu cliente verá sua plataforma Cota Segura.</p>

                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">Sua URL Exclusiva</label>
                      <div className="flex rounded-lg shadow-sm">
                        <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                          cotasegura.com.br/
                        </span>
                        <input
                          type="text"
                          value={form.slug}
                          onChange={(e) => updateField('slug', slugify(e.target.value))}
                          placeholder="sua-corretora"
                          className="flex-1 block w-full px-3 py-3 rounded-none rounded-r-lg border border-gray-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none lowercase"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-600 mb-1">Logomarca (Opcional)</label>
                      <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-emerald-500 transition cursor-pointer bg-gray-50">
                        <div className="text-center">
                          <CloudUpload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-600 font-medium">Faça upload de um arquivo</p>
                          <p className="text-xs text-gray-500 mt-1">PNG ou JPG até 2MB</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex gap-3">
                    <button type="button" onClick={() => setStep(2)} className="w-1/3 bg-gray-100 text-gray-600 font-semibold py-3 px-4 rounded-lg hover:bg-gray-200 transition flex justify-center items-center gap-2">
                      <ArrowLeft className="w-4 h-4" /> Voltar
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 bg-emerald-500 text-blue-950 font-bold py-3 px-4 rounded-lg hover:bg-emerald-600 transition shadow-[0_0_15px_rgba(16,185,129,0.4)] flex justify-center items-center gap-2"
                    >
                      Criar Minha Vitrine <Rocket className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: Success */}
              {step === 4 && (
                <div className="text-center py-8">
                  <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-emerald-500" />
                  </div>
                  <h2 className="text-3xl font-black text-gray-900 mb-2">Ambiente Criado!</h2>
                  <p className="text-gray-500 mb-6">
                    Sua infraestrutura TollFid foi provisionada. Falta apenas uma etapa de segurança.
                  </p>

                  <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg text-left mb-6">
                    <p className="text-sm font-semibold text-gray-900 mb-2">Seu Link White Label pré-reservado:</p>
                    <div className="flex items-center justify-between bg-white border border-gray-300 rounded-lg px-4 py-2.5">
                      <span className="text-emerald-600 font-medium text-sm">{generatedLink}</span>
                      <button
                        type="button"
                        onClick={copyLink}
                        className="text-gray-500 hover:text-gray-900 transition-colors"
                      >
                        {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    {copied && (
                      <p className="text-xs text-emerald-600 mt-2 font-medium">Link copiado! Envie para o seu primeiro cliente.</p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={redirectToWhatsApp}
                    className="w-full bg-green-500 text-white font-bold py-3.5 px-4 rounded-lg hover:bg-green-600 transition shadow-lg flex justify-center items-center gap-2 mb-4"
                  >
                    Ativar Conta via WhatsApp
                  </button>

                  <Link
                    href="/broker/dashboard"
                    className="block w-full bg-blue-950 text-white font-bold py-3.5 px-4 rounded-lg hover:bg-blue-900 transition text-center"
                  >
                    Acessar Meu Dashboard
                  </Link>
                </div>
              )}
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
