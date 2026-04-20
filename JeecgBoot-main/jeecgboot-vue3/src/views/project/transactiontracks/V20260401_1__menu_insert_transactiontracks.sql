-- 注意：该页面对应的前台目录为views/transactiontracks文件夹下
-- 如果你想更改到其他目录，请修改sql中component字段对应的值


-- 主菜单
INSERT INTO sys_permission(id, parent_id, name, url, component, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_route, is_leaf, keep_alive, hidden, hide_tab, description, status, del_flag, rule_flag, create_by, create_time, update_by, update_time, internal_or_external)
VALUES ('177503475612401', NULL, '交易进度跟踪', '/transactiontracks/transactiontracksList', 'transactiontracks/transactiontracksList', NULL, NULL, 0, NULL, '1', 0.00, 0, NULL, 1, 0, 0, 0, 0, NULL, '1', 0, 0, 'admin', '2026-04-01 17:12:36', NULL, NULL, 0);

-- 新增
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503475612402', '177503475612401', '添加交易进度跟踪', NULL, NULL, 0, NULL, NULL, 2, 'transactiontracks:p_transaction_tracks:add', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:12:36', NULL, NULL, 0, 0, '1', 0);

-- 编辑
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503475612403', '177503475612401', '编辑交易进度跟踪', NULL, NULL, 0, NULL, NULL, 2, 'transactiontracks:p_transaction_tracks:edit', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:12:36', NULL, NULL, 0, 0, '1', 0);

-- 删除
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503475612404', '177503475612401', '删除交易进度跟踪', NULL, NULL, 0, NULL, NULL, 2, 'transactiontracks:p_transaction_tracks:delete', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:12:36', NULL, NULL, 0, 0, '1', 0);

-- 批量删除
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503475612405', '177503475612401', '批量删除交易进度跟踪', NULL, NULL, 0, NULL, NULL, 2, 'transactiontracks:p_transaction_tracks:deleteBatch', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:12:36', NULL, NULL, 0, 0, '1', 0);

-- 导出excel
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503475612406', '177503475612401', '导出excel_交易进度跟踪', NULL, NULL, 0, NULL, NULL, 2, 'transactiontracks:p_transaction_tracks:exportXls', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:12:36', NULL, NULL, 0, 0, '1', 0);

-- 导入excel
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503475612407', '177503475612401', '导入excel_交易进度跟踪', NULL, NULL, 0, NULL, NULL, 2, 'transactiontracks:p_transaction_tracks:importExcel', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:12:36', NULL, NULL, 0, 0, '1', 0);

-- 角色授权（以 admin 角色为例，role_id 可替换）
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503475612608', 'f6817f48af4fb3af11b9e8bf182f618b', '177503475612401', NULL, '2026-04-01 17:12:36', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503475612609', 'f6817f48af4fb3af11b9e8bf182f618b', '177503475612402', NULL, '2026-04-01 17:12:36', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503475612610', 'f6817f48af4fb3af11b9e8bf182f618b', '177503475612403', NULL, '2026-04-01 17:12:36', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503475612611', 'f6817f48af4fb3af11b9e8bf182f618b', '177503475612404', NULL, '2026-04-01 17:12:36', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503475612612', 'f6817f48af4fb3af11b9e8bf182f618b', '177503475612405', NULL, '2026-04-01 17:12:36', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503475612613', 'f6817f48af4fb3af11b9e8bf182f618b', '177503475612406', NULL, '2026-04-01 17:12:36', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503475612614', 'f6817f48af4fb3af11b9e8bf182f618b', '177503475612407', NULL, '2026-04-01 17:12:36', '127.0.0.1');