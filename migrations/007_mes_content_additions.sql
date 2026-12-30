-- Add the repair, auxiliary-material, and WMS modules and the chip solution,
-- and refresh the SMT solution and the execution and kanban modules.
-- A field changes only while it still holds the previous default.
-- A new entry is appended only when its slug is absent and the list stays within 20 entries.
-- English rows exist only after a studio save, so they are updated but never inserted.

with patches(slug, field, old_value, new_value) as (
  values
    ('execution', 'summary', '"工位按工艺路线开工、报工、暂停和完工，过程记录随工单保存。"'::jsonb, '"工位按工艺路线开工、过站、报工和完工，过程记录随工单保存。"'::jsonb),
    ('execution', 'body', '"执行模块是班组每天使用的界面。每道工序有明确的进入条件和完成条件。异常停线必须选择原因，复线需要确认，避免产量在口头交接中丢失。"'::jsonb, '"执行模块是班组每天使用的界面。生产资料提前录入，生产时按机型料号自动匹配。每道工序有明确的进入条件和完成条件，未按预设工艺路线作业的产品会被拦截，不能进入下一站。按批次流转的现场，每站扫描流程卡校验工序，产出时生成新的流程卡，批次和数量随卡流转。异常停线必须选择原因，复线需要确认，避免产量在口头交接中丢失。系统实时统计在制数量，按工站列出投入、合格、不良和直通率，数量或质量超限时预警，帮助及时处理不良并完成工单结批。"'::jsonb),
    ('execution', 'capabilities', '["工序开工与报工","在制数量","停线原因","工艺版本锁定"]'::jsonb, '["工序开工与报工","在制数量","停线原因","工艺版本锁定","按机型匹配生产资料","强制过站防跳站","流程卡随站流转","工单结批与超限预警"]'::jsonb),
    ('execution', 'outcomes', '["产量与工序进度同源","班次交接有据可查"]'::jsonb, '["产量与工序进度同源","班次交接有据可查","漏工序、跳工序在当站拦下","各工站进度和直通率随时可查"]'::jsonb),
    ('kanban', 'summary', '"给班组和车间看当班产量、例外和齐套，而不是给参观用的装饰屏。"'::jsonb, '"给班组和车间看工单进度、每小时产出、直通率和例外，而不是给参观用的装饰屏。"'::jsonb),
    ('kanban', 'body', '"看板读取执行数据，按角色裁剪。班组看本线工单和呼叫，车间看跨线例外。指标口径与报工一致，避免看板和报表各说各话。"'::jsonb, '"看板读取执行数据，按角色裁剪。线体看板显示本线工单进度、各工站每小时产出、直通率、不良统计和呼叫。车间大屏汇总当日投入与产出、月度产出趋势和各线工单完工进度，并列出跨线例外。指标口径与报工一致，避免看板和报表各说各话。"'::jsonb),
    ('kanban', 'capabilities', '["产线进度","例外清单","齐套状态","班次对比"]'::jsonb, '["产线进度","例外清单","齐套状态","班次对比","每小时产出","直通率与不良统计","当日投入与产出","月度产出趋势"]'::jsonb),
    ('kanban', 'outcomes', '["当班问题当场看见","口径与执行记录一致"]'::jsonb, '["当班问题当场看见","口径与执行记录一致","工单完工进度一眼可见"]'::jsonb)
),
additions(ord, item) as (
  values
    (1, '{"slug":"repair","code":"M08","name":"维修管理","summary":"不良品自动锁定并转入维修，处理完成、解锁后按指定流程回线。","body":"维修模块接住检测和测试发现的不良品。测试设备把不良信息自动上传，维修员在系统里查看测试结果，定位原因。维修中的序列号处于锁定状态，不能继续生产，维修完成并解锁后，才能按指定流程回到对应产线过站。维修内容、维修位号和更换的物料都记在序列号下，并能查到所换物料的厂家、批次和周期。管理人员可随时查看送修状态和维修及时率，按日、周、月或机型汇总报表，从不良现象中找出制程上的原因。","capabilities":["测试不良自动回传","不良品锁定","解锁后按流程回流","维修位号与换料记录","维修及时率","按周期和机型统计"],"outcomes":["未修好的产品回不到产线","按序列号查清维修经过","反复出现的不良有据可查"]}'::jsonb),
    (2, '{"slug":"auxiliary","code":"M09","name":"辅料管理","summary":"按条码管控锡膏、红胶的回温、搅拌、开封、发料和回收。","body":"锡膏和红胶对存放与使用时间敏感。辅料模块按条码建立台账，出入库执行先进先出，临近有效期时预警。回温、搅拌、开封、发料和回收冷藏按配置的流程进行：没有匹配流程的条码不能操作，回温时长不足不能确认完成，回温未完成不能搅拌，搅拌未完成不能进入下一步。开封后累计暴露时间超限或超时锁定的辅料只能报废，已发出的条码不能重复发料。上线时校验辅料与生产机型是否匹配，未扫码上料则自动停线。系统实时显示回温、搅拌和使用时长，并记录空瓶回收。","capabilities":["辅料台账与先进先出","回温与搅拌时长管控","开封暴露超时锁定","防止重复发料","辅料与机型匹配","回收冷藏与空瓶回收"],"outcomes":["未准备好的辅料上不了线","超时辅料被及时拦下","每个条码的状态随时可查"]}'::jsonb),
    (3, '{"slug":"wms","code":"M10","name":"仓储管理（WMS）","summary":"从物料标签到收发、拣选和盘点，让仓库账实一致、先进先出。","body":"仓储模块管理原料和成品在仓库里的进出。自购物料可由供应商登录系统，按料号打印标签，到货后仓库直接扫码收料上架。客供物料按预设规则解析原盘标签，自动登记物料信息，减少二次打印。仓管用 PDA 扫码收发，仓位实时更新，并可按工单排产核算物料齐套。配合智能亮灯感应货架，按生产周期（D/C）先进先出，用灯光指引拣选。物料临近有效期时预警，超期自动锁定，经人工确认解锁后才能出库。盘点产生的盘盈盘亏差异在系统内过账。","capabilities":["供应商协同打印标签","原盘标签解析","PDA 扫码收发","按工单核算齐套","亮灯拣选与先进先出","有效期预警与超期锁定","仓位实时更新","盘盈盘亏过账"],"outcomes":["找料有指引，发料有先后","超期物料不会误发","库存差异留有记录"]}'::jsonb)
),
current_doc as (
  select key, value from site_documents
  where key = 'products' and jsonb_typeof(value) = 'array'
),
patched as (
  select coalesce(jsonb_agg(
    e.item || coalesce((
      select jsonb_object_agg(p.field, p.new_value) from patches p
      where p.slug = e.item->>'slug' and e.item->p.field = p.old_value
    ), '{}'::jsonb) order by e.ord), '[]'::jsonb) as value
  from current_doc d, jsonb_array_elements(d.value) with ordinality as e(item, ord)
),
missing as (
  select coalesce(jsonb_agg(m.item order by m.ord), '[]'::jsonb) as value
  from (
    select a.ord, a.item from additions a, current_doc d
    where not d.value @> jsonb_build_array(jsonb_build_object('slug', a.item->>'slug'))
    order by a.ord
    limit greatest(0, 20 - coalesce((select jsonb_array_length(value) from current_doc), 0))
  ) m
),
next_doc as (
  select d.key, patched.value || missing.value as value from current_doc d, patched, missing
)
update site_documents s
set value = n.value, updated_at = now()
from next_doc n
where s.key = n.key and s.value is distinct from n.value;

