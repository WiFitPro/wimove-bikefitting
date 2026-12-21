-- =====================================================================
-- WiFitPro · Update 5: Leistungsdiagnostik je Konto freischalten
-- Einmal im SQL Editor ausführen (Run). Mehrfaches Ausführen schadet nicht.
-- =====================================================================
alter table public.profiles add column if not exists ld boolean not null default false;
-- Admins dürfen die Freigabe ändern
grant update (full_name, role, approved, access, ld) on public.profiles to authenticated;
-- Kontrolle
select email, role, approved, access, ld from public.profiles order by created_at;
