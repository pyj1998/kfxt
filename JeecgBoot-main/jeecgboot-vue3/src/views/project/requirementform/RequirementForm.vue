<template>
  <div class="requirement-form-page">
    <a-card :bordered="false" class="header-card">
      <div class="header-title">{{ pageTitle }}</div>
      <a-steps :current="currentStep" size="small">
        <a-step title="基础信息" description="1分钟" />
        <a-step title="购房需求" description="3分钟" />
        <a-step title="偏好细节" description="2分钟" />
        <a-step title="家庭协同" description="可选30秒" />
      </a-steps>
      <div class="saved-tip">
        <span v-if="draftStore.savedAt">草稿已自动保存：{{ formatTime(draftStore.savedAt) }}</span>
      </div>
    </a-card>

    <a-card :bordered="false" class="content-card">
      <a-form layout="vertical">
        <template v-if="currentStep === 0">
          <a-row :gutter="16">
            <a-col :span="12">
              <a-form-item label="手机号">
                <a-input v-model:value="form.users.phone" placeholder="请输入手机号" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item label="昵称">
                <a-input v-model:value="form.users.nickname" placeholder="请输入昵称" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item label="头像">
                <a-upload :showUploadList="false" :beforeUpload="handleAvatarUpload">
                  <a-button>上传头像</a-button>
                </a-upload>
                <a-avatar v-if="form.users.avatar" :size="52" :src="form.users.avatar" style="margin-top: 8px" />
              </a-form-item>
            </a-col>
            <a-col :span="24">
              <a-form-item label="工作地点坐标">
                <div class="location-row">
                  <a-input :value="form.users.workLocationText" placeholder="请选择工作地点" readonly />
                  <a-button type="primary" @click="openMapPicker">地图选点</a-button>
                  <a-button @click="resetMapLocation">重新选择</a-button>
                </div>
              </a-form-item>
            </a-col>
            <a-col :span="24">
              <a-form-item label="家庭结构">
                <div class="family-cards">
                  <div
                    v-for="item in familyTypeOptions"
                    :key="item.value"
                    class="family-card"
                    :class="{ active: form.users.familyType === item.value }"
                    @click="form.users.familyType = item.value"
                  >
                    <div class="family-icon">{{ item.icon }}</div>
                    <div class="family-name">{{ item.label }}</div>
                    <div class="family-tip">{{ item.tip }}</div>
                  </div>
                </div>
              </a-form-item>
            </a-col>
          </a-row>
        </template>

        <template v-if="currentStep === 1">
          <a-divider orientation="left">预算约束</a-divider>
          <a-form-item label="预算范围（万元）">
            <a-slider v-model:value="budgetRange" range :min="50" :max="5000" :step="10" />
          </a-form-item>
          <a-row :gutter="16">
            <a-col :span="12">
              <a-form-item label="预算上限（万元）">
                <a-input-number v-model:value="form.userRequirements.budgetMax" :min="50" :max="5000" :step="10" style="width: 100%" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item label="预算下限（万元）">
                <a-input-number v-model:value="form.userRequirements.budgetMin" :min="0" :max="4990" :step="10" style="width: 100%" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item label="首付上限（万元）">
                <a-slider v-model:value="form.userRequirements.downPaymentMax" :min="10" :max="500" :step="5" />
                <a-input-number v-model:value="form.userRequirements.downPaymentMax" :min="10" :max="500" :step="5" style="width: 100%" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item label="月供上限（元/月）">
                <a-slider v-model:value="form.userRequirements.monthlyPaymentMax" :min="2000" :max="100000" :step="500" />
                <a-input-number v-model:value="form.userRequirements.monthlyPaymentMax" :min="2000" :max="100000" :step="500" style="width: 100%" />
              </a-form-item>
            </a-col>
          </a-row>
          <div class="hint-line">
            贷款金额区间：{{ loanPrincipalRange.minWan }} - {{ loanPrincipalRange.maxWan }} 万元（按首付 {{ form.userRequirements.downPaymentMax }} 万元）
          </div>
          <div class="hint-line">商贷 3.1%（30年）：月供约 {{ commercialLoanEstimate.min }} - {{ commercialLoanEstimate.max }} 元/月</div>
          <div class="hint-line">公积金 2.6%（30年）：月供约 {{ fundLoanEstimate.min }} - {{ fundLoanEstimate.max }} 元/月</div>

          <a-divider orientation="left">房屋要求</a-divider>
          <a-row :gutter="16">
            <a-col :span="12">
              <a-form-item label="最少居室">
                <a-select v-model:value="form.userRequirements.roomCountMin" :options="roomOptions" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item label="最多居室">
                <a-select v-model:value="form.userRequirements.roomCountMax" :options="roomOptions" />
              </a-form-item>
            </a-col>
            <a-col :span="24">
              <a-form-item label="面积范围（㎡）">
                <a-space wrap>
                  <a-button v-for="item in areaQuickOptions" :key="item.label" @click="applyAreaQuick(item.min, item.max)">
                    {{ item.label }}
                  </a-button>
                </a-space>
                <a-space style="margin-top: 8px">
                  <a-input-number v-model:value="form.userRequirements.areaMin" :min="0" :max="999" placeholder="最小面积" />
                  <span>-</span>
                  <a-input-number v-model:value="form.userRequirements.areaMax" :min="0" :max="999" placeholder="最大面积" />
                </a-space>
              </a-form-item>
            </a-col>
          </a-row>

          <a-divider orientation="left">位置与通勤</a-divider>
          <a-row :gutter="16">
            <a-col :span="8">
              <a-form-item label="选择工作地点">
                <a-select v-model:value="form.userRequirements.workLocationId" :options="workLocationOptions" />
              </a-form-item>
            </a-col>
            <a-col :span="8">
              <a-form-item label="最大通勤时间（分钟）">
                <a-slider v-model:value="form.userRequirements.commuteMaxMinutes" :min="15" :max="180" :step="5" />
                <a-input-number
                  v-model:value="form.userRequirements.commuteMaxMinutes"
                  :min="15"
                  :max="180"
                  :step="5"
                  style="width: 100%; margin-top: 8px"
                  placeholder="可手动输入通勤时间"
                />
              </a-form-item>
            </a-col>
            <a-col :span="8">
              <a-form-item label="通勤方式">
                <a-radio-group v-model:value="form.userRequirements.commuteMode" button-style="solid">
                  <a-radio-button v-for="item in commuteModeOptions" :key="item.value" :value="item.value">{{ item.label }}</a-radio-button>
                </a-radio-group>
              </a-form-item>
            </a-col>
            <a-col :span="24">
              <a-form-item label="目标区域">
                <a-segmented v-model:value="districtSelectMode" :options="districtModeOptions" style="margin-bottom: 8px" />
                <a-select
                  v-if="districtSelectMode === 'tag'"
                  v-model:value="form.userRequirements.targetDistricts"
                  mode="multiple"
                  :options="districtOptions"
                  showSearch
                  optionFilterProp="label"
                  placeholder="请选择目标区域"
                />
                <div v-else class="district-box">
                  <a-space>
                    <a-button @click="initDistrictMap">📍 地图选区</a-button>
                    <a-button type="link" @click="form.userRequirements.targetDistricts = []">清除全部</a-button>
                  </a-space>
                  <div id="districtSelectMap" class="district-map"></div>
                  <div class="district-selected-text">
                    已选：{{ selectedDistrictText }}
                  </div>
                  <div class="district-selected-text">提示：点击地图将按逆地理识别所属行政区并自动勾选</div>
                </div>
              </a-form-item>
            </a-col>
          </a-row>

          <a-divider orientation="left">购房目的与紧急度</a-divider>
          <a-row :gutter="16">
            <a-col :span="24">
              <a-form-item label="购房目的">
                <div class="purpose-cards">
                  <div
                    v-for="item in purchasePurposeOptions"
                    :key="item.value"
                    class="purpose-card"
                    :class="{ active: form.userRequirements.purchasePurpose === item.value }"
                    @click="form.userRequirements.purchasePurpose = item.value"
                  >
                    <div class="purpose-icon">{{ item.icon }}</div>
                    <div class="purpose-label">{{ item.label }}</div>
                    <div class="purpose-tip">{{ item.tip }}</div>
                  </div>
                </div>
              </a-form-item>
            </a-col>
            <a-col :span="24">
              <a-form-item label="紧急度">
                <a-segmented v-model:value="form.userRequirements.urgencyLevel" :options="urgencyOptions" block />
              </a-form-item>
            </a-col>
          </a-row>
        </template>

        <template v-if="currentStep === 2">
          <a-divider orientation="left">偏好排序</a-divider>
          <draggable v-model="form.preference.priorityRank" item-key="key" handle=".drag-handle" animation="180">
            <template #item="{ element, index }">
              <div class="drag-item">
                <span class="drag-handle">⠿</span>
                <span class="drag-index">{{ index + 1 }}</span>
                <span class="drag-label">{{ element.label }}</span>
                <span class="drag-icon">{{ element.icon }}</span>
              </div>
            </template>
          </draggable>

          <a-divider orientation="left">排除与必须项</a-divider>
          <a-form-item label="排除楼层">
            <a-checkbox-group v-model:value="form.preference.excludeFloors" :options="excludeFloorOptions" />
          </a-form-item>
          <a-form-item label="排除朝向">
            <a-checkbox-group v-model:value="form.preference.excludeOrientations" :options="excludeOrientationOptions" />
          </a-form-item>
          <a-form-item label="必须有">
            <a-checkbox-group v-model:value="form.preference.mustHaveTags" :options="mustHaveTagOptions" />
          </a-form-item>
        </template>

        <template v-if="currentStep === 3">
          <a-form-item label="邀请家人手机号">
            <a-input-group compact>
              <a-input v-model:value="invitePhone" placeholder="请输入手机号" style="width: calc(100% - 110px)" />
              <a-button style="width: 110px" @click="addInvite">+ 添加</a-button>
            </a-input-group>
          </a-form-item>
          <div class="invite-list">
            <div v-for="item in form.familyCollab.invites" :key="item.phone" class="invite-item">
              <span>{{ maskPhone(item.phone) }}（{{ item.role }}）{{ item.status }}</span>
              <a-space>
                <a-button size="small" @click="resendInvite(item.phone)">重新发送</a-button>
                <a-button size="small" danger @click="removeInvite(item.phone)">移除</a-button>
              </a-space>
            </div>
          </div>
          <a-form-item label="权限设置" style="margin-top: 12px">
            <a-radio-group v-model:value="form.familyCollab.permission">
              <a-radio-button value="all">查看全部</a-radio-button>
              <a-radio-button value="comment">可评论</a-radio-button>
              <a-radio-button value="result">仅看结果</a-radio-button>
            </a-radio-group>
          </a-form-item>
        </template>
      </a-form>

      <div class="footer-actions">
        <a-space>
          <a-button :disabled="currentStep === 0" @click="prevStep">上一步</a-button>
          <a-button v-if="currentStep < 3" type="primary" @click="nextStep">下一步</a-button>
          <a-button v-else type="primary" :loading="submitting" @click="submitAll">提交并生成购房画像</a-button>
        </a-space>
      </div>
    </a-card>

    <a-modal
      v-model:open="mapModalVisible"
      title="工作地点选点"
      width="960px"
      :get-container="false"
      :destroyOnClose="false"
      @after-open-change="handleMapOpenChange"
      @ok="confirmMapLocation"
    >
      <a-space style="width: 100%">
        <a-input v-model:value="mapSearchKeyword" placeholder="输入公司名或地址搜索" style="width: 620px" />
        <a-button type="primary" @click="searchMapAddress">搜索地址</a-button>
      </a-space>
      <div class="map-tip-row">已选位置：{{ selectedMapLocation.address || '未选择' }}</div>
      <div class="map-diag">{{ mapDiag }}</div>
      <div id="requirementFormMap" class="map-box"></div>
    </a-modal>
  </div>
