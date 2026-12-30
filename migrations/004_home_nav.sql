update site_documents
set value = jsonb_set(
  value,
  '{nav}',
  '[{"href":"/","label":"首页"}]'::jsonb || coalesce(value->'nav', '[]'::jsonb)
),
    updated_at = now()
where key = 'site'
  and not exists (
    select 1
    from jsonb_array_elements(coalesce(value->'nav', '[]'::jsonb)) item
    where item->>'href' = '/'
  );
