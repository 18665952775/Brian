-- Group products under five top-level systems.
-- Systems are inserted at the front only when their slug is absent.
-- Existing entries without a parent are assigned to a system (MES by default); their content is untouched.
-- A single source module is folded into its system. Fields edited in the studio carry over to the system,
-- and a renamed source module stays visible as its own child page.
-- English rows exist only after a studio save, so they are updated but never inserted.

with systems(ord, item, source) as (
  values
    (1, '{"slug":"mes","code":"P01","name":"MES（制造执行系统）","summary":"以工单和条码为主线，管住从计划排程、生产执行到质量追溯的全过程。","body":"MES 把计划落到每一张工单和每一道工序。生产资料提前录入，生产时按机型料号自动匹配；上料工序按 BOM 扫码核料，未按工艺路线作业的产品不能进入下一站。系统实时统计在制数量，检测发现的不良品转入维修，处理完成后再按流程回线。过站、检测和维修记录都绑定在条码上，可按工单、机型或物料批次反查，看板同步呈现产能、直通率和主要不良。各功能模块读写同一套工单与批次数据，可以按产线分期上线。","capabilities":["生产资料自动匹配","上料扫码防错","强制过站管控","在制统计与工单结批","条码全程追溯","实时生产看板"],"outcomes":["错料和跳站在当站拦下","工单进度随时可查","质量问题能回到批次与工序"]}'::jsonb, null::jsonb),
    (2, '{"slug":"iwms","code":"P02","name":"IWMS（智能仓储）","summary":"从物料标签到收发、拣选和盘点，让仓库账实一致、先进先出。","body":"IWMS 管理原料和成品在仓库里的进出。自购物料可由供应商登录系统，按料号打印标签，到货后仓库直接扫码收料上架。客供物料按预设规则解析原盘标签，自动登记物料信息，减少二次打印。仓管用 PDA 扫码收发，仓位实时更新，并可按工单排产核算物料齐套。配合智能亮灯感应货架，按生产周期（D/C）先进先出，用灯光指引拣选。物料临近有效期时预警，超期自动锁定，经人工确认解锁后才能出库。盘点产生的盘盈盘亏差异在系统内过账。","capabilities":["供应商协同打印标签","原盘标签解析","PDA 扫码收发","按工单核算齐套","亮灯拣选与先进先出","有效期预警与超期锁定","仓位实时更新","盘盈盘亏过账"],"outcomes":["找料有指引，发料有先后","超期物料不会误发","库存差异留有记录"]}'::jsonb, '{"slug":"wms","code":"M10","name":"仓储管理（WMS）","summary":"从物料标签到收发、拣选和盘点，让仓库账实一致、先进先出。","body":"仓储模块管理原料和成品在仓库里的进出。自购物料可由供应商登录系统，按料号打印标签，到货后仓库直接扫码收料上架。客供物料按预设规则解析原盘标签，自动登记物料信息，减少二次打印。仓管用 PDA 扫码收发，仓位实时更新，并可按工单排产核算物料齐套。配合智能亮灯感应货架，按生产周期（D/C）先进先出，用灯光指引拣选。物料临近有效期时预警，超期自动锁定，经人工确认解锁后才能出库。盘点产生的盘盈盘亏差异在系统内过账。","capabilities":["供应商协同打印标签","原盘标签解析","PDA 扫码收发","按工单核算齐套","亮灯拣选与先进先出","有效期预警与超期锁定","仓位实时更新","盘盈盘亏过账"],"outcomes":["找料有指引，发料有先后","超期物料不会误发","库存差异留有记录"]}'::jsonb),
    (3, '{"slug":"ems","code":"P03","name":"EMS（设备管理系统）","summary":"记录设备状态、停机和呼叫，让班组在同一块看板上响应。","body":"EMS 先解决设备状态是否可信：运行、待料、故障、保养。安灯呼叫进入班组待办，处理时长可统计。与 IOT 数采配合时，状态可由设备信号更新。","capabilities":["设备状态","停机代码","安灯呼叫","保养到期提示"],"outcomes":["停机原因可归类","响应过程留在系统里"]}'::jsonb, '{"slug":"equipment","code":"M05","name":"设备与安灯","summary":"记录设备状态、停机和呼叫，让班组在同一块看板上响应。","body":"设备模块先解决状态是否可信：运行、待料、故障、保养。安灯呼叫进入班组待办，处理时长可统计。与采集模块配合时，状态可由设备信号更新。","capabilities":["设备状态","停机代码","安灯呼叫","保养到期提示"],"outcomes":["停机原因可归类","响应过程留在系统里"]}'::jsonb),
    (4, '{"slug":"esop","code":"P04","name":"ESOP（电子作业指导系统）","summary":"把作业指导书集中管理，按产品和工序显示在工位屏幕上。","body":"ESOP 用电子文件替代工位上的纸质作业指导书。工艺人员统一维护文件和版本，发布后下发到对应工位。换线或切换工单时，工位屏幕按产品和工序调出相应的作业指导，操作员看到的是当前有效的版本。文件更新后由系统统一替换，减少逐站更换纸质文件的工作。","capabilities":["作业指导集中管理","版本与发布管理","按产品工序匹配","工位屏幕显示"],"outcomes":["工位使用当前有效版本","换线时少找文件"]}'::jsonb, null::jsonb),
    (5, '{"slug":"iot","code":"P05","name":"IOT（物联网数采系统）","summary":"连接生产设备、检测设备和条码终端，把现场数据自动送入系统。","body":"IOT 负责现场数据的自动采集与传递。贴片机联机后回传物料消耗，SPI、AOI 和测试设备上传检测结果，老化数据上传后绑定工单，条码终端完成扫码采集。系统同时与 ERP 等上游系统对接，同步领料单等单据，并划清数据边界：哪些字段以上游系统为准，哪些以现场采集为准。接口失败进入待处理队列，不静默丢数。","capabilities":["条码采集","设备接口","贴片机联机扣料","检测与测试数据上传","上游单据同步","失败重试队列"],"outcomes":["关键数据只录一次","接口异常可见"]}'::jsonb, '{"slug":"integration","code":"M06","name":"采集与集成","summary":"对接条码、检测设备和上游系统，减少手工转录。","body":"集成模块定义清楚的数据边界：哪些字段以 ERP 或计划系统为准，哪些以现场采集为准。接口失败进入待处理队列，不静默丢数。","capabilities":["条码采集","设备接口","上游单据同步","失败重试队列"],"outcomes":["关键数据只录一次","接口异常可见"]}'::jsonb)
),
current_doc as (
  select key, value from site_documents
  where key = 'products' and jsonb_typeof(value) = 'array'
),
existing as (
  select e.item, e.ord from current_doc d, jsonb_array_elements(d.value) with ordinality as e(item, ord)
),
added as (
  select s.ord, s.item || coalesce((
    select jsonb_object_agg(f.key, f.value)
    from jsonb_each(x.item) f
    where f.key in ('summary', 'body', 'capabilities', 'outcomes')
      and f.value is distinct from s.source->f.key
      and x.item->'name' = s.source->'name'
  ), '{}'::jsonb) as item
  from systems s
  left join existing x on x.item->>'slug' = s.source->>'slug'
  where not exists (select 1 from existing y where y.item->>'slug' = s.item->>'slug')
),
grouped as (
  select x.ord,
    case
      when x.item ? 'parent' or exists (select 1 from systems s where s.item->>'slug' = x.item->>'slug') then x.item
      when s.item is not null and x.item->'name' = s.source->'name'
        then x.item || jsonb_build_object('parent', s.item->>'slug', 'merged', true)
      when s.item is not null then x.item || jsonb_build_object('parent', s.item->>'slug')
      else x.item || '{"parent":"mes"}'::jsonb
    end as item
  from existing x
  left join systems s on s.source->>'slug' = x.item->>'slug'
),
next_doc as (
  select d.key, (select jsonb_agg(u.item order by u.grp, u.ord) from (
    select 0 as grp, ord, item from added
    union all
    select 1, ord, item from grouped
  ) u) as value
  from current_doc d
)
update site_documents t
set value = n.value, updated_at = now()
from next_doc n
where t.key = n.key and t.value is distinct from n.value;

