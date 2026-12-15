-- CoreX Drilling Digital Presence (Portfolio Demo)
-- PostgreSQL Schema for B2B Lead Funnel & Conversion Event Telemetry

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TYPE lead_status AS ENUM ('new', 'qualified', 'proposal_sent', 'archived');

CREATE TABLE IF NOT EXISTS leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name VARCHAR(160) NOT NULL,
  contact_name VARCHAR(120) NOT NULL,
  work_email VARCHAR(160) NOT NULL,
  phone VARCHAR(60) NOT NULL,
  service_type VARCHAR(80) NOT NULL,
  target_depth_meters INTEGER,
  site_region VARCHAR(140) NOT NULL,
  timeline VARCHAR(80) NOT NULL,
  technical_notes TEXT NOT NULL,
  locale VARCHAR(5) NOT NULL CHECK (locale IN ('en', 'ru', 'kk')),
  utm_source VARCHAR(100),
  utm_medium VARCHAR(100),
  utm_campaign VARCHAR(100),
  status lead_status NOT NULL DEFAULT 'new',
  is_demo_sample BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_locale ON leads(locale);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);

CREATE TABLE IF NOT EXISTS analytics_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_name VARCHAR(80) NOT NULL,
  locale VARCHAR(5) NOT NULL,
  page_path VARCHAR(255) NOT NULL,
  source VARCHAR(100) DEFAULT 'direct',
  session_id VARCHAR(120) NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb,
  is_demo_sample BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_events_name ON analytics_events(event_name);
CREATE INDEX IF NOT EXISTS idx_events_created_at ON analytics_events(created_at DESC);