with patches(slug, field, old_value, new_value) as (
  values
    ('smt', 'summary', '"面向贴片线的上料、程序、钢网和炉后检查，强调站位与板面记录。"'::jsonb, '"面向贴片车间的派码、上料、检测和测试，用条码把每一站串成闭环。"'::jsonb),
    ('smt', 'body', '"贴片线换线快，飞达、程序和钢网必须跟工单一致。方案在开工前核对料站和程序版本，SPI 与炉后结果写回同一拼板或序列号。示例方案。"'::jsonb, '"贴片线换型频繁，站位和料盘一多，人工核对容易出错。方案从 PCB 镭雕开始，由系统派发条码并绑定工单与机型。新产品导入或换机型时，先完成首件确认才能开线。上料时扫描站位和料盘，按 BOM 与站位表核对，校验不通过即拦截，上料记录自动推送给 IPQC 复核，复核通过后才能下板。贴片机联机后按站位实时扣料，余量用绿、黄、红三色提示，变黄即可提前接料，物料用尽时拦截进板。SPI 与 AOI 检测数据上传系统，不合格品自动转入维修，处理完成并解锁后才能按指定流程回线。锡膏、红胶的回温和搅拌也纳入管控。过站、检测和维修记录都绑定在同一序列号上，可按工单、机型或物料批次反查。"'::jsonb),
    ('smt', 'pains', '["换线后飞达与程序对不上","钢网版本靠口头确认","炉后不良难回到具体料站"]'::jsonb, '["换线换料靠人工核对，容易上错飞达或料盘","工序靠记忆，漏工序、跳工序到后段才发现","出了问题难从序列号反查到物料批次和工位","维修进度和更换物料缺少记录"]'::jsonb),
    ('smt', 'approach', '["工单锁定程序与钢网","上料扫描料站","检查结果绑定拼板"]'::jsonb, '["PCB 镭雕由系统派码并绑定工单","首件确认后开线，上料经 IPQC 复核","按 BOM 与站位表扫码核料","贴片机联机扣料，余量分色预警","SPI、AOI 数据上传，不良自动转维修","维修解锁后按指定流程回流"]'::jsonb)
),
additions(ord, item) as (
  values
    (1, '{"slug":"chip-test","code":"S09","name":"芯片分选与测试","summary":"面向芯片拆解、分选、测试与老化，用流程卡连接原料批次和成品出货。","body":"芯片经过拆解和分选后，料号与数量都会变化，批次关系需要逐站记清。方案把流程分为物料、生产和成品三段。原料按最小包装生成唯一条码，记录批次、料号、厂家和数量，扫码入库并绑定库位，再对接 ERP 领料单发料，把物料绑定到工单。生产段依次经过拆芯片、分选、回流焊上锡、后段摆盘、芯片测试、芯片老化和 OQC 检查。各站扫描流程卡上料并校验工序，产出时生成新的流程卡，关联工站、数量和批次。分选后转换料号标签，老化数据上传并绑定工单。全部工序完成且 OQC 合格后才能扫码入库，出库时把流程卡关联到出库单。从原料批次到出货记录，可以正向或反向追溯。","pains":["分选转换料号后，成品与原料批次难对应","工序之间靠人工交接，漏站不易发现","老化数据与工单分开存放","出货后难以回查原料厂家和批次"],"approach":["最小包装唯一条码，入库绑定库位","对接 ERP 领料单，发料绑定工单","各工站扫流程卡上料并校验工序","分选后转换料号标签","老化数据上传并绑定工单","全工序完成且 OQC 合格后入库","出库单关联流程卡，支持正反向追溯"]}'::jsonb)
),
current_doc as (
  select key, value from site_documents
  where key = 'solutions' and jsonb_typeof(value) = 'array'
),
patched as (
  select coalesce(jsonb_agg(
    e.item || coalesce((
      select jsonb_object_agg(p.field, p.new_value) from patches p
      where p.slug = e.item->>'slug' and e.item->p.field = p.old_value
    ), '{}'::jsonb) order by e.ord), '[]'::jsonb) as value
  from current_doc d, jsonb_array_elements(d.value) with ordinality as e(item, ord)
),
missing as (
  select coalesce(jsonb_agg(m.item order by m.ord), '[]'::jsonb) as value
  from (
    select a.ord, a.item from additions a, current_doc d
    where not d.value @> jsonb_build_array(jsonb_build_object('slug', a.item->>'slug'))
    order by a.ord
    limit greatest(0, 20 - coalesce((select jsonb_array_length(value) from current_doc), 0))
  ) m
),
next_doc as (
  select d.key, patched.value || missing.value as value from current_doc d, patched, missing
)
update site_documents s
set value = n.value, updated_at = now()
from next_doc n
where s.key = n.key and s.value is distinct from n.value;

