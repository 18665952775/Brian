-- Rename the logistics solution. The name changes only while it still holds the previous default.
-- English rows exist only after a studio save, so they are updated but never inserted.

with renames(doc_key, old_name, new_name) as (
  values
    ('solutions', '物流', '智能物流'),
    ('en.solutions', 'Warehouse logistics', 'Smart logistics')
),
next_doc as (
  select d.key, jsonb_agg(
    coalesce((
      select jsonb_set(e.item, '{name}', to_jsonb(r.new_name)) from renames r
      where r.doc_key = d.key and e.item->>'slug' = 'logistics' and e.item->>'name' = r.old_name
    ), e.item)
    order by e.ord) as value
  from site_documents d,
    jsonb_array_elements(case when jsonb_typeof(d.value) = 'array' then d.value else '[]'::jsonb end) with ordinality as e(item, ord)
  where d.key in ('solutions', 'en.solutions')
  group by d.key
)
update site_documents s
set value = n.value, updated_at = now()
from next_doc n
where s.key = n.key and s.value is distinct from n.value;
