-- 注意：该页面对应的前台目录为views/recommendationlogs文件夹下
-- 如果你想更改到其他目录，请修改sql中component字段对应的值


-- 主菜单
INSERT INTO sys_permission(id, parent_id, name, url, component, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_route, is_leaf, keep_alive, hidden, hide_tab, description, status, del_flag, rule_flag, create_by, create_time, update_by, update_time, internal_or_external)
VALUES ('177503425411201', NULL, '系统推荐记录表', '/recommendationlogs/recommendationlogsList', 'recommendationlogs/recommendationlogsList', NULL, NULL, 0, NULL, '1', 0.00, 0, NULL, 1, 0, 0, 0, 0, NULL, '1', 0, 0, 'admin', '2026-04-01 17:04:14', NULL, NULL, 0);

-- 新增
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503425411202', '177503425411201', '添加系统推荐记录表', NULL, NULL, 0, NULL, NULL, 2, 'recommendationlogs:p_recommendation_logs:add', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:04:14', NULL, NULL, 0, 0, '1', 0);

-- 编辑
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503425411203', '177503425411201', '编辑系统推荐记录表', NULL, NULL, 0, NULL, NULL, 2, 'recommendationlogs:p_recommendation_logs:edit', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:04:14', NULL, NULL, 0, 0, '1', 0);

-- 删除
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503425411204', '177503425411201', '删除系统推荐记录表', NULL, NULL, 0, NULL, NULL, 2, 'recommendationlogs:p_recommendation_logs:delete', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:04:14', NULL, NULL, 0, 0, '1', 0);

-- 批量删除
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503425411205', '177503425411201', '批量删除系统推荐记录表', NULL, NULL, 0, NULL, NULL, 2, 'recommendationlogs:p_recommendation_logs:deleteBatch', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:04:14', NULL, NULL, 0, 0, '1', 0);

-- 导出excel
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503425411206', '177503425411201', '导出excel_系统推荐记录表', NULL, NULL, 0, NULL, NULL, 2, 'recommendationlogs:p_recommendation_logs:exportXls', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:04:14', NULL, NULL, 0, 0, '1', 0);

-- 导入excel
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503425411207', '177503425411201', '导入excel_系统推荐记录表', NULL, NULL, 0, NULL, NULL, 2, 'recommendationlogs:p_recommendation_logs:importExcel', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:04:14', NULL, NULL, 0, 0, '1', 0);

-- 角色授权（以 admin 角色为例，role_id 可替换）
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503425411208', 'f6817f48af4fb3af11b9e8bf182f618b', '177503425411201', NULL, '2026-04-01 17:04:14', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503425411209', 'f6817f48af4fb3af11b9e8bf182f618b', '177503425411202', NULL, '2026-04-01 17:04:14', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503425411310', 'f6817f48af4fb3af11b9e8bf182f618b', '177503425411203', NULL, '2026-04-01 17:04:14', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503425411311', 'f6817f48af4fb3af11b9e8bf182f618b', '177503425411204', NULL, '2026-04-01 17:04:14', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503425411312', 'f6817f48af4fb3af11b9e8bf182f618b', '177503425411205', NULL, '2026-04-01 17:04:14', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503425411313', 'f6817f48af4fb3af11b9e8bf182f618b', '177503425411206', NULL, '2026-04-01 17:04:14', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503425411314', 'f6817f48af4fb3af11b9e8bf182f618b', '177503425411207', NULL, '2026-04-01 17:04:14', '127.0.0.1');