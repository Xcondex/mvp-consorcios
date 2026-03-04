export type SaaSPlan = 'basic' | 'pro' | 'enterprise';
export type UserRole = 'super_admin' | 'broker_admin' | 'client';
export type QuotaStatus = 'available' | 'in_escrow' | 'liquidated';
export type QuotaCategory = 'imovel' | 'auto' | 'eletro' | 'servicos';
export type TransactionStatus = 'payment_pending' | 'funds_locked' | 'docs_validated' | 'completed' | 'cancelled';
export type CreditLeadStatus = 'under_review' | 'approved' | 'rejected' | 'disbursed';

export interface Broker {
  id: string;
  name: string;
  slug: string;
  logo_url?: string;
  theme_color: string;
  saas_plan: SaaSPlan;
  split_fee_percentage: number;
  is_active: boolean;
  created_at: string;
}

export interface User {
  id: string;
  broker_id?: string;
  role: UserRole;
  full_name: string;
  document: string;
  email: string;
  phone?: string;
  created_at: string;
}

export interface Quota {
  id: string;
  broker_id: string;
  seller_id: string;
  category: QuotaCategory;
  status: QuotaStatus;
  administrator_name?: string;
  credit_value?: number;
  paid_amount: number;
  asking_price: number;
  discount_percentage: number;
  description?: string;
  images?: string[];
  is_micro_consortium: boolean;
  created_at: string;
  // Joined fields
  broker?: Broker;
}

export interface Transaction {
  id: string;
  quota_id: string;
  buyer_id: string;
  status: TransactionStatus;
  transaction_amount: number;
  take_rate_amount: number;
  seller_amount: number;
  payment_method: string;
  gateway_payment_id?: string;
  gateway_pix_qrcode?: string;
  notes?: string;
  created_at: string;
  completed_at?: string;
  // Joined fields
  quota?: Quota;
  buyer?: User;
}

export interface CreditLead {
  id: string;
  quota_id: string;
  client_id: string;
  requested_loan_amount: number;
  approved_loan_amount?: number;
  ltv_percentage: number;
  interest_rate?: number;
  status: CreditLeadStatus;
  notes?: string;
  created_at: string;
  reviewed_at?: string;
  // Joined fields
  quota?: Quota;
  client?: User;
}

export interface CheckoutRequest {
  buyerName: string;
  buyerCpf: string;
  buyerEmail: string;
  quotaId: string;
  askingPrice: number;
  sellerWalletId: string;
  brokerId: string;
}

export interface CheckoutResponse {
  success: boolean;
  qrCodeUrl?: string;
  pixCode?: string;
  transactionId?: string;
  error?: string;
}
