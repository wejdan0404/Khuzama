-- المشروع لا يمنح authenticated صلاحيات افتراضية على الجداول الجديدة؛ RLS يبقى هو الحد.
grant select, insert, update, delete on public.khuzama_profiles, public.khuzama_answers, public.khuzama_routines, public.khuzama_my_products, public.khuzama_consents, public.khuzama_step_logs, public.khuzama_purchases, public.khuzama_ratings to authenticated;
