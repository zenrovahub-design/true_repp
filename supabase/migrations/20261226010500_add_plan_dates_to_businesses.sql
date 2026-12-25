-- Store subscription plan & validity dates directly on public.businesses
ALTER TABLE public.businesses
  ADD COLUMN IF NOT EXISTS selected_plan text NOT NULL DEFAULT 'starter',
  ADD COLUMN IF NOT EXISTS plan_start_date timestamptz DEFAULT now(),
  ADD COLUMN IF NOT EXISTS plan_end_date timestamptz DEFAULT (now() + interval '30 days');
