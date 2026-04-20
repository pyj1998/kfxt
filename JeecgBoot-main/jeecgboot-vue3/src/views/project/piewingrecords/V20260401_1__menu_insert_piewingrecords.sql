-- 注意：该页面对应的前台目录为views/piewingrecords文件夹下
-- 如果你想更改到其他目录，请修改sql中component字段对应的值


-- 主菜单
INSERT INTO sys_permission(id, parent_id, name, url, component, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_route, is_leaf, keep_alive, hidden, hide_tab, description, status, del_flag, rule_flag, create_by, create_time, update_by, update_time, internal_or_external)
VALUES ('177503420615701', NULL, '看房记录表', '/piewingrecords/piewingrecordsList', 'piewingrecords/piewingrecordsList', NULL, NULL, 0, NULL, '1', 0.00, 0, NULL, 1, 0, 0, 0, 0, NULL, '1', 0, 0, 'admin', '2026-04-01 17:03:26', NULL, NULL, 0);

-- 新增
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503420615702', '177503420615701', '添加看房记录表', NULL, NULL, 0, NULL, NULL, 2, 'piewingrecords:p_viewing_records:add', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:03:26', NULL, NULL, 0, 0, '1', 0);

-- 编辑
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503420615703', '177503420615701', '编辑看房记录表', NULL, NULL, 0, NULL, NULL, 2, 'piewingrecords:p_viewing_records:edit', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:03:26', NULL, NULL, 0, 0, '1', 0);

-- 删除
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503420615704', '177503420615701', '删除看房记录表', NULL, NULL, 0, NULL, NULL, 2, 'piewingrecords:p_viewing_records:delete', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:03:26', NULL, NULL, 0, 0, '1', 0);

-- 批量删除
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503420615705', '177503420615701', '批量删除看房记录表', NULL, NULL, 0, NULL, NULL, 2, 'piewingrecords:p_viewing_records:deleteBatch', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:03:26', NULL, NULL, 0, 0, '1', 0);

-- 导出excel
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503420615706', '177503420615701', '导出excel_看房记录表', NULL, NULL, 0, NULL, NULL, 2, 'piewingrecords:p_viewing_records:exportXls', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:03:26', NULL, NULL, 0, 0, '1', 0);

-- 导入excel
INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503420615707', '177503420615701', '导入excel_看房记录表', NULL, NULL, 0, NULL, NULL, 2, 'piewingrecords:p_viewing_records:importExcel', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 17:03:26', NULL, NULL, 0, 0, '1', 0);

-- 角色授权（以 admin 角色为例，role_id 可替换）
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503420615708', 'f6817f48af4fb3af11b9e8bf182f618b', '177503420615701', NULL, '2026-04-01 17:03:26', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503420615709', 'f6817f48af4fb3af11b9e8bf182f618b', '177503420615702', NULL, '2026-04-01 17:03:26', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503420615710', 'f6817f48af4fb3af11b9e8bf182f618b', '177503420615703', NULL, '2026-04-01 17:03:26', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503420615711', 'f6817f48af4fb3af11b9e8bf182f618b', '177503420615704', NULL, '2026-04-01 17:03:26', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503420615712', 'f6817f48af4fb3af11b9e8bf182f618b', '177503420615705', NULL, '2026-04-01 17:03:26', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503420615713', 'f6817f48af4fb3af11b9e8bf182f618b', '177503420615706', NULL, '2026-04-01 17:03:26', '127.0.0.1');
INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip) VALUES ('177503420615714', 'f6817f48af4fb3af11b9e8bf182f618b', '177503420615707', NULL, '2026-04-01 17:03:26', '127.0.0.1');