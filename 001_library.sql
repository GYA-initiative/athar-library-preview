-- مكتبة الفرص — مخطط قاعدة البيانات على مشروع أثر (Supabase)
-- التشغيل: SQL Editor في مشروع أثر، أو `supabase db push` بعد ربط المشروع.
-- ما بيتنفّذش غير بموافقة صريحة من صاحب المشروع.

create extension if not exists pgcrypto;

-- ============ 1) دالة تطبيع اللينك ============
create or replace function public.opp_url_norm(u text)
returns text language sql immutable as $$
  select regexp_replace(
           regexp_replace(
             regexp_replace(lower(trim(coalesce(u,''))), '^https?://', ''),
             '^www\.', ''),
           '[?#].*$', '')
$$;

-- ============ 2) كود المتابعة ============
-- 8 خانات، بدون حروف/أرقام متشابهة (0/O/1/I)
create or replace function public.opp_new_code()
returns text language plpgsql as $$
declare
  a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  s text := '';
  i int;
begin
  for i in 1..8 loop
    s := s || substr(a, 1 + floor(random() * length(a))::int, 1);
  end loop;
  return 'ATH-' || s;
end $$;

-- ============ 3) جدول التقديمات ============
create table if not exists public.opp_submissions (
  id                uuid primary key default gen_random_uuid(),
  type              text not null check (type in ('scholarship','course','training','competition','volunteering','forum')),
  title             text not null check (char_length(title) between 4 and 200),
  url               text not null check (url ~* '^https?://[^\s]+$'),
  url_norm          text not null,
  country           text check (country is null or char_length(country) <= 80),
  deadline          date,
  field             text check (field is null or char_length(field) <= 120),
  description       text check (description is null or char_length(description) <= 2000),
  meta              jsonb not null default '{}'::jsonb check (pg_column_size(meta) < 4000),
  submitter_name    text not null check (char_length(submitter_name) between 2 and 80),
  submitter_contact text not null check (char_length(submitter_contact) between 5 and 120),
  anon              boolean not null default false,
  track_code        text not null default public.opp_new_code(),
  status            text not null default 'new' check (status in ('new','approved','rejected')),
  reason            text check (reason is null or char_length(reason) <= 500),
  points            int not null default 0 check (points >= 0),
  featured          boolean not null default false,
  views             int not null default 0 check (views >= 0),
  submitted_at      timestamptz not null default now(),
  reviewed_at       timestamptz,
  reviewed_by       uuid,
  published_at      timestamptz,
  -- الكورس مالوش آخر موعد نهائيًا
  constraint opp_course_no_deadline check (type <> 'course' or deadline is null)
);

create unique index if not exists opp_submissions_url_norm_key on public.opp_submissions (url_norm);
create unique index if not exists opp_submissions_code_key     on public.opp_submissions (track_code);
create index        if not exists opp_submissions_status_idx   on public.opp_submissions (status, submitted_at desc);
create index        if not exists opp_submissions_contact_idx  on public.opp_submissions (submitter_contact, submitted_at desc);
create index        if not exists opp_submissions_pub_idx      on public.opp_submissions (published_at desc) where status = 'approved';

-- url_norm يتولد على السيرفر دايمًا، مش من العميل
create or replace function public.opp_set_norm()
returns trigger language plpgsql as $$
begin
  new.url_norm := public.opp_url_norm(new.url);
  new.title := btrim(new.title);
  new.submitter_name := btrim(new.submitter_name);
  return new;
end $$;

drop trigger if exists opp_set_norm_trg on public.opp_submissions;
create trigger opp_set_norm_trg before insert or update of url on public.opp_submissions
  for each row execute function public.opp_set_norm();

-- ============ 4) RLS ============
alter table public.opp_submissions enable row level security;
-- مفيش أي policy: ممنوع أي قراءة أو كتابة مباشرة من anon/authenticated.
-- كل حاجة عبر الدوال تحت (security definer) أو service role.

-- ============ 5) محاولات التتبع (لمنع التخمين) ============
create table if not exists public.opp_track_attempts (
  id        bigserial primary key,
  contact   text not null,
  code      text not null,
  ok        boolean not null default false,
  at        timestamptz not null default now()
);
create index if not exists opp_track_attempts_idx on public.opp_track_attempts (contact, at desc);
alter table public.opp_track_attempts enable row level security;

-- ============ 6) تقديم فرصة ============
create or replace function public.opp_submit(
  p_type text, p_title text, p_url text, p_desc text,
  p_country text, p_deadline date, p_field text, p_meta jsonb,
  p_name text, p_contact text, p_anon boolean
) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_recent int;
  v_code text;
  v_id uuid;
begin
  -- حد أقصى 5 تقديمات في الساعة لنفس وسيلة التواصل
  select count(*) into v_recent
    from opp_submissions
   where submitter_contact = btrim(p_contact)
     and submitted_at > now() - interval '1 hour';
  if v_recent >= 5 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;

  if p_url !~* '^https?://' then
    raise exception 'bad_url' using errcode = '22023';
  end if;

  insert into opp_submissions (type, title, url, country, deadline, field, description,
                               meta, submitter_name, submitter_contact, anon)
  values (p_type, p_title, p_url, nullif(btrim(coalesce(p_country,'')),''), p_deadline,
          nullif(btrim(coalesce(p_field,'')),''), nullif(btrim(coalesce(p_desc,'')),''),
          coalesce(p_meta,'{}'::jsonb), p_name, p_contact, coalesce(p_anon,false))
  returning id, track_code into v_id, v_code;

  return jsonb_build_object('id', v_id, 'code', v_code);
exception
  when unique_violation then
    raise exception 'duplicate' using errcode = 'P0002';
end $$;