</template>

<script lang="ts" setup>
  import draggable from 'vuedraggable';
  import dayjs from 'dayjs';
  import { computed, nextTick, onMounted, reactive, ref, watch } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import { defHttp } from '/@/utils/http/axios';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { useRequirementDraftStore } from '/@/store/modules/requirementDraft';

  defineOptions({
    name: 'RequirementFormPage',
  });

  const { createMessage } = useMessage();
  const router = useRouter();
  const route = useRoute();
  const draftStore = useRequirementDraftStore();
  const currentStep = ref(0);
  const invitePhone = ref('');
  const submitting = ref(false);
  let saveTimer: TimeoutHandle | null = null;
  const mapModalVisible = ref(false);
  const mapSearchKeyword = ref('');
  const mapDiag = ref('地图诊断：等待初始化');
  const districtSelectMode = ref<'tag' | 'map'>('map');
  const pageMode = ref<'add' | 'edit'>('add');
  const sourcePage = ref('');
  const editingUserId = ref<number | undefined>(undefined);
  const editingRequirementId = ref<number | undefined>(undefined);
  const TDT_TK = 'dabe88526e20d31a837cbd6bcc8ae31b';
  let tdtScriptPromise: Promise<any> | null = null;
  const mapInitLock = ref(false);
  const mapInstance = ref<any>(null);
  const mapMarker = ref<any>(null);
  const districtMapInstance = ref<any>(null);
  const budgetRange = ref<[number, number]>([100, 300]);
  const historyWorkLocations = ref<Array<{ label: string; value: string }>>([]);
  const lastAutoLoadPhone = ref('');
  const selectedMapLocation = reactive({
    lng: 119.4513,
    lat: 32.3947,
    address: '扬州广陵区文昌花园',
  });

  const form = reactive({
    users: {
      phone: '',
      nickname: '',
      avatar: '',
      workLocation: '',
      workLocationText: '',
      familyType: undefined as number | undefined,
    },
    userRequirements: {
      userId: undefined as number | undefined,
      budgetMin: 100,
      budgetMax: 300,
      downPaymentMax: 105,
      monthlyPaymentMax: 12000,
      roomCountMin: 2,
      roomCountMax: 3,
      areaMin: undefined as number | undefined,
      areaMax: undefined as number | undefined,
      workLocationId: 'main',
      commuteMaxMinutes: 45,
      commuteMode: 1,
      targetDistricts: [] as string[],
      purchasePurpose: 1,
      urgencyLevel: 2,
    },
    preference: {
      priorityRank: [
        { key: 'commute', label: '通勤便利', icon: '🚇' },
        { key: 'school', label: '学区质量', icon: '🎓' },
        { key: 'price', label: '价格合理', icon: '💰' },
        { key: 'layout', label: '户型方正', icon: '📐' },
        { key: 'environment', label: '小区环境', icon: '🌳' },
        { key: 'potential', label: '升值潜力', icon: '📈' },
      ],
      excludeFloors: [] as string[],
      excludeOrientations: [] as string[],
      mustHaveTags: [] as string[],
    },
    familyCollab: {
      invites: [] as Array<{ phone: string; role: string; status: string }>,
      permission: 'comment',
    },
  });

  const familyTypeOptions = [
    { value: 1, icon: '🧍', label: '单身', tip: '灵活总价' },
    { value: 2, icon: '💑', label: '情侣', tip: '两居优先' },
    { value: 3, icon: '👫', label: '夫妻', tip: '三居改善' },
    { value: 4, icon: '👨‍👩‍👧', label: '有娃家庭', tip: '学区与空间' },
    { value: 5, icon: '👨‍👩‍👧‍👦', label: '三代同堂', tip: '大户型' },
  ];
  const roomOptions = [1, 2, 3, 4, 5, 6].map((v) => ({ label: `${v}室`, value: v }));
  const areaQuickOptions = [
    { label: '不限', min: undefined, max: undefined },
    { label: '50-70㎡', min: 50, max: 70 },
    { label: '70-90㎡', min: 70, max: 90 },
    { label: '90-110㎡', min: 90, max: 110 },
    { label: '110-130㎡', min: 110, max: 130 },
  ];
  const commuteModeOptions = [
    { label: '🚇 地铁', value: 1 },
    { label: '🚌 公交', value: 2 },
    { label: '🚗 开车', value: 3 },
    { label: '🚲 骑行', value: 4 },
    { label: '🚶 步行', value: 5 },
  ];
  const districtOptions = [
    { label: '广陵区', value: 'guangling', center: [119.4585, 32.3945] },
    { label: '邗江区', value: 'hanjiang', center: [119.3976, 32.3774] },
    { label: '江都区', value: 'jiangdu', center: [119.5509, 32.4347] },
    { label: '仪征市', value: 'yizheng', center: [119.1828, 32.2718] },
    { label: '高邮市', value: 'gaoyou', center: [119.4546, 32.7852] },
    { label: '宝应县', value: 'baoying', center: [119.3227, 33.2298] },
    { label: '扬州经开区', value: 'yangzhou_dev', center: [119.426, 32.3132] },
    { label: '生态科技新城', value: 'eco_new', center: [119.525, 32.431] },
  ];
  const districtModeOptions = [
    { label: '标签选择', value: 'tag' },
    { label: '地图框选', value: 'map' },
  ];
  const purchasePurposeOptions = [
    { value: 1, icon: '🏠', label: '自住首套', tip: '首付压力低' },
    { value: 2, icon: '📈', label: '改善换房', tip: '空间升级' },
    { value: 3, icon: '💰', label: '投资', tip: '收益导向' },
    { value: 4, icon: '🎓', label: '学区', tip: '学校优先' },
  ];
  const urgencyOptions = [
    { label: '随便看看', value: 1 },
    { label: '半年内', value: 2 },
    { label: '三个月内', value: 3 },
    { label: '立即买🔥', value: 4 },
  ];
  const excludeFloorOptions = [
    { label: '顶层', value: 'top' },
    { label: '底层', value: 'bottom' },
    { label: '无电梯', value: 'without_elevator' },
  ];
  const excludeOrientationOptions = [
    { label: '朝北', value: 'north' },
    { label: '朝东', value: 'east' },
    { label: '朝西', value: 'west' },
    { label: '东北', value: 'northeast' },
    { label: '西北', value: 'northwest' },
  ];
  const mustHaveTagOptions = [
    { label: '近地铁', value: 'subway' },
    { label: '有电梯', value: 'elevator' },
    { label: '有车位', value: 'parking' },
    { label: '集中供暖', value: 'central_heating' },
    { label: '小区绿化', value: 'green' },
  ];

  const loanPrincipalRange = computed(() => {
    const downPayment = Number(form.userRequirements.downPaymentMax || 0);
    const minWan = Math.max(Number(form.userRequirements.budgetMin || 0) - downPayment, 0);
    const maxWan = Math.max(Number(form.userRequirements.budgetMax || 0) - downPayment, 0);
    return {
      minWan: Math.min(minWan, maxWan),
      maxWan: Math.max(minWan, maxWan),
    };
  });
  const commercialLoanEstimate = computed(() => buildLoanRange(loanPrincipalRange.value.minWan, loanPrincipalRange.value.maxWan, 0.031));
  const fundLoanEstimate = computed(() => buildLoanRange(loanPrincipalRange.value.minWan, loanPrincipalRange.value.maxWan, 0.026));
  const workLocationOptions = computed(() => {
    const text = form.users.workLocationText || '当前设置工作地点';
    const current = [{ label: text, value: 'main' }];
    const existed = historyWorkLocations.value.filter((item) => item.label !== text);
    return [...current, ...existed];
  });
  const selectedDistrictText = computed(() => {
    if (!form.userRequirements.targetDistricts.length) {
      return '未选择';
    }
    const selected = districtOptions
      .filter((item) => form.userRequirements.targetDistricts.includes(item.value))
      .map((item) => item.label);
    return selected.join('、');
  });
  const pageTitle = computed(() => (pageMode.value === 'edit' ? '购房者信息编辑' : '购房者信息录入'));

  async function handleAvatarUpload(file: File) {
    const base64 = await fileToDataUrl(file);
    form.users.avatar = base64;
    return false;
  }

  function formatTime(timestamp: number) {
    return dayjs(timestamp).format('YYYY-MM-DD HH:mm:ss');
  }

  function applyAreaQuick(min?: number, max?: number) {
    form.userRequirements.areaMin = min;
    form.userRequirements.areaMax = max;
  }

  function resetMapLocation() {
    selectedMapLocation.lng = 119.4513;
    selectedMapLocation.lat = 32.3947;
    selectedMapLocation.address = '扬州广陵区文昌花园';
    syncLocationToForm();
  }

  function nextStep() {
    if (!validateStep(currentStep.value)) {
      return;
    }
    currentStep.value += 1;
  }

  function prevStep() {
    currentStep.value = Math.max(0, currentStep.value - 1);
  }

  function validateStep(step: number) {
    if (step === 0) {
      if (!/^1\d{10}$/.test(form.users.phone)) {
        createMessage.warning('请输入正确的11位手机号');
        return false;
      }
      if (!form.users.phone) {
        createMessage.warning('请填写手机号');
        return false;
      }
      if (!form.users.workLocation) {
        createMessage.warning('请选择工作地点');
        return false;
      }
      if (!form.users.familyType) {
        createMessage.warning('请选择家庭结构');
        return false;
      }
    }
    if (step === 1) {
      if (!form.userRequirements.budgetMax) {
        createMessage.warning('请填写预算上限');
        return false;
      }
      if (Number(form.userRequirements.budgetMin) >= Number(form.userRequirements.budgetMax)) {
        createMessage.warning('预算下限必须小于预算上限');
        return false;
      }
      if (Number(form.userRequirements.roomCountMax) < Number(form.userRequirements.roomCountMin)) {
        createMessage.warning('最多居室需大于等于最少居室');
        return false;
      }
      if (
        Number(form.userRequirements.areaMin) > 0 &&
        Number(form.userRequirements.areaMax) > 0 &&
        Number(form.userRequirements.areaMin) >= Number(form.userRequirements.areaMax)
      ) {
        createMessage.warning('面积最大值需大于最小值');
        return false;
      }
      if (!form.userRequirements.commuteMaxMinutes || !form.userRequirements.commuteMode) {
        createMessage.warning('请完善通勤条件');
        return false;
      }
    }
    return true;
  }

  function buildLoanRange(minWan: number, maxWan: number, annualRate: number) {
    const min = calculateMonthlyPayment(minWan, annualRate);
    const max = calculateMonthlyPayment(maxWan, annualRate);
    return {
      min: Math.min(min, max),
      max: Math.max(min, max),
    };
  }

  function calculateMonthlyPayment(principalWan: number, annualRate: number) {
    const principal = Math.max(Number(principalWan || 0), 0) * 10000;
    if (principal <= 0) {
      return 0;
    }
    const monthRate = annualRate / 12;
    const months = 360;
    const payment = (principal * monthRate * Math.pow(1 + monthRate, months)) / (Math.pow(1 + monthRate, months) - 1);
    return Math.round(payment);
  }

  function addInvite() {
    if (!invitePhone.value) {
      createMessage.warning('请输入邀请手机号');
      return;
    }
    const exists = form.familyCollab.invites.some((item) => item.phone === invitePhone.value);
    if (exists) {
      createMessage.warning('该手机号已存在');
      return;
    }
    form.familyCollab.invites.push({
      phone: invitePhone.value,
      role: '家人',
      status: '待确认',
    });
    invitePhone.value = '';
  }

  function removeInvite(phone: string) {
    form.familyCollab.invites = form.familyCollab.invites.filter((item) => item.phone !== phone);
  }

  function resendInvite(phone: string) {
    createMessage.success(`已重新发送邀请：${maskPhone(phone)}`);
  }

  function maskPhone(phone: string) {
    if (!phone || phone.length < 7) return phone;
    return `${phone.slice(0, 3)}****${phone.slice(-4)}`;
  }

  async function submitAll() {
    for (let i = 0; i <= 2; i += 1) {
      if (!validateStep(i)) {
        currentStep.value = i;
        return;
      }
    }
    submitting.value = true;
    try {
      const usersPayload: Record<string, any> = {
        id: editingUserId.value,
        phone: form.users.phone,
        nickname: form.users.nickname || `购房者${Math.floor(Math.random() * 10000)}`,
        avatar: form.users.avatar,
        workLocation: form.users.workLocation,
        familyType: form.users.familyType,
      };
      const usersId = await saveUsers(usersPayload);
      await deactivateOtherRequirements(usersId, editingRequirementId.value);
      const requirementPayload = {
        id: editingRequirementId.value,
        userId: usersId,
        budgetMin: form.userRequirements.budgetMin,
        budgetMax: form.userRequirements.budgetMax,
        downPaymentMax: form.userRequirements.downPaymentMax,
        monthlyPaymentMax: form.userRequirements.monthlyPaymentMax,
        roomCountMin: form.userRequirements.roomCountMin,
        roomCountMax: form.userRequirements.roomCountMax,
        areaMin: form.userRequirements.areaMin,
        areaMax: form.userRequirements.areaMax,
        commuteMaxMinutes: form.userRequirements.commuteMaxMinutes,
        commuteMode: form.userRequirements.commuteMode,
        targetDistricts: JSON.stringify(form.userRequirements.targetDistricts),
        purchasePurpose: form.userRequirements.purchasePurpose,
        urgencyLevel: form.userRequirements.urgencyLevel,
        priorityRank: JSON.stringify(form.preference.priorityRank.map((item) => item.key)),
        excludeFloors: JSON.stringify(form.preference.excludeFloors),
        excludeOrientations: JSON.stringify(form.preference.excludeOrientations),
        mustHaveTags: JSON.stringify(form.preference.mustHaveTags),
        decisionMakers: JSON.stringify(form.familyCollab.invites),
        isActive: 1,
      };
      await saveRequirement(requirementPayload, Boolean(editingRequirementId.value));
      const payload = {
        users: {
          ...usersPayload,
          id: usersId,
        },
        userRequirements: {
          ...requirementPayload,
        },
      };
      createMessage.success(pageMode.value === 'edit' ? '保存成功，已更新购房画像信息' : '提交成功，已生成购房画像');
      draftStore.clearDraft();
      console.log('Requirement submit payload', payload);
      if (sourcePage.value === 'users') {
        router.push('/users/usersList');
      } else {
        router.push('/project/buyerworkbench');
      }
    } finally {
      submitting.value = false;
    }
  }

  function syncLocationToForm() {
    form.users.workLocation = `${selectedMapLocation.lng},${selectedMapLocation.lat}|${selectedMapLocation.address}`;
    form.users.workLocationText = selectedMapLocation.address;
  }

  async function openMapPicker() {
    mapModalVisible.value = true;
  }

  async function handleMapOpenChange(open: boolean) {
    if (!open) {
      return;
    }
    if (mapInitLock.value) {
      return;
    }
    mapInitLock.value = true;
    try {
      await nextTick();
      mapDiag.value = '地图诊断：检测瓦片服务...';
      const tileOk = await checkTileService();
      if (!tileOk) {
        mapDiag.value = '地图诊断：瓦片不可达，已启用地址搜索模式';
        return;
      }
      mapDiag.value = '地图诊断：瓦片可达，加载中...';
      await initMap();
      mapDiag.value = '地图诊断：地图已初始化';
    } catch (error) {
      mapDiag.value = '地图诊断：初始化失败，请使用地址搜索或稍后重试';
    } finally {
      mapInitLock.value = false;
    }
  }

  async function initMap() {
    const T = await loadTdtScript();
    if (!mapInstance.value) {
      mapInstance.value = new T.Map('requirementFormMap');
      mapInstance.value.addEventListener('click', async (event) => {
        const lng = event?.lnglat?.getLng?.();
        const lat = event?.lnglat?.getLat?.();
        if (!lng || !lat) return;
        selectedMapLocation.lng = Number(lng);
        selectedMapLocation.lat = Number(lat);
        selectedMapLocation.address = await reverseGeocode(selectedMapLocation.lng, selectedMapLocation.lat);
        drawMapMarker(T);
      });
    } else {
      mapInstance.value.clearOverLays();
    }
    mapInstance.value.centerAndZoom(new T.LngLat(selectedMapLocation.lng, selectedMapLocation.lat), 13);
    drawMapMarker(T);
    if (typeof mapInstance.value.checkResize === 'function') {
      mapInstance.value.checkResize();
    }
  }

  async function initDistrictMap() {
    if (currentStep.value !== 1 || districtSelectMode.value !== 'map') {
      return;
    }
    const T = await loadTdtScript();
    await nextTick();
    if (!districtMapInstance.value) {
      districtMapInstance.value = new T.Map('districtSelectMap');
      districtMapInstance.value.addEventListener('click', async (event) => {
        const lng = Number(event?.lnglat?.getLng?.() || 0);
        const lat = Number(event?.lnglat?.getLat?.() || 0);
        if (!lng || !lat) {
          return;
        }
        await selectDistrictByLngLat(lng, lat);
      });
    } else {
      districtMapInstance.value.clearOverLays();
    }
    districtMapInstance.value.centerAndZoom(new T.LngLat(119.4513, 32.3947), 11);
    for (const district of districtOptions) {
      const [lng, lat] = district.center;
      const marker = new T.Marker(new T.LngLat(lng, lat));
      marker.addEventListener('click', () => toggleDistrict(district.value));
      districtMapInstance.value.addOverLay(marker);
    }
    if (typeof districtMapInstance.value.checkResize === 'function') {
      districtMapInstance.value.checkResize();
    }
    window.setTimeout(() => {
      if (districtMapInstance.value && typeof districtMapInstance.value.checkResize === 'function') {
        districtMapInstance.value.checkResize();
      }
    }, 120);
  }

  function findNearestDistrict(lng: number, lat: number) {
    let nearest: (typeof districtOptions)[number] | null = null;
    let minDistance = Number.MAX_VALUE;
    for (const item of districtOptions) {
      const [x, y] = item.center;
      const distance = Math.sqrt(Math.pow(x - lng, 2) + Math.pow(y - lat, 2));
      if (distance < minDistance) {
        minDistance = distance;
        nearest = item;
      }
    }
    return nearest;
  }

  async function selectDistrictByLngLat(lng: number, lat: number) {
    const address = await reverseGeocode(lng, lat);
    const codeByAddress = resolveDistrictCodeFromAddress(address);
    if (codeByAddress) {
      toggleDistrict(codeByAddress);
      return;
    }
    const nearest = findNearestDistrict(lng, lat);
    if (nearest) {
      toggleDistrict(nearest.value);
    }
  }

  function resolveDistrictCodeFromAddress(address: string) {
    if (!address) {
      return '';
    }
    const normalized = String(address);
    const mapping: Array<{ code: string; keys: string[] }> = [
      { code: 'guangling', keys: ['广陵区'] },
      { code: 'hanjiang', keys: ['邗江区'] },
      { code: 'jiangdu', keys: ['江都区'] },
      { code: 'yizheng', keys: ['仪征市'] },
      { code: 'gaoyou', keys: ['高邮市'] },
      { code: 'baoying', keys: ['宝应县'] },
      { code: 'yangzhou_dev', keys: ['扬州经济技术开发区', '扬州经开区', '经济技术开发区'] },
      { code: 'eco_new', keys: ['生态科技新城'] },
    ];
    const target = mapping.find((item) => item.keys.some((key) => normalized.includes(key)));
    return target?.code || '';
  }

  function toggleDistrict(code: string) {
    const exists = form.userRequirements.targetDistricts.includes(code);
    if (exists) {
      form.userRequirements.targetDistricts = form.userRequirements.targetDistricts.filter((item) => item !== code);
    } else {
      form.userRequirements.targetDistricts = [...form.userRequirements.targetDistricts, code];
    }
  }

  function drawMapMarker(T: any) {
    if (!mapInstance.value) return;
    if (mapMarker.value) {
      mapInstance.value.removeOverLay(mapMarker.value);
    }
    mapMarker.value = new T.Marker(new T.LngLat(selectedMapLocation.lng, selectedMapLocation.lat));
    mapInstance.value.addOverLay(mapMarker.value);
    mapMarker.value.enableDragging?.();
    mapMarker.value.addEventListener?.('dragend', async (event) => {
      const lng = Number(event?.lnglat?.getLng?.());
      const lat = Number(event?.lnglat?.getLat?.());
      if (!lng || !lat) {
        return;
      }
      selectedMapLocation.lng = lng;
      selectedMapLocation.lat = lat;
      selectedMapLocation.address = await reverseGeocode(lng, lat);
    });
  }

  async function searchMapAddress() {
    if (!mapSearchKeyword.value.trim()) {
      createMessage.warning('请输入地址关键词');
      return;
    }
    const result = await geocodeByKeyword(mapSearchKeyword.value.trim());
    if (!result) {
      createMessage.warning('未找到该地址，请换一个关键词');
      return;
    }
    selectedMapLocation.lng = result.lng;
    selectedMapLocation.lat = result.lat;
    selectedMapLocation.address = result.address;
    if (mapInstance.value) {
      const T = await loadTdtScript();
      mapInstance.value.centerAndZoom(new T.LngLat(result.lng, result.lat), 15);
      drawMapMarker(T);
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
    } catch (error) {
      console.error(error);
    }
    try {
      const postStr = encodeURIComponent(JSON.stringify({ keyWord: keyword, queryType: '1', start: '0', count: '10', level: 12 }));
      const res = await fetch(`https://api.tianditu.gov.cn/v2/search?postStr=${postStr}&type=query&tk=${TDT_TK}`);
      const data = await res.json();
      const candidate = data?.pois?.[0] || data?.result?.pois?.[0];
      const point = extractLngLat(candidate);
      if (point) {
        return { ...point, address: candidate?.name || candidate?.address || keyword };
      }
    } catch (error) {
      console.error(error);
    }
    return null;
  }

  function extractLngLat(source: any): { lng: number; lat: number } | null {
    if (!source) return null;
    const candidates = [
      source?.location,
      source?.result?.location,
      source?.lonlat,
      source,
    ];
    for (const item of candidates) {
      if (!item) continue;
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

  function confirmMapLocation() {
    syncLocationToForm();
    mapModalVisible.value = false;
  }

  async function loadTdtScript() {
    const win = window as any;
    if (win.T && win.T.Map && win.T.LngLat) return win.T;
    if (tdtScriptPromise) return tdtScriptPromise;
    tdtScriptPromise = new Promise<any>((resolve, reject) => {
      const id = 'requirement-form-tdt';
      let script = document.getElementById(id) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.id = id;
        script.src = `https://api.tianditu.gov.cn/api?v=4.0&tk=${TDT_TK}&_t=${Date.now()}`;
        script.async = true;
        document.body.appendChild(script);
      }
      script.onerror = () => reject(new Error('map load error'));
      const start = Date.now();
      const timer = window.setInterval(() => {
        if (win.T && win.T.Map && win.T.LngLat) {
          window.clearInterval(timer);
          resolve(win.T);
          return;
        }
        if (Date.now() - start > 10000) {
          window.clearInterval(timer);
          reject(new Error('map timeout'));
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
      const img = new Image();
      const timer = window.setTimeout(() => resolve(false), 5000);
      img.onload = () => {
        window.clearTimeout(timer);
        resolve(true);
      };
      img.onerror = () => {
        window.clearTimeout(timer);
        resolve(false);
      };
      img.src = `https://t0.tianditu.gov.cn/DataServer?T=vec_w&x=26986&y=12378&l=15&tk=${TDT_TK}`;
    });
  }

  function loadDraft() {
    if (!draftStore.draft || Object.keys(draftStore.draft).length === 0) {
      return;
    }
    Object.assign(form.users, draftStore.draft.users || {});
    Object.assign(form.userRequirements, draftStore.draft.userRequirements || {});
    Object.assign(form.preference, draftStore.draft.preference || {});
    Object.assign(form.familyCollab, draftStore.draft.familyCollab || {});
  }

  function scheduleDraftSave() {
    if (saveTimer) {
      window.clearTimeout(saveTimer);
    }
    saveTimer = window.setTimeout(() => {
      draftStore.setDraft(JSON.parse(JSON.stringify(form)));
    }, 400);
  }

  onMounted(() => {
    resolvePageMode();
    if (pageMode.value === 'edit' && editingUserId.value) {
      loadEditingData(editingUserId.value);
    } else {
      loadDraft();
      if (form.users.workLocation) {
        collectWorkLocationOption(form.users.workLocation);
      }
    }
    budgetRange.value = [Number(form.userRequirements.budgetMin || 100), Number(form.userRequirements.budgetMax || 300)];
  });

  function resolvePageMode() {
    const mode = String(route.query.mode || 'add');
    pageMode.value = mode === 'edit' ? 'edit' : 'add';
    sourcePage.value = String(route.query.from || '');
    const id = Number(route.query.userId || 0);
    editingUserId.value = id > 0 ? id : undefined;
  }

  async function loadEditingData(userId: number) {
    try {
      const userRes = await defHttp.get({ url: '/users/users/queryById', params: { id: userId } });
      const user = userRes?.result || userRes;
      if (user) {
        form.users.phone = user.phone || '';
        form.users.nickname = user.nickname || '';
        form.users.avatar = user.avatar || '';
        form.users.familyType = Number(user.familyType || 0) || undefined;
        if (user.workLocation) {
          applyWorkLocationFromString(String(user.workLocation));
        }
        collectWorkLocationOption(user.workLocation);
      }
      const reqRes = await defHttp.get({
        url: '/userrequirements/userrequirements/list',
        params: { userId, isActive: 1, pageNo: 1, pageSize: 1, column: 'id', order: 'desc' },
      });
      const req = reqRes?.result?.records?.[0];
      if (req) {
        editingRequirementId.value = Number(req.id);
        form.userRequirements.budgetMin = Number(req.budgetMin || form.userRequirements.budgetMin);
        form.userRequirements.budgetMax = Number(req.budgetMax || form.userRequirements.budgetMax);
        form.userRequirements.downPaymentMax = Number(req.downPaymentMax || form.userRequirements.downPaymentMax);
        form.userRequirements.monthlyPaymentMax = Number(req.monthlyPaymentMax || form.userRequirements.monthlyPaymentMax);
        form.userRequirements.roomCountMin = Number(req.roomCountMin || form.userRequirements.roomCountMin);
        form.userRequirements.roomCountMax = Number(req.roomCountMax || form.userRequirements.roomCountMax);
        form.userRequirements.areaMin = req.areaMin != null ? Number(req.areaMin) : undefined;
        form.userRequirements.areaMax = req.areaMax != null ? Number(req.areaMax) : undefined;
        form.userRequirements.commuteMaxMinutes = Number(req.commuteMaxMinutes || form.userRequirements.commuteMaxMinutes);
        form.userRequirements.commuteMode = Number(req.commuteMode || form.userRequirements.commuteMode);
        form.userRequirements.purchasePurpose = Number(req.purchasePurpose || form.userRequirements.purchasePurpose);
        form.userRequirements.urgencyLevel = Number(req.urgencyLevel || form.userRequirements.urgencyLevel);
        form.userRequirements.targetDistricts = safeParseStringArray(req.targetDistricts);
        applyPreferenceFromRequirement(req);
      }
    } catch (error) {
      createMessage.warning('编辑数据加载失败，可继续手动填写');
    }
  }

  function applyWorkLocationFromString(workLocation: string) {
    form.users.workLocation = workLocation;
    const [point, address] = workLocation.split('|');
    form.users.workLocationText = address || workLocation;
    const nums = point?.match(/-?\d+(?:\.\d+)?/g);
    if (nums && nums.length >= 2) {
      selectedMapLocation.lng = Number(nums[0]);
      selectedMapLocation.lat = Number(nums[1]);
      selectedMapLocation.address = address || `${nums[0]},${nums[1]}`;
    }
  }

  function collectWorkLocationOption(workLocation: string) {
    if (!workLocation) {
      return;
    }
    const parts = String(workLocation).split('|');
    const label = parts[1] || String(workLocation);
    const exists = historyWorkLocations.value.some((item) => item.label === label);
    if (!exists) {
      historyWorkLocations.value = [...historyWorkLocations.value, { label, value: workLocation }];
    }
  }

  function applyPreferenceFromRequirement(req: Record<string, any>) {
    const rank = safeParseStringArray(req.priorityRank);
    if (rank.length) {
      const orderMap = new Map(rank.map((key, idx) => [key, idx]));
      form.preference.priorityRank = [...form.preference.priorityRank].sort((a, b) => {
        const aIndex = orderMap.has(a.key) ? Number(orderMap.get(a.key)) : 999;
        const bIndex = orderMap.has(b.key) ? Number(orderMap.get(b.key)) : 999;
        return aIndex - bIndex;
      });
    }
    form.preference.excludeFloors = safeParseStringArray(req.excludeFloors);
    form.preference.excludeOrientations = safeParseStringArray(req.excludeOrientations);
    form.preference.mustHaveTags = safeParseStringArray(req.mustHaveTags);
    const decisionMakers = safeParseArray(req.decisionMakers);
    if (decisionMakers.length) {
      form.familyCollab.invites = decisionMakers;
    }
  }

  function safeParseStringArray(raw: any): string[] {
    const parsed = safeParseArray(raw);
    return parsed.filter((item) => typeof item === 'string');
  }

  function safeParseArray(raw: any): any[] {
    if (Array.isArray(raw)) {
      return raw;
    }
    if (!raw) {
      return [];
    }
    try {
      const parsed = JSON.parse(String(raw));
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  async function saveUsers(payload: Record<string, any>) {
    if (pageMode.value === 'edit' && editingUserId.value) {
      await defHttp.post({ url: '/users/users/edit', params: payload });
      return Number(editingUserId.value);
    }
    await defHttp.post({ url: '/users/users/add', params: payload });
    const listRes = await defHttp.get({
      url: '/users/users/list',
      params: { phone: payload.phone, pageNo: 1, pageSize: 1, column: 'id', order: 'desc' },
    });
    const id = Number(listRes?.result?.records?.[0]?.id || 0);
    if (!id) {
      throw new Error('用户ID获取失败');
    }
    editingUserId.value = id;
    return id;
  }

  async function deactivateOtherRequirements(userId: number, keepId?: number) {
    const reqListRes = await defHttp.get({
      url: '/userrequirements/userrequirements/list',
      params: { userId, pageNo: 1, pageSize: 200, column: 'id', order: 'desc' },
    });
    const records = reqListRes?.result?.records || [];
    for (const item of records) {
      if (keepId && Number(item.id) === Number(keepId)) {
        continue;
      }
      if (Number(item.isActive) === 1) {
        await defHttp.post({
          url: '/userrequirements/userrequirements/edit',
          params: { ...item, isActive: 0 },
        });
      }
    }
  }

  async function saveRequirement(payload: Record<string, any>, isUpdate: boolean) {
    const url = isUpdate ? '/userrequirements/userrequirements/edit' : '/userrequirements/userrequirements/add';
    await defHttp.post({ url, params: payload });
  }

  async function autoLoadFromPhone(phone: string) {
    if (pageMode.value === 'edit') {
      return;
    }
    if (!/^1\d{10}$/.test(phone)) {
      return;
    }
    if (lastAutoLoadPhone.value === phone) {
      return;
    }
    lastAutoLoadPhone.value = phone;
    try {
      const userListRes = await defHttp.get({
        url: '/users/users/list',
        params: { phone, pageNo: 1, pageSize: 1, column: 'id', order: 'desc' },
      });
      const user = userListRes?.result?.records?.[0];
      if (!user?.id) {
        return;
      }
      editingUserId.value = Number(user.id);
      form.users.nickname = form.users.nickname || user.nickname || '';
      form.users.avatar = form.users.avatar || user.avatar || '';
      form.users.familyType = form.users.familyType || (Number(user.familyType || 0) || undefined);
      if (user.workLocation && !form.users.workLocation) {
        applyWorkLocationFromString(String(user.workLocation));
      }
      collectWorkLocationOption(user.workLocation);
      const reqRes = await defHttp.get({
        url: '/userrequirements/userrequirements/list',
        params: { userId: user.id, isActive: 1, pageNo: 1, pageSize: 1, column: 'id', order: 'desc' },
      });
      const req = reqRes?.result?.records?.[0];
      if (!req) {
        return;
      }
      if (!form.userRequirements.targetDistricts.length) {
        form.userRequirements.targetDistricts = safeParseStringArray(req.targetDistricts);
      }
      if (!form.userRequirements.commuteMaxMinutes) {
        form.userRequirements.commuteMaxMinutes = Number(req.commuteMaxMinutes || 45);
      }
    } catch (error) {}
  }

  function fileToDataUrl(file: File) {
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('读取头像失败'));
      reader.readAsDataURL(file);
    });
  }

  watch(
    () => form,
    () => {
      scheduleDraftSave();
    },
    { deep: true },
  );

  watch(
    () => budgetRange.value,
    (val) => {
      if (!Array.isArray(val) || val.length !== 2) {
        return;
      }
      form.userRequirements.budgetMin = Number(val[0]);
      form.userRequirements.budgetMax = Number(val[1]);
    },
    { deep: true },
  );

  watch(
    () => [form.userRequirements.budgetMin, form.userRequirements.budgetMax],
    ([min, max]) => {
      const nextMin = Number(min || 0);
      const nextMax = Number(max || 0);
      if (budgetRange.value[0] !== nextMin || budgetRange.value[1] !== nextMax) {
        budgetRange.value = [nextMin, nextMax];
      }
    },
  );

  watch(
    () => mapModalVisible.value,
    async (open) => {
      if (!open) {
        return;
      }
      await handleMapOpenChange(true);
    },
  );

  watch(
    () => form.users.phone,
    (phone) => {
      autoLoadFromPhone(String(phone || ''));
    },
  );

  watch(
    () => form.userRequirements.workLocationId,
    (val) => {
      if (!val || val === 'main') {
        return;
      }
      applyWorkLocationFromString(String(val));
      form.userRequirements.workLocationId = 'main';
    },
  );

  watch(
    () => [currentStep.value, districtSelectMode.value],
    async ([step, mode]) => {
      if (step === 1 && mode === 'map') {
        await initDistrictMap();
      }
    },
  );
</script>

<style lang="less" scoped>
  .requirement-form-page {
    min-height: calc(100vh - 120px);
    background: #f4f7fb;
    padding: 16px;
  }

  .header-card {
    border-radius: 14px;
    margin-bottom: 12px;
  }

  .header-title {
    color: #1e3a5f;
    font-size: 20px;
    font-weight: 700;
    margin-bottom: 10px;
  }

  .saved-tip {
    margin-top: 8px;
    color: #64748b;
    font-size: 12px;
  }

  .content-card {
    border-radius: 14px;
  }

  .location-row {
    display: flex;
    gap: 8px;
  }

  .location-row :deep(.ant-input) {
    flex: 1;
  }

  .family-cards,
  .purpose-cards {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 10px;
  }

  .purpose-cards {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .family-card,
  .purpose-card {
    border: 1px solid #dbe3ef;
    border-radius: 12px;
    padding: 10px;
    cursor: pointer;
    background: #fff;
    text-align: center;
  }

  .family-card.active,
  .purpose-card.active {
    border-color: #ff6b35;
    box-shadow: 0 0 0 2px rgba(255, 107, 53, 0.16);
  }

  .family-icon,
  .purpose-icon {
    font-size: 22px;
  }

  .family-name,
  .purpose-label {
    margin-top: 6px;
    color: #1e3a5f;
    font-weight: 600;
  }

  .family-tip,
  .purpose-tip {
    color: #64748b;
    font-size: 12px;
    margin-top: 4px;
  }

  .hint-line {
    color: #ff6b35;
    font-size: 13px;
    margin-top: -8px;
    margin-bottom: 8px;
  }

  .district-box {
    border: 1px dashed #dbe3ef;
    border-radius: 10px;
    padding: 10px 12px;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }

  .district-selected-text {
    color: #1e3a5f;
    font-size: 13px;
  }

  .district-map {
    height: 240px;
    border: 1px solid #dbe5f0;
    border-radius: 10px;
    overflow: hidden;
  }

  .drag-item {
    display: flex;
    align-items: center;
    gap: 10px;
    border: 1px solid #e5e7eb;
    border-radius: 10px;
    padding: 10px 12px;
    margin-bottom: 8px;
    background: #fff;
  }

  .drag-handle {
    cursor: move;
    color: #64748b;
  }

  .drag-index {
    width: 20px;
    color: #1e3a5f;
    font-weight: 700;
  }

  .drag-label {
    flex: 1;
    color: #1e3a5f;
  }

  .invite-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .invite-item {
    border: 1px solid #e5e7eb;
    border-radius: 10px;
    background: #fff;
    padding: 10px 12px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .footer-actions {
    margin-top: 16px;
    text-align: right;
  }

  .map-tip-row {
    margin-top: 10px;
    margin-bottom: 4px;
    color: #64748b;
    font-size: 12px;
  }

  .map-diag {
    margin-bottom: 8px;
    color: #1e3a5f;
    font-size: 12px;
  }

  .map-box {
    height: 430px;
    border: 1px solid #dbe5f0;
    border-radius: 10px;
    overflow: hidden;
  }

  @media (max-width: 1200px) {
    .family-cards {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .purpose-cards {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
</style>
