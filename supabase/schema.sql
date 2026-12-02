-- Apptex PMS Client - Supabase PostgreSQL Schema
-- Run this in Supabase Dashboard -> SQL Editor (or apply via Supabase MCP/CLI).

create extension if not exists "pgcrypto";

-- ============================================================
-- 1. PROFILES & AUTH HELPERS
-- ============================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  first_name text,
  last_name text,
  full_name text,
  username text unique not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Auto-create profile when a user signs up via Supabase Auth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_first_name text;
  v_last_name text;
  v_full_name text;
  v_username text;
begin
  v_first_name := coalesce(new.raw_user_meta_data ->> 'first_name', '');
  v_last_name := coalesce(new.raw_user_meta_data ->> 'last_name', '');
  v_full_name := trim(concat(v_first_name, ' ', v_last_name));
  v_username := coalesce(
    nullif(new.raw_user_meta_data ->> 'username', ''),
    regexp_replace(lower(split_part(new.email, '@', 1)), '[^a-z0-9]', '', 'g') || '_' || substr(new.id::text, 1, 6)
  );

  insert into public.profiles (id, email, first_name, last_name, full_name, username)
  values (new.id, lower(new.email), v_first_name, v_last_name, nullif(v_full_name, ''), v_username)
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Preserves the 2-step VerifyEmail -> Login/Register flow without exposing profile rows
create or replace function public.check_email_exists(email_input text)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles where lower(email) = lower(trim(email_input))
  );
$$;

grant execute on function public.check_email_exists(text) to anon, authenticated;

