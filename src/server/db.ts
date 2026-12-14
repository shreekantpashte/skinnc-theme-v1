// Clean server-only database module targeting Neon PostgreSQL
import { neon } from "@neondatabase/serverless";

export interface DBAdmin {
  id: string;
  email: string;
  password_hash: string;
  role: string;
  created_at: Date;
}

export interface DBEnquiry {
  id: string;
  enquiry_number: string;
  name: string;
  mobile: string;
  email: string | null;
  concern: string;
  message: string | null;
  source: string;
  status: 'new' | 'contacted' | 'consultation_scheduled' | 'converted' | 'closed';
  next_follow_up_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface DBEnquiryNote {
  id: string;
  enquiry_id: string;
  note: string;
  created_by: string; // email of admin
  created_at: Date;
}

export interface DBFollowUp {
  id: string;
  enquiry_id: string;
  scheduled_at: Date;
  status: 'pending' | 'completed' | 'missed' | 'cancelled';
  type: string;
  notes: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface DBPayment {
  id: string;
  enquiry_id: string;
  amount: number;
  payment_method: string | null;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  payment_date: Date | null;
  reference_id: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface DBReminder {
  id: string;
  enquiry_id: string;
  title: string;
  description: string | null;
  remind_at: Date;
  is_completed: boolean;
  created_at: Date;
}

export const SCHEMA_SQL = `
-- Sequence for Enquiry Generation
CREATE SEQUENCE IF NOT EXISTS enquiry_seq START 1;

-- 1. Admins
CREATE TABLE IF NOT EXISTS admins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Enquiries
CREATE TABLE IF NOT EXISTS enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_number VARCHAR(50) UNIQUE DEFAULT 'SKC-' || LPAD(nextval('enquiry_seq')::TEXT, 6, '0'),
  name VARCHAR(255) NOT NULL,
  mobile VARCHAR(20) NOT NULL,
  email VARCHAR(255),
  concern VARCHAR(255) NOT NULL,
  message TEXT,
  source VARCHAR(50) DEFAULT 'website',
  status VARCHAR(50) DEFAULT 'new',
  next_follow_up_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Enquiry Notes
CREATE TABLE IF NOT EXISTS enquiry_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_id UUID NOT NULL REFERENCES enquiries(id) ON DELETE CASCADE,
  note TEXT NOT NULL,
  created_by VARCHAR(255) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Follow-ups
CREATE TABLE IF NOT EXISTS follow_ups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_id UUID NOT NULL REFERENCES enquiries(id) ON DELETE CASCADE,
  scheduled_at TIMESTAMP WITH TIME ZONE NOT NULL,
  type VARCHAR(50) DEFAULT 'Call',
  status VARCHAR(50) DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Payments
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_id UUID NOT NULL REFERENCES enquiries(id) ON DELETE CASCADE,
  amount DECIMAL(10,2) NOT NULL,
  payment_method VARCHAR(50),
  status VARCHAR(50) DEFAULT 'pending',
  payment_date TIMESTAMP WITH TIME ZONE,
  reference_id VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Reminders
CREATE TABLE IF NOT EXISTS reminders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  enquiry_id UUID NOT NULL REFERENCES enquiries(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  remind_at TIMESTAMP WITH TIME ZONE NOT NULL,
  is_completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Basic Indexes
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status);
CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON enquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_follow_ups_schedule ON follow_ups(scheduled_at, status);
CREATE INDEX IF NOT EXISTS idx_reminders_date ON reminders(remind_at, is_completed);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);
`;

export async function executeQuery(sqlText: string, params: any[] = []): Promise<any[]> {
  const dbUrl = process.env['DATABASE_URL'];
  if (!dbUrl) {
    throw new Error("DATABASE_URL is not set in environment.");
  }

  // Determine standard SQL execute call via Neon
  const sql = neon(dbUrl);
  return await (sql as any).query(sqlText, params);
}

export async function initializeDatabase() {
  console.log("Initializing database schema...");
  await executeQuery(SCHEMA_SQL);
  console.log("Database schema initialized successfully.");
}
