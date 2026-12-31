-- Align the SMT solution copy with the placement-line scene: rows of machines,
-- feeders and reels, and operators at the machine terminals.
-- A field changes only while it still holds the previous default, so studio edits are kept.
-- English rows exist only after a studio save, so they are updated but never inserted.

with patches(doc_key, field, old_value, new_value) as (
  values
    ('solutions', 'summary', '"面向贴片车间的派码、上料、检测和测试，用条码把每一站串成闭环。"'::jsonb, '"面向成排贴片机的上料核料、联机扣料和条码过站，换线时飞达与料盘按工单对齐。"'::jsonb),
    ('solutions', 'body', '"贴片线换型频繁，站位和料盘一多，人工核对容易出错。方案从 PCB 镭雕开始，由系统派发条码并绑定工单与机型。新产品导入或换机型时，先完成首件确认才能开线。上料时扫描站位和料盘，按 BOM 与站位表核对，校验不通过即拦截，上料记录自动推送给 IPQC 复核，复核通过后才能下板。贴片机联机后按站位实时扣料，余量用绿、黄、红三色提示，变黄即可提前接料，物料用尽时拦截进板。SPI 与 AOI 检测数据上传系统，不合格品自动转入维修，处理完成并解锁后才能按指定流程回线。锡膏、红胶的回温和搅拌也纳入管控。过站、检测和维修记录都绑定在同一序列号上，可按工单、机型或物料批次反查。"'::jsonb, '"贴片车间里是成排的贴片机，机台前装着飞达和成盘物料，操作员在机台终端前作业。换线、换料时站位一多，人工核对容易上错料。方案从 PCB 镭雕开始，由系统派发条码并绑定工单与机型。新产品导入或换机型时，先完成首件确认才能开线。操作员按系统料站表，扫描站位和料盘，按 BOM 与站位表核对，校验不通过即拦截；上料记录自动推送给 IPQC 复核，复核通过后才能下板。贴片机联机后按站位实时扣料，余量用绿、黄、红三色提示，变黄即可提前接料，物料用尽时拦截进板。SPI 检测锡膏印刷质量，AOI 检查贴装外观，检测数据上传系统，不合格品自动转入维修，处理完成并解锁后才能按指定流程回线。锡膏、红胶的回温和搅拌也纳入管控。过站、检测和维修记录都绑定在同一序列号上，可按工单、机型或物料批次反查。"'::jsonb),
    ('solutions', 'pains', '["换线换料靠人工核对，容易上错飞达或料盘","工序靠记忆，漏工序、跳工序到后段才发现","出了问题难从序列号反查到物料批次和工位","维修进度和更换物料缺少记录"]'::jsonb, '["成排机台换线换料靠人工核对，容易上错飞达或料盘","工序靠记忆，漏工序、跳工序到后段才发现","出了问题难从序列号反查到物料批次和工位","维修进度和更换物料缺少记录"]'::jsonb),
    ('solutions', 'approach', '["PCB 镭雕由系统派码并绑定工单","首件确认后开线，上料经 IPQC 复核","按 BOM 与站位表扫码核料","贴片机联机扣料，余量分色预警","SPI、AOI 数据上传，不良自动转维修","维修解锁后按指定流程回流"]'::jsonb, '["PCB 镭雕由系统派码并绑定工单","首件确认后开线，上料经 IPQC 复核","按 BOM 与站位表在机台前扫码核料","贴片机联机扣料，余量分色预警","SPI、AOI 数据上传，不良自动转维修","维修解锁后按指定流程回流"]'::jsonb),
    ('en.solutions', 'summary', '"For SMT shops, from code assignment and loading to inspection and test, with one barcode linking every station."'::jsonb, '"For rows of SMT placement machines: feeder loading checks, live stock deduction, and barcode station control."'::jsonb),
    ('en.solutions', 'body', '"SMT lines change over often, and manual checks slip when feeders and reels multiply. The solution starts at PCB laser marking, where the system assigns a barcode and binds it to the work order and model. A new product or a model change needs first-article approval before the line opens. At loading, operators scan the feeder slot and reel, and the system checks them against the BOM and feeder table. A mismatch is blocked. Loading records go to IPQC automatically, and boards are released only after IPQC approval. With placement machines connected, stock is deducted per slot in real time. Remaining stock shows in green, yellow, and red: yellow allows splicing ahead of time, and an empty slot stops boards from entering. SPI and AOI results are uploaded, and failed boards move to repair automatically. They return along the assigned route only after repair is done and the lock is released. Solder paste and red glue thawing and mixing are controlled too. Station, inspection, and repair records share one serial number and can be traced by work order, model, or material lot."'::jsonb, '"The SMT shop runs a row of placement machines. Feeders and component reels sit along each machine, and operators work at the machine terminals. Changeovers are frequent, and manual checks slip when slots and reels multiply. The solution starts at PCB laser marking, where the system assigns a barcode and binds it to the work order and model. A new product or a model change needs first-article approval before the line opens. Operators follow the system feeder table and scan each slot and reel against the BOM. A mismatch is blocked. Loading records go to IPQC automatically, and boards are released only after IPQC approval. With placement machines connected, stock is deducted per slot in real time. Remaining stock shows in green, yellow, and red: yellow allows splicing ahead of time, and an empty slot stops boards from entering. SPI checks solder-paste print quality and AOI checks placement appearance; both upload results, and failed boards move to repair automatically. They return along the assigned route only after repair is done and the lock is released. Solder paste and red glue thawing and mixing are controlled too. Station, inspection, and repair records share one serial number and can be traced by work order, model, or material lot."'::jsonb),
    ('en.solutions', 'pains', '["Manual checks at changeover let the wrong feeder or reel through","Routes rely on memory, so skipped steps surface late","A serial number is hard to trace to its lot and station","Repair progress and replaced parts go unrecorded"]'::jsonb, '["Manual checks on a row of machines let the wrong feeder or reel through","Routes rely on memory, so skipped steps surface late","A serial number is hard to trace to its lot and station","Repair progress and replaced parts go unrecorded"]'::jsonb),
    ('en.solutions', 'approach', '["System-assigned PCB laser codes bound to the work order","First-article approval and IPQC loading review","Scan-based checks against the BOM and feeder table","Live stock deduction with color-coded low-stock alerts","SPI and AOI upload, with failures sent to repair","Repaired boards return on an assigned route after release"]'::jsonb, '["System-assigned PCB laser codes bound to the work order","First-article approval and IPQC loading review","Scan slots and reels at the machine against the BOM","Live stock deduction with color-coded low-stock alerts","SPI and AOI upload, with failures sent to repair","Repaired boards return on an assigned route after release"]'::jsonb)
),
next_doc as (
  select d.key, jsonb_agg(
    case when e.item->>'slug' = 'smt' then e.item || coalesce((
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
