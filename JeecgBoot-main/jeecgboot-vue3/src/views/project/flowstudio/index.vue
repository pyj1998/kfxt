<template>
  <div class="flow-studio">
    <a-card :bordered="false" class="top-card">
      <div class="title-row">
        <div class="title-text">九表串联填报工作台</div>
        <a-space>
          <a-button @click="openCurrentList">打开当前模块原始列表</a-button>
          <a-button type="primary" @click="goNextModule">下一环节</a-button>
        </a-space>
      </div>
      <a-steps size="small" :current="currentStepIndex">
        <a-step title="用户档案" />
        <a-step title="需求与家庭" />
        <a-step title="房源与推荐" />
        <a-step title="看房执行" />
        <a-step title="决策与交易" />
      </a-steps>
      <div class="module-chip-row">
        <a-radio-group v-model:value="currentModule" button-style="solid">
          <a-radio-button v-for="item in moduleOrder" :key="item" :value="item">
            {{ moduleConfigs[item].name }}
          </a-radio-button>
        </a-radio-group>
      </div>
    </a-card>

    <a-row :gutter="16" class="main-row">
      <a-col :span="10">
        <a-card :bordered="false" class="panel-card" :title="`${currentConfig.name} - 填写`">
          <a-form layout="vertical">
            <a-row :gutter="12">
              <a-col v-for="field in currentConfig.fields" :key="field.key" :span="field.span || 12">
                <a-form-item :label="field.label">
                  <div v-if="field.component === 'location'" class="location-picker">
                    <a-input
                      :value="forms[currentModule][field.key]"
                      :placeholder="`请选择${field.label}`"
                      readonly
                    />
                    <a-button @click="openLocationPicker(field.key)">地图选点</a-button>
                  </div>
                  <a-input
                    v-else-if="field.component === 'input'"
                    v-model:value="forms[currentModule][field.key]"
                    :placeholder="`请输入${field.label}`"
                  />
                  <a-input-number
                    v-else-if="field.component === 'number'"
                    v-model:value="forms[currentModule][field.key]"
                    :placeholder="`请输入${field.label}`"
                    style="width: 100%"
                  />
                  <a-select
                    v-else-if="field.component === 'select'"
                    v-model:value="forms[currentModule][field.key]"
                    :options="resolveFieldOptions(field)"
                    :placeholder="`请选择${field.label}`"
                    showSearch
                    optionFilterProp="label"
                  />
                  <a-date-picker
                    v-else-if="field.component === 'date'"
                    v-model:value="forms[currentModule][field.key]"
                    valueFormat="YYYY-MM-DD"
                    style="width: 100%"
                  />
                  <a-date-picker
                    v-else-if="field.component === 'datetime'"
                    v-model:value="forms[currentModule][field.key]"
                    valueFormat="YYYY-MM-DD HH:mm:ss"
                    showTime
                    style="width: 100%"
                  />
                  <a-textarea
                    v-else
                    v-model:value="forms[currentModule][field.key]"
                    :rows="3"
                    :placeholder="`请输入${field.label}`"
                  />
                </a-form-item>
              </a-col>
            </a-row>
          </a-form>
          <a-space>
            <a-button @click="resetCurrentForm">重置</a-button>
            <a-button type="primary" :loading="saving" @click="saveCurrent">保存当前记录</a-button>
          </a-space>
        </a-card>
      </a-col>

      <a-col :span="14">
        <a-card :bordered="false" class="panel-card" :title="`${currentConfig.name} - 查看列表`">
          <a-table
            :columns="currentConfig.columns"
            :data-source="listData[currentModule]"
            :loading="listLoading[currentModule]"
            rowKey="id"
            :pagination="false"
            size="small"
            :scroll="{ x: 900 }"
          />
        </a-card>
      </a-col>
    </a-row>

    <a-modal
      v-model:open="locationModalVisible"
      title="选择工作地点坐标"
      width="920px"
      :get-container="false"
      wrapClassName="flowstudio-location-modal"
      :destroyOnClose="false"
      @after-open-change="handleLocationModalOpenChange"
      @ok="confirmLocation"
    >
      <a-space style="width: 100%">
        <a-input
          v-model:value="locationSearchKeyword"
          placeholder="输入地址后搜索，例如：扬州广陵区文昌花园"
          style="width: 520px"
        />
        <a-button type="primary" @click="searchLocation">地址搜索</a-button>
      </a-space>
      <div class="location-tip">
        点击地图可选点，当前选择：{{ selectedLocation.address || '未选择地址' }}
      </div>
      <div class="diag-text">{{ locationDiagText }}</div>
      <div id="flowstudioLocationMap" class="location-map" style="height: 420px"></div>
    </a-modal>
  </div>
