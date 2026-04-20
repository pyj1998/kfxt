-- 购房者工作台菜单
-- 页面组件路径：project/buyerworkbench/index

INSERT INTO sys_permission(id, parent_id, name, url, component, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_route, is_leaf, keep_alive, hidden, hide_tab, description, status, del_flag, rule_flag, create_by, create_time, update_by, update_time, internal_or_external)
VALUES ('177503900615701', NULL, '购房者工作台', '/project/buyerworkbench', 'project/buyerworkbench/index', NULL, NULL, 0, NULL, '1', 0.00, 0, 'ant-design:dashboard-outlined', 1, 1, 1, 0, 0, NULL, '1', 0, 0, 'admin', '2026-04-01 18:06:00', NULL, NULL, 0);

INSERT INTO sys_permission(id, parent_id, name, url, component, is_route, component_name, redirect, menu_type, perms, perms_type, sort_no, always_show, icon, is_leaf, keep_alive, hidden, hide_tab, description, create_by, create_time, update_by, update_time, del_flag, rule_flag, status, internal_or_external)
VALUES ('177503900615702', '177503900615701', '查看购房者工作台', NULL, NULL, 0, NULL, NULL, 2, 'buyerworkbench:workbench:dashboard', '1', NULL, 0, NULL, 1, 0, 0, 0, NULL, 'admin', '2026-04-01 18:06:00', NULL, NULL, 0, 0, '1', 0);

INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip)
VALUES ('177503900615703', 'f6817f48af4fb3af11b9e8bf182f618b', '177503900615701', NULL, '2026-04-01 18:06:00', '127.0.0.1');

INSERT INTO sys_role_permission (id, role_id, permission_id, data_rule_ids, operate_date, operate_ip)
VALUES ('177503900615704', 'f6817f48af4fb3af11b9e8bf182f618b', '177503900615702', NULL, '2026-04-01 18:06:00', '127.0.0.1');