with patches(slug, field, old_value, new_value) as (
  values
    ('execution', 'summary', '"Stations start, report, pause, and finish along the process route. The record stays with the work order."'::jsonb, '"Stations start, pass, report, and finish along the process route. The record stays with the work order."'::jsonb),
    ('execution', 'body', '"The execution module is the screen teams use every day. Each operation has a clear entry condition and completion condition. An abnormal stop must record a reason, and a restart needs confirmation, so output is not lost in verbal handover."'::jsonb, '"The execution module is the screen teams use every day. Production data is entered in advance and matched automatically by model part number. Each operation has a clear entry condition and completion condition, and a unit that skips the preset route is blocked from the next station. On lot-based lines, each station scans a traveler card to verify the route and issues a new card for its output, so lot and quantity travel with the card. An abnormal stop must record a reason, and a restart needs confirmation, so output is not lost in verbal handover. WIP is counted in real time, with input, pass, fail, and first-pass yield per station. Alerts fire when quantity or quality limits are exceeded, helping teams clear defects and close work orders on time."'::jsonb),
    ('execution', 'capabilities', '["Start and report operations","WIP quantity","Stop reasons","Locked process version"]'::jsonb, '["Start and report operations","WIP quantity","Stop reasons","Locked process version","Auto-matched production data","Enforced routing, no skipped steps","Traveler cards between stations","Order closure and limit alerts"]'::jsonb),
    ('execution', 'outcomes', '["Output and operation progress share one source","Shift handover has a record"]'::jsonb, '["Output and operation progress share one source","Shift handover has a record","Skipped steps are stopped at the station","Progress and yield per station are always visible"]'::jsonb),
    ('kanban', 'summary', '"Show teams and the workshop the shift output, exceptions, and kit status, not a decorative visitor screen."'::jsonb, '"Show teams and the workshop order progress, hourly output, first-pass yield, and exceptions, not a decorative visitor screen."'::jsonb),
    ('kanban', 'body', '"Boards read execution data and trim it by role. The team sees its own orders and calls. The workshop sees exceptions across lines. Metrics use the same rules as reporting, so boards and reports do not disagree."'::jsonb, '"Boards read execution data and trim it by role. The line board shows work-order progress, hourly output per station, first-pass yield, defect counts, and calls. The workshop screen sums up the day''s input and output, the monthly output trend, and completion across lines, along with cross-line exceptions. Metrics use the same rules as reporting, so boards and reports do not disagree."'::jsonb),
    ('kanban', 'capabilities', '["Line progress","Exception list","Kit status","Shift comparison"]'::jsonb, '["Line progress","Exception list","Kit status","Shift comparison","Hourly output","First-pass yield and defects","Daily input and output","Monthly output trend"]'::jsonb),
    ('kanban', 'outcomes', '["Shift problems are visible immediately","Rules match the execution record"]'::jsonb, '["Shift problems are visible immediately","Rules match the execution record","Work-order completion is clear at a glance"]'::jsonb)
),
additions(ord, item) as (
  values
    (1, '{"slug":"repair","code":"M08","name":"Repair management","summary":"Defective units are locked and sent to repair, then return on an assigned route once fixed and released.","body":"The repair module takes in defects found at inspection and test. Test equipment uploads failures automatically, so technicians can review results and find the cause. A serial number under repair stays locked and cannot continue in production. Only after repair is done and the lock is released can it return to its line on the assigned route. Repair work, component locations, and replaced parts are stored under the serial number, along with the maker, lot, and date code of each replacement. Supervisors can check repair status and on-time repair rates at any time, and review reports by day, week, month, or model to trace symptoms back to the process.","capabilities":["Automatic test-failure upload","Defect lock","Routed return after release","Repair location and parts log","On-time repair rate","Reports by period and model"],"outcomes":["Unrepaired units cannot return to the line","Full repair history by serial number","Recurring defects leave evidence"]}'::jsonb),
    (2, '{"slug":"auxiliary","code":"M09","name":"Auxiliary materials","summary":"Control thawing, mixing, opening, issuing, and return of solder paste and red glue by barcode.","body":"Solder paste and red glue are sensitive to storage and usage time. The module keeps a ledger for each container, enforces first in, first out, and warns before expiry. Thawing, mixing, opening, issuing, and return to cold storage follow a configured flow. A barcode with no matching flow is rejected. Thawing cannot be confirmed early, mixing waits for thawing, and the next step waits for mixing. Material that exceeds its cumulative exposure after opening, or is locked for timeout, can only be scrapped, and an issued barcode cannot be issued again. At the line, the system checks that the material matches the model and stops the line if it was not scanned in. Thaw, mix, and usage times are shown live, and empty-container returns are recorded.","capabilities":["Material ledger with FIFO","Thaw and mix time control","Exposure timeout lock","Duplicate-issue prevention","Material-to-model matching","Cold-storage and empty returns"],"outcomes":["Unready material stays off the line","Over-limit material is stopped in time","Each container''s status is visible"]}'::jsonb),
    (3, '{"slug":"wms","code":"M10","name":"Warehouse (WMS)","summary":"From material labels to receiving, picking, and counting, keep stock accurate and first in, first out.","body":"The warehouse module manages raw materials and finished goods moving in and out of storage. Suppliers can sign in and print labels by part number, so goods are scanned in and put away on arrival. For customer-supplied material, preset rules read the original reel label and register it automatically, cutting down on relabeling. Storekeepers receive and issue by PDA, bins update in real time, and kit availability is checked against the work-order schedule. With smart light-guided sensing racks, stock moves first in, first out by date code and lights guide each pick. The system warns before expiry and locks expired stock until someone confirms its release. Count gains and losses are posted in the system.","capabilities":["Supplier label printing","Original reel label parsing","PDA receiving and issuing","Kit check by work order","Light-guided FIFO picking","Expiry alerts and locks","Real-time bin updates","Count variance posting"],"outcomes":["Picking is guided and follows FIFO","Expired stock is not issued by mistake","Stock variances stay on record"]}'::jsonb)
),
current_doc as (
  select key, value from site_documents
  where key = 'en.products' and jsonb_typeof(value) = 'array'
),
patched as (
  select coalesce(jsonb_agg(
    e.item || coalesce((
      select jsonb_object_agg(p.field, p.new_value) from patches p
      where p.slug = e.item->>'slug' and e.item->p.field = p.old_value
    ), '{}'::jsonb) order by e.ord), '[]'::jsonb) as value
  from current_doc d, jsonb_array_elements(d.value) with ordinality as e(item, ord)
),
missing as (
  select coalesce(jsonb_agg(m.item order by m.ord), '[]'::jsonb) as value
  from (
    select a.ord, a.item from additions a, current_doc d
    where not d.value @> jsonb_build_array(jsonb_build_object('slug', a.item->>'slug'))
    order by a.ord
    limit greatest(0, 20 - coalesce((select jsonb_array_length(value) from current_doc), 0))
  ) m
),
next_doc as (
  select d.key, patched.value || missing.value as value from current_doc d, patched, missing
)
update site_documents s
set value = n.value, updated_at = now()
from next_doc n
where s.key = n.key and s.value is distinct from n.value;