-- ============================================================
-- 2. PMS CORE TABLES
-- ============================================================
create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text unique not null,
  type text not null check (type in ('Private', 'Public', 'Government', 'Non-Profit')),
  industry text,
  founded_at date,
  address jsonb not null default '{}'::jsonb,
  email text,
  phone text,
  registration_number text,
  tax_id text,
  website text,
  employees_count integer default 0,
  annual_turnover numeric,
  certifications text[] default '{}',
  licenses text[] default '{}',
  status text not null default 'Active',
  created_by uuid references auth.users(id) default auth.uid(),
  is_deleted boolean not null default false,
  deleted_at timestamptz,
  deleted_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.warehouses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text unique not null,
  company_id uuid references public.companies(id) on delete cascade,
  type text,
  capacity numeric default 0,
  status text not null default 'Active',
  address jsonb not null default '{}'::jsonb,
  manager_name text,
  email text,
  phone text,
  operational_since date,
  temperature_controlled boolean not null default false,
  zones text[] default '{}',
  created_by uuid references auth.users(id) default auth.uid(),
  is_deleted boolean not null default false,
  deleted_at timestamptz,
  deleted_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.statuses (
  id uuid primary key default gen_random_uuid(),
  group_key text not null,
  group_name text not null,
  code text not null,
  label text not null,
  color text,
  description text,
  created_by uuid references auth.users(id) default auth.uid(),
  is_deleted boolean not null default false,
  deleted_at timestamptz,
  deleted_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  unique (group_key, code)
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text unique not null,
  category text not null check (category in ('RAW_MATERIAL', 'INTERMEDIATE', 'FINISHED_GOOD', 'BY_PRODUCT')),
  product_type text not null,
  description text,
  unit text not null default 'TON',
  bag_weight_kg numeric,
  grade text,
  standard text,
  composition jsonb not null default '[]'::jsonb,
  stock_quantity numeric not null default 0,
  reorder_level numeric not null default 0,
  cost_price numeric,
  selling_price numeric,
  currency text not null default 'INR',
  waste_quantity numeric default 0,
  return_quantity numeric default 0,
  refund_done boolean not null default false,
  company_id uuid references public.companies(id) on delete cascade,
  status text not null default 'Active' check (status in ('Active', 'Inactive', 'Discontinued')),
  created_by uuid references auth.users(id) default auth.uid(),
  is_deleted boolean not null default false,
  deleted_at timestamptz,
  deleted_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================================
-- 3. CRM TABLES
-- ============================================================
create table if not exists public.crm_leads (
  id uuid primary key default gen_random_uuid(),
  lead_code text unique,
  name text not null,
  context_heading text,
  email text,
  phone text,
  company_name text,
  source text,
  budget numeric,
  quantity_requirement text,
  status text not null default 'New',
  follow_up_date date,
  pipeline_stage text not null default 'New Lead'
    check (pipeline_stage in ('New Lead', 'Qualified', 'Proposal', 'Won', 'Lost')),
  attach_items text[] default '{}',
  location text,
  notes text[] default '{}',
  lost_reason text,
  assigned_to text,
  assign_date date,
  created_by uuid references auth.users(id) default auth.uid(),
  created_at timestamptz not null default now()
);

create table if not exists public.crm_customers (
  id uuid primary key default gen_random_uuid(),
  customer_code text unique,
  lead_id uuid references public.crm_leads(id) on delete set null,
  name text not null,
  email text,
  phone text,
  company_name text,
  industry text,
  location text,
  customer_since date,
  assigned_account_manager text,
  purchase_history jsonb not null default '[]'::jsonb,
  status text not null default 'Active',
  created_by uuid references auth.users(id) default auth.uid(),
  created_at timestamptz not null default now()
);

create table if not exists public.crm_billings (
  id uuid primary key default gen_random_uuid(),
  invoice_number text unique not null,
  billing_type text not null,
  lead_id uuid references public.crm_leads(id) on delete set null,
  company_name text,
  client_name text,
  billing_date date,
  pipeline_stage text,
  items jsonb not null default '[]'::jsonb,
  sub_total numeric not null default 0,
  gst_rate numeric not null default 18,
  gst_amount numeric not null default 0,
  total_amount numeric not null default 0,
  payment_status text not null default 'Pending Approval',
  assigned_sales_person text,
  created_by uuid references auth.users(id) default auth.uid(),
  created_at timestamptz not null default now()
);

create table if not exists public.crm_reports (
  id uuid primary key default gen_random_uuid(),
  report_code text unique,
  report_type text not null,
  title text not null,
  time_period text,
  metrics jsonb not null default '{}'::jsonb,
  generated_at date,
  generated_by text,
  created_by uuid references auth.users(id) default auth.uid(),
  created_at timestamptz not null default now()
);

-- ============================================================
-- 4. HR TABLES
-- ============================================================
create table if not exists public.hr_employees (
  id uuid primary key default gen_random_uuid(),
  employee_id text unique not null,
  personal_info jsonb not null default '{}'::jsonb,
  job_info jsonb not null default '{}'::jsonb,
  shift_info jsonb not null default '{}'::jsonb,
  performance jsonb not null default '{}'::jsonb,
  emergency_contact jsonb not null default '{}'::jsonb,
  created_by uuid references auth.users(id) default auth.uid(),
  created_at timestamptz not null default now()
);

create table if not exists public.hr_holidays (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  date date not null,
  day text,
  type text,
  created_by uuid references auth.users(id) default auth.uid(),
  created_at timestamptz not null default now()
);

create table if not exists public.hr_onboarding (
  id uuid primary key default gen_random_uuid(),
  employee_id text not null,
  name text not null,
  date_of_joining date,
  documents jsonb not null default '{}'::jsonb,
  onboarding_status text not null default 'In Progress',
  remarks text,
  last_updated date,
  created_by uuid references auth.users(id) default auth.uid(),
  created_at timestamptz not null default now()
);

create table if not exists public.hr_offboarding (
  id uuid primary key default gen_random_uuid(),
  employee_id text not null,
  name text not null,
  resigned boolean not null default true,
  resignation_date date,
  last_working_day date,
  documents jsonb not null default '{}'::jsonb,
  offboarding_status text not null default 'In Progress',
  remarks text,
  last_updated date,
  created_by uuid references auth.users(id) default auth.uid(),
  created_at timestamptz not null default now()
);

create table if not exists public.hr_attendance (
  id uuid primary key default gen_random_uuid(),
  employee_id text not null,
  name text not null,
  month text not null,
  year integer not null,
  total_working_days integer not null default 22,
  summary jsonb not null default '{}'::jsonb,
  days jsonb not null default '[]'::jsonb,
  created_by uuid references auth.users(id) default auth.uid(),
  created_at timestamptz not null default now()
);

create table if not exists public.hr_salaries (
  id uuid primary key default gen_random_uuid(),
  employee_id text not null,
  name text not null,
  department text,
  position text,
  salary_structure jsonb not null default '{}'::jsonb,
  deductions jsonb not null default '{}'::jsonb,
  gross_salary numeric not null default 0,
  total_deductions numeric not null default 0,
  net_salary numeric not null default 0,
  effective_from date,
  status text not null default 'Active',
  created_by uuid references auth.users(id) default auth.uid(),
  created_at timestamptz not null default now()
);

-- ============================================================
-- 5. ROW LEVEL SECURITY (authenticated access to own records)
-- ============================================================
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'companies', 'warehouses', 'statuses', 'products',
    'crm_leads', 'crm_customers', 'crm_billings', 'crm_reports',
    'hr_employees', 'hr_holidays', 'hr_onboarding', 'hr_offboarding',
    'hr_attendance', 'hr_salaries'
  ]
  loop
    execute format('alter table public.%I enable row level security;', tbl);
    execute format(
      'create policy "Authenticated users manage own %1$s" on public.%1$I
       for all to authenticated
       using (auth.uid() = created_by)
       with check (auth.uid() = created_by);',
      tbl
    );
  end loop;
end $$;
