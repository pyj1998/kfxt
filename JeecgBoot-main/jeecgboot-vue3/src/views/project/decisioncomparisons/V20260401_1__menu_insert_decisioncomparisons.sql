-- 注意：该页面对应的前台目录为views/decisioncomparisons文件夹下
-- 如果你想更改到其他目录，请修改sql中component字段对应的值


-- 主菜单
INSERT INTO sys_permission(id, parent_id, name, url, component, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_route, is_leaf, keep_alive, hidden, hide_tab, description, status, del_flag, rule_flag, create_by, create_time, update_by, update_time, internal_or_external)
VALUES ('177503426820601', NULL, '决策对比表', '/decisioncomparisons/decisioncomparisonsList', 'decisioncomparisons/decisioncomparisonsList', NULL, NULL, 0, NULL, '1', 0.00, 0, NULL, 1, 0, 0, 0, 0, NULL, '1', 0, 0, 'admin', '2026-04-01 17:04:28', NULL, NULL, 0);

-- 新增
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503426820602', '177503426820601', '添加决策对比表', NULL, NULL, 0, NULL, NULL, 2, 'decisioncomparisons:p_decision_comparisons:add', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:04:28', NULL, NULL, 0, 0, '1', 0);

-- 编辑
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503426820603', '177503426820601', '编辑决策对比表', NULL, NULL, 0, NULL, NULL, 2, 'decisioncomparisons:p_decision_comparisons:edit', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:04:28', NULL, NULL, 0, 0, '1', 0);

-- 删除
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503426820604', '177503426820601', '删除决策对比表', NULL, NULL, 0, NULL, NULL, 2, 'decisioncomparisons:p_decision_comparisons:delete', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:04:28', NULL, NULL, 0, 0, '1', 0);

-- 批量删除
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503426820605', '177503426820601', '批量删除决策对比表', NULL, NULL, 0, NULL, NULL, 2, 'decisioncomparisons:p_decision_comparisons:deleteBatch', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:04:28', NULL, NULL, 0, 0, '1', 0);

-- 导出excel
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503426820606', '177503426820601', '导出excel_决策对比表', NULL, NULL, 0, NULL, NULL, 2, 'decisioncomparisons:p_decision_comparisons:exportXls', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:04:28', NULL, NULL, 0, 0, '1', 0);

-- 导入excel
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503426820607', '177503426820601', '导入excel_决策对比表', NULL, NULL, 0, NULL, NULL, 2, 'decisioncomparisons:p_decision_comparisons:importExcel', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:04:28', NULL, NULL, 0, 0, '1', 0);

-- 角色授权（以 admin 角色为例，role_id 可替换）
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503426820608', 'f6817f48af4fb3af11b9e8bf182f618b', '177503426820601', NULL, '2026-04-01 17:04:28', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503426820609', 'f6817f48af4fb3af11b9e8bf182f618b', '177503426820602', NULL, '2026-04-01 17:04:28', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503426820610', 'f6817f48af4fb3af11b9e8bf182f618b', '177503426820603', NULL, '2026-04-01 17:04:28', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503426820611', 'f6817f48af4fb3af11b9e8bf182f618b', '177503426820604', NULL, '2026-04-01 17:04:28', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503426820612', 'f6817f48af4fb3af11b9e8bf182f618b', '177503426820605', NULL, '2026-04-01 17:04:28', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503426820613', 'f6817f48af4fb3af11b9e8bf182f618b', '177503426820606', NULL, '2026-04-01 17:04:28', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503426820614', 'f6817f48af4fb3af11b9e8bf182f618b', '177503426820607', NULL, '2026-04-01 17:04:28', '127.0.0.1');