with patches(slug, field, old_value, new_value) as (
  values
    ('smt', 'summary', '"For placement lines covering loading, programs, stencils, and post-reflow checks, with emphasis on feeder stations and board records."'::jsonb, '"For SMT shops, from code assignment and loading to inspection and test, with one barcode linking every station."'::jsonb),
    ('smt', 'body', '"Placement lines change over quickly. Feeders, programs, and stencils must match the work order. The solution checks the feeder setup and program version before start, then writes SPI and post-reflow results back to the same panel or serial number. Sample solution."'::jsonb, '"SMT lines change over often, and manual checks slip when feeders and reels multiply. The solution starts at PCB laser marking, where the system assigns a barcode and binds it to the work order and model. A new product or a model change needs first-article approval before the line opens. At loading, operators scan the feeder slot and reel, and the system checks them against the BOM and feeder table. A mismatch is blocked. Loading records go to IPQC automatically, and boards are released only after IPQC approval. With placement machines connected, stock is deducted per slot in real time. Remaining stock shows in green, yellow, and red: yellow allows splicing ahead of time, and an empty slot stops boards from entering. SPI and AOI results are uploaded, and failed boards move to repair automatically. They return along the assigned route only after repair is done and the lock is released. Solder paste and red glue thawing and mixing are controlled too. Station, inspection, and repair records share one serial number and can be traced by work order, model, or material lot."'::jsonb),
    ('smt', 'pains', '["Feeders and programs no longer match after changeover","Stencil versions are confirmed by word of mouth","Post-reflow defects are hard to trace to a feeder station"]'::jsonb, '["Manual checks at changeover let the wrong feeder or reel through","Routes rely on memory, so skipped steps surface late","A serial number is hard to trace to its lot and station","Repair progress and replaced parts go unrecorded"]'::jsonb),
    ('smt', 'approach', '["Work order locks the program and stencil","Loading scans the feeder station","Inspection results bind to the panel"]'::jsonb, '["System-assigned PCB laser codes bound to the work order","First-article approval and IPQC loading review","Scan-based checks against the BOM and feeder table","Live stock deduction with color-coded low-stock alerts","SPI and AOI upload, with failures sent to repair","Repaired boards return on an assigned route after release"]'::jsonb)
),
additions(ord, item) as (
  values
    (1, '{"slug":"chip-test","code":"S09","name":"Chip sorting and test","summary":"For chip removal, sorting, testing, and burn-in, with traveler cards linking raw lots to shipments.","body":"Part numbers and quantities change as chips are removed and sorted, so lot links must be recorded at every station. The solution splits the flow into material, production, and finished-goods stages. Each smallest pack of incoming material gets a unique barcode with lot, part number, maker, and quantity. Packs are scanned into a bin, then issued against ERP requisitions and bound to a work order. Production runs through chip removal, sorting, reflow re-tinning, tray loading, chip testing, burn-in, and OQC. Each station scans the traveler card to load and verify the route, then issues a new card for its output with station, quantity, and lot. Sorting converts the part-number label, and burn-in data is uploaded and bound to the work order. Finished goods can be scanned into stock only when every step is done and OQC has passed, and shipping links each card to the outbound order. The chain from raw lot to shipment can be traced in both directions.","pains":["Finished lots are hard to match to raw lots after re-labeling","Manual handoffs between steps hide skipped stations","Burn-in data is kept apart from the work order","The maker and lot are hard to find after shipment"],"approach":["Unique barcode per smallest pack, bound to a bin","Issue against ERP requisitions and bind to work orders","Scan traveler cards to load and verify each step","Convert part-number labels after sorting","Upload burn-in data and bind it to the work order","Stock in only after all steps and OQC pass","Link shipments to traveler cards for two-way tracing"]}'::jsonb)
),
current_doc as (
  select key, value from site_documents
  where key = 'en.solutions' and jsonb_typeof(value) = 'array'
),
patched as (
  select coalesce(jsonb_agg(
    e.item || coalesce((
      select jsonb_object_agg(p.field, p.new_value) from patches p
      where p.slug = e.item->>'slug' and e.item->p.field = p.old_value
    ), '{}'::jsonb) order by e.ord), '[]'::jsonb) as value
  from current_doc d, jsonb_array_elements(d.value) with ordinality as e(item, ord)
),
missing as (
  select coalesce(jsonb_agg(m.item order by m.ord), '[]'::jsonb) as value
  from (
    select a.ord, a.item from additions a, current_doc d
    where not d.value @> jsonb_build_array(jsonb_build_object('slug', a.item->>'slug'))
    order by a.ord
    limit greatest(0, 20 - coalesce((select jsonb_array_length(value) from current_doc), 0))
  ) m
),
next_doc as (
  select d.key, patched.value || missing.value as value from current_doc d, patched, missing
)
update site_documents s
set value = n.value, updated_at = now()
from next_doc n
where s.key = n.key and s.value is distinct from n.value;
