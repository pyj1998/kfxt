-- 注意：该页面对应的前台目录为views/userrequirements文件夹下
-- 如果你想更改到其他目录，请修改sql中component字段对应的值


-- 主菜单
INSERT INTO sys_permission(id, parent_id, name, url, component, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_route, is_leaf, keep_alive, hidden, hide_tab, description, status, del_flag, rule_flag, create_by, create_time, update_by, update_time, internal_or_external)
VALUES ('177503417401501', NULL, '需求画像表', '/userrequirements/userrequirementsList', 'userrequirements/userrequirementsList', NULL, NULL, 0, NULL, '1', 0.00, 0, NULL, 1, 0, 0, 0, 0, NULL, '1', 0, 0, 'admin', '2026-04-01 17:02:54', NULL, NULL, 0);

-- 新增
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503417401502', '177503417401501', '添加需求画像表', NULL, NULL, 0, NULL, NULL, 2, 'userrequirements:p_user_requirements:add', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:02:54', NULL, NULL, 0, 0, '1', 0);

-- 编辑
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503417401503', '177503417401501', '编辑需求画像表', NULL, NULL, 0, NULL, NULL, 2, 'userrequirements:p_user_requirements:edit', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:02:54', NULL, NULL, 0, 0, '1', 0);

-- 删除
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503417401504', '177503417401501', '删除需求画像表', NULL, NULL, 0, NULL, NULL, 2, 'userrequirements:p_user_requirements:delete', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:02:54', NULL, NULL, 0, 0, '1', 0);

-- 批量删除
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503417401505', '177503417401501', '批量删除需求画像表', NULL, NULL, 0, NULL, NULL, 2, 'userrequirements:p_user_requirements:deleteBatch', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:02:54', NULL, NULL, 0, 0, '1', 0);

-- 导出excel
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503417401506', '177503417401501', '导出excel_需求画像表', NULL, NULL, 0, NULL, NULL, 2, 'userrequirements:p_user_requirements:exportXls', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:02:54', NULL, NULL, 0, 0, '1', 0);

-- 导入excel
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503417401507', '177503417401501', '导入excel_需求画像表', NULL, NULL, 0, NULL, NULL, 2, 'userrequirements:p_user_requirements:importExcel', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:02:54', NULL, NULL, 0, 0, '1', 0);

-- 角色授权（以 admin 角色为例，role_id 可替换）
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503417401508', 'f6817f48af4fb3af11b9e8bf182f618b', '177503417401501', NULL, '2026-04-01 17:02:54', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503417401509', 'f6817f48af4fb3af11b9e8bf182f618b', '177503417401502', NULL, '2026-04-01 17:02:54', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503417401510', 'f6817f48af4fb3af11b9e8bf182f618b', '177503417401503', NULL, '2026-04-01 17:02:54', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503417401511', 'f6817f48af4fb3af11b9e8bf182f618b', '177503417401504', NULL, '2026-04-01 17:02:54', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503417401512', 'f6817f48af4fb3af11b9e8bf182f618b', '177503417401505', NULL, '2026-04-01 17:02:54', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503417401513', 'f6817f48af4fb3af11b9e8bf182f618b', '177503417401506', NULL, '2026-04-01 17:02:54', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503417401514', 'f6817f48af4fb3af11b9e8bf182f618b', '177503417401507', NULL, '2026-04-01 17:02:54', '127.0.0.1');