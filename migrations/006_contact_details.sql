-- Replace the sample contact email and address only where they are still unchanged.
update site_documents
set value = jsonb_set(value, '{contactEmail}', '"Sales@shuyuanim.com"'::jsonb),
    updated_at = now()
where key in ('site', 'en.site')
  and value->>'contactEmail' = 'demo@shuyuanzhizao.example';

update site_documents
set value = jsonb_set(value, '{contactAddress}', '"广东省东莞市塘厦镇东深南路61号佳郡花园11栋2124室"'::jsonb),
    updated_at = now()
where key = 'site'
  and value->>'contactAddress' in (
    '示例地址：广东省东莞市（非正式办公地址）',
    'Sample address: Dongguan, Guangdong (not a real office address)'
  );

update site_documents
set value = jsonb_set(value, '{contactAddress}', '"Room 2124, Building 11, Jiajun Garden, No. 61 Dongshen South Road, Tangxia Town, Dongguan, Guangdong"'::jsonb),
    updated_at = now()
where key = 'en.site'
  and value->>'contactAddress' in (
    '示例地址：广东省东莞市（非正式办公地址）',
    'Sample address: Dongguan, Guangdong (not a real office address)'
  );