update site_documents
set value = jsonb_set(value, '{headline}', '"五套系统，覆盖生产、仓储、设备、作业指导与数据采集。"'::jsonb), updated_at = now()
where key = 'productsIntro' and value->'headline' = '"按制造执行的实际分工拆开，再在工单上合拢。"'::jsonb;

update site_documents
set value = jsonb_set(value, '{lead}', '"各系统可以分期上线。MES 以工单为主线，仓储、设备、作业指导和数据采集围绕同一套工单与批次数据协同。"'::jsonb), updated_at = now()
where key = 'productsIntro' and value->'lead' = '"模块可以分期上线。每一块都读写同一套工单与批次数据，避免再做一次系统间对账。"'::jsonb;

with systems(ord, item, source) as (
  values
    (1, '{"slug":"mes","code":"P01","name":"MES (Manufacturing Execution)","summary":"Run the full process from scheduling and execution to quality traceability, led by work orders and barcodes.","body":"MES carries the plan into every work order and operation. Production data is entered in advance and matched automatically by model part number. Loading steps check material against the BOM by scan, and a unit that skips the route cannot enter the next station. WIP is counted in real time, and defects found at inspection go to repair before returning on an assigned route. Station, inspection, and repair records share one barcode and can be traced by work order, model, or material lot, while boards show output, first-pass yield, and top defects. Every module reads and writes the same order and lot data and can go live line by line.","capabilities":["Auto-matched production data","Scan-based loading checks","Enforced routing","WIP tracking and order closure","End-to-end barcode tracing","Real-time production boards"],"outcomes":["Wrong material and skipped steps stop at the station","Work-order progress is always visible","Quality issues trace back to lot and operation"]}'::jsonb, null::jsonb),
    (2, '{"slug":"iwms","code":"P02","name":"IWMS (Intelligent Warehousing)","summary":"From material labels to receiving, picking, and counting, keep stock accurate and first in, first out.","body":"IWMS manages raw materials and finished goods moving in and out of storage. Suppliers can sign in and print labels by part number, so goods are scanned in and put away on arrival. For customer-supplied material, preset rules read the original reel label and register it automatically, cutting down on relabeling. Storekeepers receive and issue by PDA, bins update in real time, and kit availability is checked against the work-order schedule. With smart light-guided sensing racks, stock moves first in, first out by date code and lights guide each pick. The system warns before expiry and locks expired stock until someone confirms its release. Count gains and losses are posted in the system.","capabilities":["Supplier label printing","Original reel label parsing","PDA receiving and issuing","Kit check by work order","Light-guided FIFO picking","Expiry alerts and locks","Real-time bin updates","Count variance posting"],"outcomes":["Picking is guided and follows FIFO","Expired stock is not issued by mistake","Stock variances stay on record"]}'::jsonb, '{"slug":"wms","code":"M10","name":"Warehouse (WMS)","summary":"From material labels to receiving, picking, and counting, keep stock accurate and first in, first out.","body":"The warehouse module manages raw materials and finished goods moving in and out of storage. Suppliers can sign in and print labels by part number, so goods are scanned in and put away on arrival. For customer-supplied material, preset rules read the original reel label and register it automatically, cutting down on relabeling. Storekeepers receive and issue by PDA, bins update in real time, and kit availability is checked against the work-order schedule. With smart light-guided sensing racks, stock moves first in, first out by date code and lights guide each pick. The system warns before expiry and locks expired stock until someone confirms its release. Count gains and losses are posted in the system.","capabilities":["Supplier label printing","Original reel label parsing","PDA receiving and issuing","Kit check by work order","Light-guided FIFO picking","Expiry alerts and locks","Real-time bin updates","Count variance posting"],"outcomes":["Picking is guided and follows FIFO","Expired stock is not issued by mistake","Stock variances stay on record"]}'::jsonb),
    (3, '{"slug":"ems","code":"P03","name":"EMS (Equipment Management)","summary":"Record equipment status, downtime, and calls so the team responds on one board.","body":"EMS first makes equipment status trustworthy: running, waiting for material, fault, or maintenance. Andon calls enter the team queue, and response time can be counted. With IOT data collection in place, status can update from equipment signals.","capabilities":["Equipment status","Downtime codes","Andon calls","Maintenance due alerts"],"outcomes":["Stop reasons can be grouped","The response stays in the system"]}'::jsonb, '{"slug":"equipment","code":"M05","name":"Equipment and andon","summary":"Record equipment status, downtime, and calls so the team responds on one board.","body":"The equipment module first makes status trustworthy: running, waiting for material, fault, or maintenance. Andon calls enter the team queue, and response time can be counted. With collection in place, status can update from equipment signals.","capabilities":["Equipment status","Downtime codes","Andon calls","Maintenance due alerts"],"outcomes":["Stop reasons can be grouped","The response stays in the system"]}'::jsonb),
    (4, '{"slug":"esop","code":"P04","name":"ESOP (Electronic Work Instructions)","summary":"Manage work instructions in one place and show them on station screens by product and operation.","body":"ESOP replaces paper work instructions at the station with electronic files. Process engineers maintain files and versions centrally and release them to the right stations. At changeover or when the work order switches, the station screen opens the instructions for that product and operation, so operators see the current version. Updates are replaced from one place, which saves swapping paper station by station.","capabilities":["Central instruction library","Version and release control","Match by product and operation","Station screen display"],"outcomes":["Stations use the current version","Less searching for files at changeover"]}'::jsonb, null::jsonb),
    (5, '{"slug":"iot","code":"P05","name":"IOT (IoT Data Collection)","summary":"Connect production equipment, inspection equipment, and barcode terminals so shop-floor data flows in automatically.","body":"IOT collects and delivers shop-floor data automatically. Connected placement machines report material usage, SPI, AOI, and test equipment upload results, burn-in data is bound to the work order, and barcode terminals handle scanning. The system also syncs documents such as material requisitions with ERP and other upstream systems, with a clear boundary on which fields follow upstream and which follow shop-floor collection. A failed interface enters a retry queue instead of dropping data silently.","capabilities":["Barcode collection","Equipment interfaces","Live usage from placement machines","Inspection and test data upload","Upstream document sync","Failure retry queue"],"outcomes":["Key data is entered once","Interface exceptions stay visible"]}'::jsonb, '{"slug":"integration","code":"M06","name":"Collection and integration","summary":"Connect barcodes, inspection equipment, and upstream systems to reduce manual transcription.","body":"The integration module sets a clear data boundary: which fields follow ERP or planning, and which follow shop-floor collection. A failed interface enters a retry queue instead of dropping data silently.","capabilities":["Barcode collection","Equipment interfaces","Upstream document sync","Failure retry queue"],"outcomes":["Key data is entered once","Interface exceptions stay visible"]}'::jsonb)
),
current_doc as (
  select key, value from site_documents
  where key = 'en.products' and jsonb_typeof(value) = 'array'
),
existing as (
  select e.item, e.ord from current_doc d, jsonb_array_elements(d.value) with ordinality as e(item, ord)
),
added as (
  select s.ord, s.item || coalesce((
    select jsonb_object_agg(f.key, f.value)
    from jsonb_each(x.item) f
    where f.key in ('summary', 'body', 'capabilities', 'outcomes')
      and f.value is distinct from s.source->f.key
      and x.item->'name' = s.source->'name'
  ), '{}'::jsonb) as item
  from systems s
  left join existing x on x.item->>'slug' = s.source->>'slug'
  where not exists (select 1 from existing y where y.item->>'slug' = s.item->>'slug')
),
grouped as (
  select x.ord,
    case
      when x.item ? 'parent' or exists (select 1 from systems s where s.item->>'slug' = x.item->>'slug') then x.item
      when s.item is not null and x.item->'name' = s.source->'name'
        then x.item || jsonb_build_object('parent', s.item->>'slug', 'merged', true)
      when s.item is not null then x.item || jsonb_build_object('parent', s.item->>'slug')
      else x.item || '{"parent":"mes"}'::jsonb
    end as item
  from existing x
  left join systems s on s.source->>'slug' = x.item->>'slug'
),
next_doc as (
  select d.key, (select jsonb_agg(u.item order by u.grp, u.ord) from (
    select 0 as grp, ord, item from added
    union all
    select 1, ord, item from grouped
  ) u) as value
  from current_doc d
)
update site_documents t
set value = n.value, updated_at = now()
from next_doc n
where t.key = n.key and t.value is distinct from n.value;

update site_documents
set value = jsonb_set(value, '{headline}', '"Five systems for production, warehousing, equipment, work instructions, and data collection."'::jsonb), updated_at = now()
where key = 'en.productsIntro' and value->'headline' = '"Split the work the way execution is actually done, then bring it back to the work order."'::jsonb;

update site_documents
set value = jsonb_set(value, '{lead}', '"Systems can go live in stages. MES follows the work order, while warehousing, equipment, work instructions, and data collection share the same order and lot data."'::jsonb), updated_at = now()
where key = 'en.productsIntro' and value->'lead' = '"Modules can go live in stages. Each one reads and writes the same work-order and lot data, so teams do not reconcile systems a second time."'::jsonb;
