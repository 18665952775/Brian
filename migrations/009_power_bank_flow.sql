-- Align the power bank solution copy with its assembly and battery pack flows.
-- A field changes only while it still holds the previous default, so studio edits are kept.
-- English rows exist only after a studio save, so they are updated but never inserted.

with patches(doc_key, field, old_value, new_value) as (
  values
    ('solutions', 'summary', '"面向电芯分选、组装、老化和包装，强调电芯批次与成品序列。"'::jsonb, '"面向移动电源的组装、测试、包装和出入库，按工序管控过站、维修与回流。"'::jsonb),
    ('solutions', 'body', '"移动电源要把电芯批次、保护板和老化结果收在同一成品序列下。未完成老化或检验的成品不得进入包装。示例方案。"'::jsonb, '"移动电源的生产工序多，测试和检测环节密集。方案把组装、测试和包装串成一条工艺路线：从主板测试、保护板测试开始，经过激光点焊与焊后检测、螺丝锁付、电池成组绑定和脉冲点焊，完成半成品测试后入壳并绑定成品 SN 号，再依次进行老化测试、漏液检测、成品测试、客户数据上传和尺寸检测，最后经包装入箱、FQC 质检，扫码入库和出库。各工序按路线依次执行，设有维修去向的工序在发现不良时转入对应维修，修好后返回指定工序；老化测试、漏液检测、成品测试和尺寸检测的不良品，维修后回到半成品测试重新验证。电池成组另有独立流程，覆盖保护板测试、成组绑定、激光点焊、焊后检测、极耳整形和电池组尺寸检测。"'::jsonb),
    ('solutions', 'pains', '["电芯批次与成品对不上","老化结果事后补记","包装前漏检难拦截"]'::jsonb, '["测试和检测工序多，漏站、跳站不易发现","电池组与成品 SN 号对应不清","不良品维修后回到哪一站缺少统一规定","成品入库、出库记录分散"]'::jsonb),
    ('solutions', 'approach', '["电芯批次绑定工单","老化结果写入序列号","包装前放行检查"]'::jsonb, '["按工艺路线逐站执行","电池成组绑定与成品 SN 号绑定","不良品转入对应维修工序","维修后按指定工序回流","客户数据上传纳入流程","FQC 质检后扫码入库、出库"]'::jsonb),
    ('en.solutions', 'summary', '"For cell sorting, assembly, aging, and packing, with emphasis on cell lots and finished serials."'::jsonb, '"For power bank assembly, testing, packing, and warehousing, with routing, repair, and rework controlled step by step."'::jsonb),
    ('en.solutions', 'body', '"A power bank needs the cell lot, protection board, and aging result under one finished serial. A unit that has not finished aging or inspection cannot enter packing. Sample solution."'::jsonb, '"Power bank production has many steps, with frequent tests and inspections. The solution links assembly, testing, and packing into one route. It starts with main board and protection board tests, then moves through laser welding and post-weld inspection, screw fastening, battery pack binding, and pulse welding. After the semi-finished test, the pack goes into its housing and is bound to a finished-unit serial number. Aging, leak inspection, finished-unit testing, customer data upload, and dimension inspection follow, then carton packing, FQC inspection, and scan-based stock-in and stock-out. Steps run in route order. Where a step has a repair path, a failed unit goes to that repair and returns to an assigned step. Units that fail aging, leak inspection, finished-unit testing, or dimension inspection go back to the semi-finished test after repair to be verified again. A separate battery pack assembly flow covers the protection board test, pack binding, laser welding, post-weld inspection, tab forming, and pack dimension inspection."'::jsonb),
    ('en.solutions', 'pains', '["Cell lots do not match finished units","Aging results are written up afterwards","Missed checks are hard to stop before packing"]'::jsonb, '["With many tests and inspections, skipped steps are hard to spot","The link between battery pack and finished serial number is unclear","No shared rule for where a repaired unit rejoins the line","Stock-in and stock-out records are scattered"]'::jsonb),
    ('en.solutions', 'approach', '["Bind cell lots to the work order","Write aging results to the serial number","Release check before packing"]'::jsonb, '["Run every step in route order","Bind battery packs and finished-unit serial numbers","Send failed units to the matching repair step","Return repaired units to an assigned step","Include customer data upload in the route","Scan into and out of stock after FQC inspection"]'::jsonb)
),
next_doc as (
  select d.key, jsonb_agg(
    case when e.item->>'slug' = 'power-bank' then e.item || coalesce((
      select jsonb_object_agg(p.field, p.new_value) from patches p
      where p.doc_key = d.key and e.item->p.field = p.old_value
    ), '{}'::jsonb) else e.item end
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
