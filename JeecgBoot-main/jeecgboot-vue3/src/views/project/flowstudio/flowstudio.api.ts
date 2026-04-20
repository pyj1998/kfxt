import { defHttp } from '/@/utils/http/axios';

type ModuleKey =
  | 'users'
  | 'userrequirements'
  | 'familygroups'
  | 'propertysnapshots'
  | 'recommendationlogs'
  | 'viewingschedules'
  | 'piewingrecords'
  | 'decisioncomparisons'
  | 'transactiontracks';

const moduleApiMap: Record<ModuleKey, { base: string }> = {
  users: { base: '/users/users' },
  userrequirements: { base: '/userrequirements/userrequirements' },
  familygroups: { base: '/familygroups/familygroups' },
  propertysnapshots: { base: '/propertysnapshots/propertysnapshots' },
  recommendationlogs: { base: '/recommendationlogs/recommendationlogs' },
  viewingschedules: { base: '/viewingschedules/viewingschedules' },
  piewingrecords: { base: '/piewingrecords/piewingrecords' },
  decisioncomparisons: { base: '/decisioncomparisons/decisioncomparisons' },
  transactiontracks: { base: '/transactiontracks/transactiontracks' },
};

export async function fetchModuleList(module: ModuleKey, params: Recordable = {}) {
  const base = moduleApiMap[module].base;
  return defHttp.get({
    url: `${base}/list`,
    params: { pageNo: 1, pageSize: 8, ...params },
  });
}

export async function saveModuleRecord(module: ModuleKey, payload: Recordable) {
  const base = moduleApiMap[module].base;
  if (payload?.id) {
    return defHttp.put({ url: `${base}/edit`, params: payload });
  }
  return defHttp.post({ url: `${base}/add`, params: payload });
}