revoke all on function public.opp_submit(text,text,text,text,text,date,text,jsonb,text,text,boolean) from public;
grant execute on function public.opp_submit(text,text,text,text,text,date,text,jsonb,text,text,boolean) to anon, authenticated;

-- ============ 7) متابعة بالرقم + الكود ============
create or replace function public.opp_track(p_contact text, p_code text)
returns table (id uuid, type text, title text, status text, reason text,
               submitted_at timestamptz, published_at timestamptz, points int)
language plpgsql security definer set search_path = public as $$
declare
  v_fail int;
begin
  -- 10 محاولات فاشلة في الساعة لنفس الرقم
  select count(*) into v_fail
    from opp_track_attempts
   where contact = btrim(p_contact) and not ok
     and at > now() - interval '1 hour';
  if v_fail >= 10 then
    raise exception 'rate_limited' using errcode = 'P0001';
  end if;

  return query
    select s.id, s.type, s.title, s.status, s.reason,
           s.submitted_at, s.published_at, s.points
      from opp_submissions s
     where s.submitter_contact = btrim(p_contact)
       and upper(btrim(p_code)) = s.track_code;

  insert into opp_track_attempts (contact, code, ok)
  values (btrim(p_contact), upper(btrim(p_code)), found);
end $$;

revoke all on function public.opp_track(text,text) from public;
grant execute on function public.opp_track(text,text) to anon, authenticated;

-- ============ 8) القراءة العامة (بدون وسيلة التواصل والكود) ============
create or replace view public.opp_public
with (security_barrier = true) as
  select s.id, s.type, s.title, s.url, s.country, s.deadline, s.field,
         s.description, s.meta,
         case when s.anon then 'مساهم مجهول' else s.submitter_name end as submitter_display,
         s.featured, s.views, s.published_at
    from public.opp_submissions s
   where s.status = 'approved';

grant select on public.opp_public to anon, authenticated;

-- ============ 9) ترتيب المساهمين ============
create or replace view public.opp_contributors
with (security_barrier = true) as
  select
    case when bool_and(s.anon) then 'مساهم مجهول' else s.submitter_name end as display_name,
    count(*)::int as published_count,
    sum(s.points)::int as points
  from public.opp_submissions s
 where s.status = 'approved'
 group by lower(btrim(s.submitter_name))
 order by 3 desc, 2 desc;

grant select on public.opp_contributors to anon, authenticated;

-- ============ 10) العدّادات ============
create or replace function public.opp_view(p_id uuid)
returns void language sql security definer set search_path = public as $$
  update opp_submissions set views = views + 1 where id = p_id and status = 'approved';
$$;
revoke all on function public.opp_view(uuid) from public;
grant execute on function public.opp_view(uuid) to anon, authenticated;

-- ============ 11) أدوار المكتبة ============
create table if not exists public.opp_librarians (
  user_id uuid primary key,
  added_at timestamptz not null default now()
);
alter table public.opp_librarians enable row level security;

create or replace function public.opp_is_librarian()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from opp_librarians where user_id = auth.uid());
$$;

-- طابور المراجعة: للمكتبة فقط
create or replace function public.opp_review_queue()
returns setof public.opp_submissions
language plpgsql security definer set search_path = public as $$
begin
  if not opp_is_librarian() then
    raise exception 'forbidden' using errcode = '42501';
  end if;
  return query select * from opp_submissions where status = 'new' order by submitted_at;
end $$;
revoke all on function public.opp_review_queue() from public;
grant execute on function public.opp_review_queue() to authenticated;

-- قبول/رفض/تمييز — النقاط بتتحسب هنا فقط
create or replace function public.opp_review(
  p_id uuid, p_action text, p_reason text default null, p_points int default 10
) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_row opp_submissions;
begin
  if not opp_is_librarian() then
    raise exception 'forbidden' using errcode = '42501';
  end if;

  if p_action = 'approve' then
    update opp_submissions
       set status = 'approved', reviewed_at = now(), reviewed_by = auth.uid(),
           published_at = coalesce(published_at, now()),
           points = greatest(0, coalesce(p_points, 10)), reason = null
     where id = p_id and status = 'new'
    returning * into v_row;
  elsif p_action = 'reject' then
    update opp_submissions
       set status = 'rejected', reviewed_at = now(), reviewed_by = auth.uid(),
           points = 0, reason = nullif(btrim(coalesce(p_reason,'')),'')
     where id = p_id and status = 'new'
    returning * into v_row;
  elsif p_action = 'feature' then
    update opp_submissions set featured = true where id = p_id and status = 'approved'
    returning * into v_row;
  elsif p_action = 'unfeature' then
    update opp_submissions set featured = false where id = p_id and status = 'approved'
    returning * into v_row;
  elsif p_action = 'unpublish' then
    update opp_submissions set status = 'rejected', points = 0, published_at = null
     where id = p_id and status = 'approved'
    returning * into v_row;
  else
    raise exception 'bad_action' using errcode = '22023';
  end if;

  if v_row.id is null then
    raise exception 'not_found_or_wrong_state' using errcode = 'P0003';
  end if;
  return to_jsonb(v_row);
end $$;
revoke all on function public.opp_review(uuid,text,text,int) from public;
grant execute on function public.opp_review(uuid,text,text,int) to authenticated;

-- ============ 12) فحوصات قبل النشر ============
-- select * from opp_submissions;                  -- بمفتاح anon: ممنوع (RLS بدون policy)
-- select * from opp_public limit 5;               -- مسموح
-- select * from opp_contributors limit 5;         -- مسموح
-- select opp_track('+201000000000','ATH-XXXXXXXX'); -- [] لو مش مطابق
-- select opp_submit(...) بنفس اللينك مرتين;        -- duplicate
-- select opp_review(...) بحساب مش في opp_librarians; -- forbidden
