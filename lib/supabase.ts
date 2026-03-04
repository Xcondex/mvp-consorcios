import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      brokers: {
        Row: {
          id: string;
          name: string;
          slug: string;
          logo_url: string | null;
          theme_color: string;
          saas_plan: string;
          split_fee_percentage: number;
          is_active: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['brokers']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['brokers']['Insert']>;
      };
      quotas: {
        Row: {
          id: string;
          broker_id: string;
          seller_id: string;
          category: string;
          status: string;
          administrator_name: string | null;
          credit_value: number | null;
          paid_amount: number;
          asking_price: number;
          discount_percentage: number;
          description: string | null;
          images: string[] | null;
          is_micro_consortium: boolean;
          created_at: string;
        };
        Insert: Omit<Database['public']['Tables']['quotas']['Row'], 'id' | 'created_at' | 'discount_percentage'>;
        Update: Partial<Database['public']['Tables']['quotas']['Insert']>;
      };
      transactions: {
        Row: {
          id: string;
          quota_id: string;
          buyer_id: string;
          status: string;
          transaction_amount: number;
          take_rate_amount: number;
          seller_amount: number;
          payment_method: string;
          gateway_payment_id: string | null;
          gateway_pix_qrcode: string | null;
          notes: string | null;
          created_at: string;
          completed_at: string | null;
        };
        Insert: Omit<Database['public']['Tables']['transactions']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['transactions']['Insert']>;
      };
      credit_leads: {
        Row: {
          id: string;
          quota_id: string;
          client_id: string;
          requested_loan_amount: number;
          approved_loan_amount: number | null;
          ltv_percentage: number;
          interest_rate: number | null;
          status: string;
          notes: string | null;
          created_at: string;
          reviewed_at: string | null;
        };
        Insert: Omit<Database['public']['Tables']['credit_leads']['Row'], 'id' | 'created_at'>;
        Update: Partial<Database['public']['Tables']['credit_leads']['Insert']>;
      };
    };
  };
};