</template>

<script lang="ts" setup>
  import { computed, nextTick, onMounted, reactive, ref, watch } from 'vue';
  import { useRouter } from 'vue-router';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { fetchModuleList, saveModuleRecord } from './flowstudio.api';

  defineOptions({
    name: 'ProjectFlowStudioPage',
  });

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

  const { createMessage } = useMessage();
  const router = useRouter();
  const saving = ref(false);
  const moduleOrder: ModuleKey[] = [
    'users',
    'userrequirements',
    'familygroups',
    'propertysnapshots',
    'recommendationlogs',
    'viewingschedules',
    'piewingrecords',
    'decisioncomparisons',
    'transactiontracks',
  ];
  const currentModule = ref<ModuleKey>('users');
  const locationModalVisible = ref(false);
  const locationSearchKeyword = ref('');
  const locationMap = ref<any>(null);
  const locationMarker = ref<any>(null);
  const locationDiagText = ref('地图诊断：等待初始化');
  const activeLocationField = ref('workLocation');
  let tdtScriptPromise: Promise<any> | null = null;
  const selectedLocation = reactive({
    lng: 119.4513,
    lat: 32.3947,
    address: '扬州广陵区文昌花园',
  });
  const TDT_TK = 'dabe88526e20d31a837cbd6bcc8ae31b';

  const yesNoOptions = [
    { label: '是', value: 1 },
    { label: '否', value: 0 },
  ];
  const familyTypeOptions = [
    { label: '单身', value: 1 },
    { label: '情侣', value: 2 },
    { label: '夫妻', value: 3 },
    { label: '有娃家庭', value: 4 },
    { label: '三代同堂', value: 5 },
  ];
  const decisionStatusOptions = [
    { label: '未决策', value: 0 },
    { label: '有意向', value: 1 },
    { label: '不感兴趣', value: 2 },
    { label: '已排除', value: 3 },
    { label: '已签约', value: 4 },
  ];
  const scheduleStatusOptions = [
    { label: '规划中', value: 0 },
    { label: '已确认', value: 1 },
    { label: '进行中', value: 2 },
    { label: '已完成', value: 3 },
    { label: '已取消', value: 4 },
  ];
  const viewingTypeOptions = [
    { label: '线下实地', value: 1 },
    { label: 'VR远程', value: 2 },
    { label: '直播', value: 3 },
    { label: '视频', value: 4 },
  ];

  const moduleConfigs = {
    users: {
      name: '用户表',
      route: '/users/usersList',
      fields: [
        { key: 'phone', label: '手机号', component: 'input' },
        { key: 'nickname', label: '昵称', component: 'input' },
        { key: 'workLocation', label: '工作地点坐标', component: 'location', span: 24 },
        { key: 'familyType', label: '家庭类型', component: 'select', options: familyTypeOptions },
        { key: 'allowBrokerCall', label: '允许中介联系', component: 'select', options: yesNoOptions },
      ],
      columns: [
        { title: 'ID', dataIndex: 'id', width: 80 },
        { title: '手机号', dataIndex: 'phone', width: 130 },
        { title: '昵称', dataIndex: 'nickname', width: 130 },
        { title: '工作地点坐标', dataIndex: 'workLocation', width: 220 },
        { title: '家庭类型', dataIndex: 'familyType', width: 100 },
      ],
    },
    userrequirements: {
      name: '需求画像表',
      route: '/userrequirements/userrequirementsList',
      fields: [
        { key: 'userId', label: '选择用户', component: 'select', optionSource: 'userDict' },
        { key: 'budgetMin', label: '预算下限（万元）', component: 'number' },
        { key: 'budgetMax', label: '预算上限（万元）', component: 'number' },
        { key: 'targetDistricts', label: '目标区域JSON', component: 'textarea', span: 24 },
        { key: 'commuteMaxMinutes', label: '最大通勤分钟', component: 'number' },
        { key: 'priorityRank', label: '优先级JSON', component: 'textarea', span: 24 },
      ],
      columns: [
        { title: 'ID', dataIndex: 'id', width: 80 },
        { title: '用户ID', dataIndex: 'userId', width: 90 },
        { title: '预算下限（万元）', dataIndex: 'budgetMin', width: 130 },
        { title: '预算上限（万元）', dataIndex: 'budgetMax', width: 130 },
        { title: '最大通勤', dataIndex: 'commuteMaxMinutes', width: 110 },
        { title: '目标区域', dataIndex: 'targetDistricts', width: 220 },
      ],
    },
    familygroups: {
      name: '家庭组表',
      route: '/familygroups/familygroupsList',
      fields: [
        { key: 'ownerUserId', label: '创建者用户ID', component: 'number' },
        { key: 'groupName', label: '家庭组名称', component: 'input' },
        { key: 'members', label: '成员列表JSON', component: 'textarea', span: 24 },
        { key: 'activeRequirementId', label: '激活需求ID', component: 'number' },
      ],
      columns: [
        { title: 'ID', dataIndex: 'id', width: 80 },
        { title: '创建者', dataIndex: 'ownerUserId', width: 90 },
        { title: '组名', dataIndex: 'groupName', width: 140 },
        { title: '成员', dataIndex: 'members', width: 260 },
      ],
    },
    propertysnapshots: {
      name: '房源快照表',
      route: '/propertysnapshots/propertysnapshotsList',
      fields: [
        { key: 'externalId', label: '看房软件URL链接', component: 'input' },
        { key: 'title', label: '房源标题', component: 'input' },
        { key: 'district', label: '区域', component: 'input' },
        { key: 'communityName', label: '小区名', component: 'input' },
        { key: 'totalPrice', label: '总价', component: 'number' },
        { key: 'location', label: '房源坐标', component: 'location' },
      ],
      columns: [
        { title: 'ID', dataIndex: 'id', width: 80 },
        { title: '看房软件URL链接', dataIndex: 'externalId', width: 220 },
        { title: '标题', dataIndex: 'title', width: 220 },
        { title: '区域', dataIndex: 'district', width: 120 },
        { title: '总价', dataIndex: 'totalPrice', width: 100 },
      ],
    },
    recommendationlogs: {
      name: '推荐日志表',
      route: '/recommendationlogs/recommendationlogsList',
      fields: [
        { key: 'userId', label: '用户ID', component: 'number' },
        { key: 'requirementId', label: '需求ID', component: 'number' },
        { key: 'recommendedSnapshotId', label: '推荐快照ID', component: 'number' },
        { key: 'matchScore', label: '匹配分', component: 'number' },
        { key: 'matchReason', label: '匹配原因JSON', component: 'textarea', span: 24 },
      ],
      columns: [
        { title: 'ID', dataIndex: 'id', width: 80 },
        { title: '用户ID', dataIndex: 'userId', width: 90 },
        { title: '需求ID', dataIndex: 'requirementId', width: 90 },
        { title: '推荐快照', dataIndex: 'recommendedSnapshotId', width: 110 },
        { title: '匹配分', dataIndex: 'matchScore', width: 90 },
      ],
    },
    viewingschedules: {
      name: '看房日程表',
      route: '/viewingschedules/viewingschedulesList',
      fields: [
        { key: 'userId', label: '用户ID', component: 'number' },
        { key: 'scheduleDate', label: '看房日期', component: 'date' },
        { key: 'startTime', label: '开始时间', component: 'datetime' },
        { key: 'endTime', label: '结束时间', component: 'datetime' },
        { key: 'optimizedRoute', label: '路线JSON', component: 'textarea', span: 24 },
        { key: 'status', label: '状态', component: 'select', options: scheduleStatusOptions },
      ],
      columns: [
        { title: 'ID', dataIndex: 'id', width: 80 },
        { title: '用户ID', dataIndex: 'userId', width: 90 },
        { title: '看房日期', dataIndex: 'scheduleDate', width: 120 },
        { title: '开始时间', dataIndex: 'startTime', width: 160 },
        { title: '状态', dataIndex: 'status', width: 90 },
      ],
    },
    piewingrecords: {
      name: '看房记录表',
      route: '/piewingrecords/piewingrecordsList',
      fields: [
        { key: 'userId', label: '用户ID', component: 'number' },
        { key: 'requirementId', label: '需求ID', component: 'number' },
        { key: 'snapshotId', label: '房源快照ID', component: 'number' },
        { key: 'viewingType', label: '看房方式', component: 'select', options: viewingTypeOptions },
        { key: 'plannedTime', label: '预约时间', component: 'datetime' },
        { key: 'overallRating', label: '整体评分', component: 'number' },
        { key: 'decisionStatus', label: '决策状态', component: 'select', options: decisionStatusOptions },
        { key: 'commuteInfo', label: '通勤信息JSON', component: 'textarea', span: 24 },
      ],
      columns: [
        { title: 'ID', dataIndex: 'id', width: 80 },
        { title: '用户ID', dataIndex: 'userId', width: 90 },
        { title: '快照ID', dataIndex: 'snapshotId', width: 90 },
        { title: '看房方式', dataIndex: 'viewingType', width: 90 },
        { title: '评分', dataIndex: 'overallRating', width: 80 },
        { title: '决策', dataIndex: 'decisionStatus', width: 90 },
      ],
    },
    decisioncomparisons: {
      name: '决策对比表',
      route: '/decisioncomparisons/decisioncomparisonsList',
      fields: [
        { key: 'userId', label: '用户ID', component: 'number' },
        { key: 'requirementId', label: '需求ID', component: 'number' },
        { key: 'candidateRecords', label: '候选记录JSON', component: 'textarea', span: 24 },
        { key: 'compareDimensions', label: '对比维度JSON', component: 'textarea', span: 24 },
        { key: 'yourChoice', label: '最终选择记录ID', component: 'number' },
        { key: 'choiceReason', label: '选择原因', component: 'textarea', span: 24 },
      ],
      columns: [
        { title: 'ID', dataIndex: 'id', width: 80 },
        { title: '用户ID', dataIndex: 'userId', width: 90 },
        { title: '需求ID', dataIndex: 'requirementId', width: 90 },
        { title: '最终选择', dataIndex: 'yourChoice', width: 100 },
        { title: '创建时间', dataIndex: 'createdAt', width: 170 },
      ],
    },
    transactiontracks: {
      name: '交易跟踪表',
      route: '/transactiontracks/transactiontracksList',
      fields: [
        { key: 'userId', label: '用户ID', component: 'number' },
        { key: 'recordId', label: '看房记录ID', component: 'number' },
        { key: 'finalPrice', label: '成交价', component: 'number' },
        { key: 'signedDate', label: '签约日期', component: 'date' },
        { key: 'pendingTasks', label: '待办事项', component: 'textarea', span: 24 },
        { key: 'documents', label: '材料清单JSON', component: 'textarea', span: 24 },
      ],
      columns: [
        { title: 'ID', dataIndex: 'id', width: 80 },
        { title: '用户ID', dataIndex: 'userId', width: 90 },
        { title: '记录ID', dataIndex: 'recordId', width: 90 },
        { title: '成交价', dataIndex: 'finalPrice', width: 110 },
        { title: '签约日期', dataIndex: 'signedDate', width: 120 },
      ],
    },
  };

  const forms = reactive<Record<ModuleKey, Recordable>>({
    users: {},
    userrequirements: {},
    familygroups: {},
    propertysnapshots: {},
    recommendationlogs: {},
    viewingschedules: {},
    piewingrecords: {},
    decisioncomparisons: {},
    transactiontracks: {},
  });

  const listData = reactive<Record<ModuleKey, Recordable[]>>({
    users: [],
    userrequirements: [],
    familygroups: [],
    propertysnapshots: [],
    recommendationlogs: [],
    viewingschedules: [],
    piewingrecords: [],
    decisioncomparisons: [],
    transactiontracks: [],
  });

  const listLoading = reactive<Record<ModuleKey, boolean>>({
    users: false,
    userrequirements: false,
    familygroups: false,
    propertysnapshots: false,
    recommendationlogs: false,
    viewingschedules: false,
    piewingrecords: false,
    decisioncomparisons: false,
    transactiontracks: false,
  });

  const currentConfig = computed(() => moduleConfigs[currentModule.value]);
  const userDictOptions = computed(() => {
    return (listData.users || []).map((item) => ({
      label: `${item.nickname || '未命名用户'}（${item.phone || item.id}）`,
      value: item.id,
    }));
  });

  const currentStepIndex = computed(() => {
    const index = moduleOrder.indexOf(currentModule.value);
    if (index <= 0) return 0;
    if (index <= 2) return 1;
    if (index <= 4) return 2;
    if (index <= 6) return 3;
    return 4;
  });

  function resolveFieldOptions(field: Recordable) {
    if (field.optionSource === 'userDict') {
      return userDictOptions.value;
    }
    return field.options || [];
  }

  async function loadModule(module: ModuleKey) {
    listLoading[module] = true;
    try {
      const res = await fetchModuleList(module);
      listData[module] = getRecords(res);
    } finally {
      listLoading[module] = false;
    }
  }

  function getRecords(res: any): any[] {
    if (Array.isArray(res?.records)) return res.records;
    if (Array.isArray(res?.result?.records)) return res.result.records;
    if (Array.isArray(res?.result)) return res.result;
    return [];
  }

  async function saveCurrent() {
    const module = currentModule.value;
    saving.value = true;
    try {
      await saveModuleRecord(module, forms[module]);
      createMessage.success(`${moduleConfigs[module].name}保存成功`);
      await loadModule(module);
      forms[module] = {};
    } finally {
      saving.value = false;
    }
  }

  function resetCurrentForm() {
    forms[currentModule.value] = {};
  }

  function openCurrentList() {
    router.push(currentConfig.value.route);
  }

  function goNextModule() {
    const index = moduleOrder.indexOf(currentModule.value);
    const next = index >= moduleOrder.length - 1 ? moduleOrder[0] : moduleOrder[index + 1];
    currentModule.value = next;
    loadModule(next);
  }

  function syncSelectedLocationFromField() {
    const value = String(forms[currentModule.value]?.[activeLocationField.value] || '').trim();
    if (!value) {
      return;
    }
    const parts = value.split('|');
    const coordText = parts[0] || '';
    const addrText = parts[1] || '';
    const nums = coordText.match(/-?\d+(?:\.\d+)?/g);
    if (!nums || nums.length < 2) {
      return;
    }
    selectedLocation.lng = Number(nums[0]);
    selectedLocation.lat = Number(nums[1]);
    if (addrText) {
      selectedLocation.address = addrText;
    }
  }

  async function openLocationPicker(fieldKey = 'workLocation') {
    activeLocationField.value = fieldKey;
    syncSelectedLocationFromField();
    locationModalVisible.value = true;
    window.setTimeout(async () => {
      if (!locationModalVisible.value) {
        return;
      }
      await handleLocationModalOpenChange(true);
    }, 80);
  }

  async function handleLocationModalOpenChange(open: boolean) {
    if (!open) {
      return;
    }
    await nextTick();
    locationDiagText.value = '地图诊断：正在检测瓦片服务...';
    const tileOk = await checkTileService();
    if (!tileOk) {
      locationDiagText.value = '地图诊断：瓦片服务不可达（可能是网络或 TK 白名单限制）';
      createMessage.error('天地图瓦片服务不可用，请检查网络或 TK 白名单配置');
      return;
    }
    locationDiagText.value = '地图诊断：瓦片服务可达，正在渲染地图...';
    await initLocationMap();
    locationDiagText.value = '地图诊断：地图已初始化，若仍白屏请尝试禁用浏览器扩展后重试';
    window.setTimeout(() => {
      ensureLocationMapResize();
    }, 240);
  }

  async function initLocationMap() {
    const T = await loadTdtScript();
    if (!locationMap.value) {
      locationMap.value = new T.Map('flowstudioLocationMap');
      locationMap.value.centerAndZoom(new T.LngLat(selectedLocation.lng, selectedLocation.lat), 13);
      locationMap.value.addEventListener('click', async (event) => {
        const lng = event?.lnglat?.getLng?.();
        const lat = event?.lnglat?.getLat?.();
        if (!lng || !lat) {
          return;
        }
        selectedLocation.lng = Number(lng);
        selectedLocation.lat = Number(lat);
        selectedLocation.address = await reverseGeocode(selectedLocation.lng, selectedLocation.lat);
        drawLocationMarker(T);
      });
    } else {
      locationMap.value.clearOverLays();
    }
    locationMap.value.centerAndZoom(new T.LngLat(selectedLocation.lng, selectedLocation.lat), 13);
    drawLocationMarker(T);
  }

  function drawLocationMarker(T: any) {
    if (!locationMap.value) {
      return;
    }
    if (locationMarker.value) {
      locationMap.value.removeOverLay(locationMarker.value);
    }
    locationMarker.value = new T.Marker(new T.LngLat(selectedLocation.lng, selectedLocation.lat));
    locationMap.value.addOverLay(locationMarker.value);
  }

  function ensureLocationMapResize() {
    if (!locationMap.value) {
      return;
    }
    if (typeof locationMap.value.checkResize === 'function') {
      locationMap.value.checkResize();
    }
    if ((window as any).T) {
      const T = (window as any).T;
      locationMap.value.centerAndZoom(new T.LngLat(selectedLocation.lng, selectedLocation.lat), 13);
    }
  }

  async function searchLocation() {
    if (!locationSearchKeyword.value?.trim()) {
      createMessage.warning('请输入要搜索的地址');
      return;
    }
    try {
      const result = await geocodeByKeyword(locationSearchKeyword.value.trim());
      if (!result) {
        createMessage.warning('未找到该地址，请换一个关键词');
        return;
      }
      selectedLocation.lng = result.lng;
      selectedLocation.lat = result.lat;
      selectedLocation.address = result.address;
      if (locationMap.value) {
        const T = await loadTdtScript();
        locationMap.value.centerAndZoom(new T.LngLat(selectedLocation.lng, selectedLocation.lat), 15);
        drawLocationMarker(T);
      } else {
        locationDiagText.value = '地图诊断：当前为地址搜索模式，已更新坐标';
      }
    } catch (error) {
      createMessage.error('地址搜索失败，请稍后重试');
    }
  }

  async function geocodeByKeyword(keyword: string): Promise<{ lng: number; lat: number; address: string } | null> {
    try {
      const ds = encodeURIComponent(JSON.stringify({ keyWord: keyword }));
      const res = await fetch(`https://api.tianditu.gov.cn/geocoder?ds=${ds}&tk=${TDT_TK}`);
      const data = await res.json();
      const point = extractLngLat(data);
      if (point) {
        return { ...point, address: data?.result?.formatted_address || keyword };
      }
    } catch (error) {}
    try {
      const postStr = encodeURIComponent(JSON.stringify({ keyWord: keyword, queryType: '1', start: '0', count: '10', level: 12 }));
      const res = await fetch(`https://api.tianditu.gov.cn/v2/search?postStr=${postStr}&type=query&tk=${TDT_TK}`);
      const data = await res.json();
      const candidate = data?.pois?.[0] || data?.result?.pois?.[0];
      const point = extractLngLat(candidate);
      if (point) {
        return { ...point, address: candidate?.name || candidate?.address || keyword };
      }
    } catch (error) {}
    return null;
  }

  function extractLngLat(source: any): { lng: number; lat: number } | null {
    if (!source) {
      return null;
    }
    const candidates = [source?.location, source?.result?.location, source?.lonlat, source];
    for (const item of candidates) {
      if (!item) {
        continue;
      }
      const lng = Number(item.lng ?? item.lon ?? item.longitude ?? item.x);
      const lat = Number(item.lat ?? item.latitude ?? item.y);
      if (!Number.isNaN(lng) && !Number.isNaN(lat) && lng && lat) {
        return { lng, lat };
      }
      if (typeof item === 'string') {
        const nums = item.match(/-?\d+(?:\.\d+)?/g);
        if (nums && nums.length >= 2) {
          return { lng: Number(nums[0]), lat: Number(nums[1]) };
        }
      }
    }
    return null;
  }

  async function reverseGeocode(lng: number, lat: number) {
    try {
      const postStr = encodeURIComponent(JSON.stringify({ lon: lng, lat }));
      const res = await fetch(`https://api.tianditu.gov.cn/geocoder?postStr=${postStr}&type=geocode&tk=${TDT_TK}`);
      const data = await res.json();
      return data?.result?.formatted_address || `${lng},${lat}`;
    } catch (error) {
      return `${lng},${lat}`;
    }
  }

  async function loadTdtScript() {
    const win = window as any;
    const isValidTdt = (obj: any) => !!(obj && obj.Map && obj.LngLat && obj.Marker);
    if (isValidTdt(win.T) && win.__flowstudioTdtReady) {
      return win.T;
    }
    if (tdtScriptPromise) {
      return tdtScriptPromise;
    }
    const id = 'flowstudio-tdt-script';
    tdtScriptPromise = new Promise<any>((resolve, reject) => {
      const done = () => {
        if (isValidTdt(win.T)) {
          win.__flowstudioTdtReady = true;
          resolve(win.T);
          return true;
        }
        return false;
      };
      if (done()) {
        return;
      }
      let script = document.getElementById(id) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.id = id;
        script.src = `https://api.tianditu.gov.cn/api?v=4.0&tk=${TDT_TK}&_t=${Date.now()}`;
        script.async = true;
        document.body.appendChild(script);
      }
      script.onerror = () => reject(new Error('天地图脚本加载失败'));
      const start = Date.now();
      const timer = window.setInterval(() => {
        if (done()) {
          window.clearInterval(timer);
          return;
        }
        if (Date.now() - start > 12000) {
          window.clearInterval(timer);
          reject(new Error('天地图脚本加载超时'));
        }
      }, 100);
    });
    try {
      return await tdtScriptPromise;
    } catch (error) {
      tdtScriptPromise = null;
      throw error;
    }
  }

  function checkTileService() {
    return new Promise<boolean>((resolve) => {
      const testImg = new Image();
      const timer = window.setTimeout(() => resolve(false), 5000);
      testImg.onload = () => {
        window.clearTimeout(timer);
        resolve(true);
      };
      testImg.onerror = () => {
        window.clearTimeout(timer);
        resolve(false);
      };
      testImg.crossOrigin = 'anonymous';
      testImg.src = `https://t0.tianditu.gov.cn/DataServer?T=vec_w&x=26986&y=12378&l=15&tk=${TDT_TK}`;
    });
  }

  function confirmLocation() {
    const locationValue = `${selectedLocation.lng},${selectedLocation.lat}|${selectedLocation.address}`;
    forms[currentModule.value][activeLocationField.value] = locationValue;
    locationModalVisible.value = false;
  }

  onMounted(async () => {
    await Promise.all(moduleOrder.map((item) => loadModule(item)));
  });

  watch(
    () => locationModalVisible.value,
    async (open) => {
      if (!open) {
        return;
      }
      await handleLocationModalOpenChange(true);
    },
  );
</script>

<style lang="less" scoped>
  .flow-studio {
    min-height: calc(100vh - 120px);
    background: #f4f7fb;
    padding: 16px;
  }

  .top-card {
    border-radius: 14px;
    margin-bottom: 12px;
  }

  .title-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }

  .title-text {
    font-size: 18px;
    font-weight: 700;
    color: #1e3a5f;
  }

  .module-chip-row {
    margin-top: 12px;
    overflow-x: auto;
  }

  .main-row {
    margin-top: 4px;
  }

  .location-picker {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  .location-picker :deep(.ant-input),
  .location-picker :deep(.ant-input-affix-wrapper) {
    flex: 1;
  }

  .location-tip {
    margin-top: 10px;
    margin-bottom: 4px;
    color: #64748b;
    font-size: 12px;
  }

  .diag-text {
    margin-bottom: 8px;
    color: #1e3a5f;
    font-size: 12px;
  }

  .location-map {
    width: 100%;
    height: 420px;
    border-radius: 10px;
    border: 1px solid #dbe5f0;
    overflow: hidden;
  }

  :deep(.flowstudio-location-modal .ant-modal-body) {
    padding-top: 10px;
  }

  .panel-card {
    border-radius: 14px;
    min-height: 640px;
  }
</style>
