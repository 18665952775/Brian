update site_documents
set value = '[{"slug":"logistics","code":"S08","name":"物流","summary":"面向原料入库、备料和成品出库，强调批次位置与工单去向。","body":"制造物流要回答物料在哪个库位、发给了哪张工单、成品何时出库。方案把收货、上架、备料和出库做成可回查的动作。示例方案。","pains":["库位与账面不一致","备料找不到对应工单","出库批次靠事后补记"],"approach":["收货绑定批次","备料指向工单","出库扫描成品批次"]}]'::jsonb || value,
    updated_at = now()
where key = 'solutions'
  and not value @> '[{"slug":"logistics"}]'::jsonb;

update site_documents
set value = '[{"slug":"power-bank","code":"S07","name":"移动电源","summary":"面向电芯分选、组装、老化和包装，强调电芯批次与成品序列。","body":"移动电源要把电芯批次、保护板和老化结果收在同一成品序列下。未完成老化或检验的成品不得进入包装。示例方案。","pains":["电芯批次与成品对不上","老化结果事后补记","包装前漏检难拦截"],"approach":["电芯批次绑定工单","老化结果写入序列号","包装前放行检查"]}]'::jsonb || value,
    updated_at = now()
where key = 'solutions'
  and not value @> '[{"slug":"power-bank"}]'::jsonb;

update site_documents
set value = '[{"slug":"smt","code":"S06","name":"SMT贴片","summary":"面向贴片线的上料、程序、钢网和炉后检查，强调站位与板面记录。","body":"贴片线换线快，飞达、程序和钢网必须跟工单一致。方案在开工前核对料站和程序版本，SPI 与炉后结果写回同一拼板或序列号。示例方案。","pains":["换线后飞达与程序对不上","钢网版本靠口头确认","炉后不良难回到具体料站"],"approach":["工单锁定程序与钢网","上料扫描料站","检查结果绑定拼板"]}]'::jsonb || value,
    updated_at = now()
where key = 'solutions'
  and not value @> '[{"slug":"smt"}]'::jsonb;
