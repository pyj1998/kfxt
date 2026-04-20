-- 注意：该页面对应的前台目录为views/propertysnapshots文件夹下
-- 如果你想更改到其他目录，请修改sql中component字段对应的值


-- 主菜单
INSERT INTO sys_permission(id, parent_id, name, url, component, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_route, is_leaf, keep_alive, hidden, hide_tab, description, status, del_flag, rule_flag, create_by, create_time, update_by, update_time, internal_or_external)
VALUES ('177503433121501', NULL, '房源快照表', '/propertysnapshots/propertysnapshotsList', 'propertysnapshots/propertysnapshotsList', NULL, NULL, 0, NULL, '1', 0.00, 0, NULL, 1, 0, 0, 0, 0, NULL, '1', 0, 0, 'admin', '2026-04-01 17:05:31', NULL, NULL, 0);

-- 新增
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503433121502', '177503433121501', '添加房源快照表', NULL, NULL, 0, NULL, NULL, 2, 'propertysnapshots:p_property_snapshots:add', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:05:31', NULL, NULL, 0, 0, '1', 0);

-- 编辑
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503433121503', '177503433121501', '编辑房源快照表', NULL, NULL, 0, NULL, NULL, 2, 'propertysnapshots:p_property_snapshots:edit', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:05:31', NULL, NULL, 0, 0, '1', 0);

-- 删除
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503433121504', '177503433121501', '删除房源快照表', NULL, NULL, 0, NULL, NULL, 2, 'propertysnapshots:p_property_snapshots:delete', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:05:31', NULL, NULL, 0, 0, '1', 0);

-- 批量删除
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503433121505', '177503433121501', '批量删除房源快照表', NULL, NULL, 0, NULL, NULL, 2, 'propertysnapshots:p_property_snapshots:deleteBatch', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:05:31', NULL, NULL, 0, 0, '1', 0);

-- 导出excel
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503433121506', '177503433121501', '导出excel_房源快照表', NULL, NULL, 0, NULL, NULL, 2, 'propertysnapshots:p_property_snapshots:exportXls', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:05:31', NULL, NULL, 0, 0, '1', 0);

-- 导入excel
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503433121507', '177503433121501', '导入excel_房源快照表', NULL, NULL, 0, NULL, NULL, 2, 'propertysnapshots:p_property_snapshots:importExcel', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:05:31', NULL, NULL, 0, 0, '1', 0);

-- 角色授权（以 admin 角色为例，role_id 可替换）
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503433121508', 'f6817f48af4fb3af11b9e8bf182f618b', '177503433121501', NULL, '2026-04-01 17:05:31', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503433121509', 'f6817f48af4fb3af11b9e8bf182f618b', '177503433121502', NULL, '2026-04-01 17:05:31', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503433121510', 'f6817f48af4fb3af11b9e8bf182f618b', '177503433121503', NULL, '2026-04-01 17:05:31', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503433121511', 'f6817f48af4fb3af11b9e8bf182f618b', '177503433121504', NULL, '2026-04-01 17:05:31', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503433121512', 'f6817f48af4fb3af11b9e8bf182f618b', '177503433121505', NULL, '2026-04-01 17:05:31', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503433121513', 'f6817f48af4fb3af11b9e8bf182f618b', '177503433121506', NULL, '2026-04-01 17:05:31', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503433121514', 'f6817f48af4fb3af11b9e8bf182f618b', '177503433121507', NULL, '2026-04-01 17:05:31', '127.0.0.1');