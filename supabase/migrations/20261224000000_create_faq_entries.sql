begin;

create table public.faq_entries (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.faq_entries enable row level security;

-- Remove any default table grants before allowing reads.
revoke all privileges on table public.faq_entries from public, anon, authenticated;
grant select on table public.faq_entries to anon, authenticated;

create policy "Visitors can read published FAQs"
  on public.faq_entries for select
  to anon, authenticated
  using (is_published is true);

-- Fictional store examples. Keep one draft to test visitor access.
insert into public.faq_entries (question, answer, is_published) values
  ('How do I track my order?', 'Open the tracking link in your dispatch email to see the latest delivery estimate.', true),
  ('How much does shipping cost?', 'Standard shipping costs ₹49 and is free on orders of ₹999 or more. Express shipping costs ₹99.', true),
  ('How do I return an item?', 'Select Start a return in your order history within 14 days of delivery. Items must be unused.', false);

commit;
