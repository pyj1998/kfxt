import { defHttp } from '/@/utils/http/axios';

enum Api {
  dashboard = '/buyerworkbench/workbench/dashboard',
  saveCommuteInfo = '/buyerworkbench/workbench/commute/save',
  updateViewingRecord = '/piewingrecords/piewingrecords/edit',
}

/**
 * 查询购房者工作台聚合数据。
 * @param params 查询参数
 */
export const getDashboard = (params) => defHttp.get({ url: Api.dashboard, params });

/**
 * 保存路线规划结果到看房记录。
 * @param params 查询参数
 */
export const saveCommuteInfo = (params) => defHttp.post({ url: Api.saveCommuteInfo, params });

/**
 * 更新看房记录决策状态。
 * @param params 更新参数
 */
export const updateViewingRecord = (params) => defHttp.put({ url: Api.updateViewingRecord, params });
