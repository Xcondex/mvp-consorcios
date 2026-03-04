-- ============================================================
-- MaaS Consortium Marketplace - Supabase/PostgreSQL Schema
-- Run this in your Supabase SQL Editor to initialize the DB
-- ============================================================

-- Enables the extension to automatically generate UUIDs
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- 1. Table: Brokers (White Label Tenants / B2B2C Partners)
-- ============================================================
CREATE TABLE brokers (
  id                   UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name                 VARCHAR(255) NOT NULL,
  slug                 VARCHAR(255) UNIQUE NOT NULL, -- e.g. 'corretora-elite'
  logo_url             TEXT,
  theme_color          VARCHAR(50) DEFAULT '#1e3a5f',
  saas_plan            VARCHAR(50) DEFAULT 'basic' CHECK (saas_plan IN ('basic', 'pro', 'enterprise')),
  split_fee_percentage DECIMAL(5,2) DEFAULT 5.00,   -- Commission % per deal
  is_active            BOOLEAN DEFAULT true,
  created_at           TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================
-- 2. Table: Users (Admins, Broker Admins, Clients)
-- ============================================================
CREATE TABLE users (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  broker_id  UUID REFERENCES brokers(id) ON DELETE SET NULL, -- Links client to their originating broker
  role       VARCHAR(50) NOT NULL CHECK (role IN ('super_admin', 'broker_admin', 'client')),
  full_name  VARCHAR(255) NOT NULL,
  document   VARCHAR(20) UNIQUE NOT NULL, -- CPF/CNPJ
  email      VARCHAR(255) UNIQUE NOT NULL,
  phone      VARCHAR(20),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================================
-- 3. Table: Quotas (The Core Asset / Invisible Stock)
-- ============================================================
CREATE TABLE quotas (
  id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  broker_id           UUID REFERENCES brokers(id) ON DELETE CASCADE,
  seller_id           UUID REFERENCES users(id) ON DELETE CASCADE,
  category            VARCHAR(50) NOT NULL CHECK (category IN ('imovel', 'auto', 'eletro', 'servicos')),
  status              VARCHAR(50) DEFAULT 'available' CHECK (status IN ('available', 'in_escrow', 'liquidated')),
  administrator_name  VARCHAR(255),       -- Consortium administrator company
  credit_value        DECIMAL(15,2),      -- Total credit value of the consortium
  paid_amount         DECIMAL(15,2) NOT NULL,  -- Amount already paid by the consortium member
  asking_price        DECIMAL(15,2) NOT NULL,  -- Seller's asking price (discounted)
  -- Auto-calculated discount: (paid - asking) / paid * 100
  discount_percentage DECIMAL(5,2) GENERATED ALWAYS AS (
    CASE
      WHEN paid_amount > 0 THEN ROUND(((paid_amount - asking_price) / paid_amount) * 100, 2)
      ELSE 0
    END
  ) STORED,
  description         TEXT,
  images              TEXT[],             -- Array of image URLs
  is_micro_consortium BOOLEAN DEFAULT false, -- Fast Turnover (electronics/services)
  created_at          TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for FIDC Radar: quickly find highest-discount quotas
CREATE INDEX idx_quotas_discount ON quotas(discount_percentage DESC) WHERE status = 'available';
CREATE INDEX idx_quotas_broker ON quotas(broker_id);
CREATE INDEX idx_quotas_category ON quotas(category);

-- ============================================================
-- 4. Table: Transactions (The Escrow Engine / Zero Risk)
-- ============================================================
CREATE TABLE transactions (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  quota_id          UUID REFERENCES quotas(id) ON DELETE CASCADE,
  buyer_id          UUID REFERENCES users(id) ON DELETE CASCADE,
  status            VARCHAR(50) DEFAULT 'payment_pending' CHECK (
    status IN ('payment_pending', 'funds_locked', 'docs_validated', 'completed', 'cancelled')
  ),
  transaction_amount DECIMAL(15,2) NOT NULL,   -- Full purchase price
  take_rate_amount   DECIMAL(15,2) NOT NULL,   -- Platform fee (5-10% already separated)
  seller_amount      DECIMAL(15,2) NOT NULL,   -- Amount to be released to seller after validation
  payment_method     VARCHAR(50) DEFAULT 'PIX',
  gateway_payment_id VARCHAR(255),             -- External gateway reference (Asaas/Pagar.me)
  gateway_pix_qrcode TEXT,                    -- PIX QR Code URL
  notes              TEXT,
  created_at         TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at       TIMESTAMP WITH TIME ZONE
);

-- ============================================================
-- 5. Table: Credit_Leads (Collateralized Credit / "Open Finance")
-- ============================================================
CREATE TABLE credit_leads (
  id                    UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  quota_id              UUID REFERENCES quotas(id) ON DELETE CASCADE,
  client_id             UUID REFERENCES users(id) ON DELETE CASCADE,
  requested_loan_amount DECIMAL(15,2) NOT NULL,  -- Amount requested by the client
  approved_loan_amount  DECIMAL(15,2),           -- Amount approved by back-office
  ltv_percentage        DECIMAL(5,2) DEFAULT 40.00, -- Loan-to-Value ratio offered
  interest_rate         DECIMAL(5,2),            -- Monthly interest rate
  status                VARCHAR(50) DEFAULT 'under_review' CHECK (
    status IN ('under_review', 'approved', 'rejected', 'disbursed')
  ),
  notes                 TEXT,
  created_at            TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  reviewed_at           TIMESTAMP WITH TIME ZONE
);

-- ============================================================
-- Row Level Security (RLS) Policies - Enable in Supabase Dashboard
-- ============================================================

ALTER TABLE brokers ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotas ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE credit_leads ENABLE ROW LEVEL SECURITY;

-- Super Admin: full access to everything
CREATE POLICY "Super admins have full access to brokers" ON brokers
  FOR ALL USING (
    EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'super_admin')
  );

-- Broker admins can only see their own broker's data
CREATE POLICY "Broker admins see their own broker" ON brokers
  FOR SELECT USING (
    id = (SELECT broker_id FROM users WHERE id = auth.uid())
  );

-- Quotas: broker admins see only their quotas; clients see available quotas for their broker
CREATE POLICY "Broker admins manage their quotas" ON quotas
  FOR ALL USING (
    broker_id = (SELECT broker_id FROM users WHERE id = auth.uid())
    OR EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'super_admin')
  );

CREATE POLICY "Clients see available quotas" ON quotas
  FOR SELECT USING (status = 'available');

-- ============================================================
-- Seed Data: Sample brokers for testing
-- ============================================================

INSERT INTO brokers (name, slug, saas_plan, split_fee_percentage, theme_color) VALUES
  ('Consórcio Elite SP',   'consorcio-elite',   'pro',   7.50, '#1e3a8a'),
  ('ProntoCred MG',        'prontocred',        'basic', 5.00, '#065f46'),
  ('Líder Consórcios RJ',  'lider-consorcios',  'pro',   6.00, '#7c2d12');
