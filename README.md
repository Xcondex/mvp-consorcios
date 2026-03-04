# ConsórcioPRO — Marketplace as a Service (MaaS)

> Plataforma de mercado secundário de consórcios com escrow integrado, White Label B2B2C e Radar FIDC.

## 🏗️ Arquitetura

```
MVP ConsórcioPRO
├── B2B2C White Label    → Cada corretora tem seu link e painel próprio
├── Escrow Zero Risco    → Pagamento via PIX bloqueado até validação documental
├── Radar FIDC           → Algoritmo de originação para fundo de crédito
├── Crédito Fiduciário   → LTV 40% sobre valor pago, sem SPC/Serasa
└── Micro-consórcios     → Express e-commerce para low-tickets
```

## 🛠️ Tech Stack

| Camada | Tecnologia |
|--------|-----------|
| Frontend | Next.js 15 (App Router) + TypeScript |
| UI | Tailwind CSS + shadcn/ui |
| Backend/BaaS | Supabase (PostgreSQL + Auth + RLS) |
| Pagamentos | Asaas (PIX + Payment Split / Escrow) |
| Deploy | Vercel (free tier) |

## 🚀 Getting Started

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

```bash
cp .env.local.example .env.local
# Edite .env.local com suas chaves do Supabase e Asaas
```

### 3. Configurar banco de dados (Supabase)

1. Crie um projeto em [supabase.com](https://supabase.com)
2. Vá para o **SQL Editor**
3. Execute o script completo em `database/schema.sql`
4. Copie a URL e a Anon Key para o `.env.local`

### 4. Rodar localmente

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## 📁 Estrutura de Arquivos

```
app/
├── page.tsx                    # Landing page principal
├── layout.tsx                  # Layout root
├── admin/
│   ├── layout.tsx              # Sidebar do admin
│   ├── page.tsx                # Dashboard global (KPIs)
│   ├── radar/page.tsx          # Radar FIDC (oportunidades)
│   ├── escrow/page.tsx         # Painel de liberação de escrow
│   ├── brokers/page.tsx        # Gestão de corretoras
│   └── credit-leads/page.tsx  # Leads de crédito fiduciário
├── broker/
│   └── dashboard/page.tsx     # Dashboard da corretora parceira
├── [broker_slug]/
│   └── page.tsx               # Vitrine dinâmica White Label
├── credito-consorcio/
│   └── page.tsx               # Módulo de crédito + simulador LTV
└── api/
    ├── checkout/route.ts       # API de checkout (Asaas + Split)
    └── credit-leads/route.ts  # API de leads de crédito

database/
└── schema.sql                  # Script SQL completo (Supabase)

lib/
├── supabase.ts                 # Cliente Supabase
├── mock-data.ts                # Dados simulados para MVP
└── format.ts                   # Utilitários de formatação

types/
└── index.ts                    # Tipos TypeScript compartilhados
```

## 🔗 Rotas Principais

| Rota | Descrição | Usuário |
|------|-----------|---------|
| `/` | Landing page | Público |
| `/admin` | Dashboard Master Admin | Super Admin |
| `/admin/radar` | Radar FIDC | Super Admin |
| `/admin/escrow` | Painel de Escrow | Super Admin |
| `/admin/brokers` | Gestão de Corretoras | Super Admin |
| `/admin/credit-leads` | Leads de Crédito | Super Admin |
| `/broker/dashboard` | Painel da Corretora | Broker Admin |
| `/[broker_slug]` | Vitrine White Label | Público (clientes) |
| `/credito-consorcio` | Simulador de Crédito | Público (vendedores) |

## 💰 Modelo de Monetização

1. **Mensalidade SaaS** (R$ 297–697/mês por corretora)
2. **Take Rate** (5–7.5% sobre cada transação via escrow)
3. **Spread FIDC** (compra cotas com desconto, recebe valor total do administrador)
4. **Juros de crédito** (2.5%+ a.m. sobre crédito fiduciário)
5. **Taxa de processamento** (R$ 200–500 por micro-consórcio)

## 🌐 Deploy no Vercel

```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Fazer login
vercel login

# 3. Deploy
vercel --prod

# 4. Configure as variáveis de ambiente no dashboard do Vercel:
# NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, ASAAS_API_KEY
```

## 🔐 Segurança

- **Row Level Security (RLS)** ativo no Supabase — cada tenant só vê seus dados
- **Escrow via API Split** — fundos bloqueados até aprovação manual do admin
- **Variáveis de ambiente** — nunca exponha `SUPABASE_SERVICE_ROLE_KEY` no frontend
- **Contrato digital** — alienação fiduciária com validade jurídica no Brasil

## 📊 Banco de Dados

5 tabelas principais:

| Tabela | Descrição |
|--------|-----------|
| `brokers` | Corretoras / Tenants White Label |
| `users` | Admins, Broker Admins, Clientes |
| `quotas` | Estoque de cotas (o ativo principal) |
| `transactions` | Motor de escrow (fluxo de pagamentos) |
| `credit_leads` | Leads de crédito fiduciário |

O campo `discount_percentage` em `quotas` é **calculado automaticamente pelo PostgreSQL** via coluna gerada — sem processamento extra no servidor.

## 🤝 Próximos Passos (Pós-MVP)

- [ ] Autenticação real com Supabase Auth (JWT)
- [ ] Upload de documentos (Supabase Storage)
- [ ] Notificações WhatsApp via Z-API ou Twilio
- [ ] E-mails transacionais via Resend
- [ ] Dashboard com gráficos (Recharts/Chart.js)
- [ ] Import de cotas via planilha Excel (xlsx)
- [ ] Integração com CVM para FIDC real
- [ ] App mobile (React Native / Expo)
