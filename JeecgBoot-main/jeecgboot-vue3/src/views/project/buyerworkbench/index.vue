<template>
  <div class="buyer-workbench">
    <div class="toolbar">
      <a-space>
        <a-input-number v-model:value="queryUserId" :min="1" :precision="0" :controls="false" />
        <a-button type="primary" @click="loadDashboard">刷新工作台</a-button>
        <a-button class="tablet-btn" @click="toggleLeft">切换左栏</a-button>
        <a-button class="tablet-btn" @click="toggleRight">切换右栏</a-button>
      </a-space>
    </div>
    <a-spin :spinning="loading">
      <div class="workspace-shell">
        <div class="layout">
        <aside class="left-panel" :class="{ collapsed: !leftVisible }">
          <a-card :bordered="false" class="soft-card user-card">
            <div class="user-title">{{ dashboard.nickname || '购房者' }}</div>
            <div class="user-subtitle">用户ID：{{ dashboard.userId || queryUserId }}</div>
            <div class="user-meta">
              <span>最近看房：{{ formatDate(dashboard.lastViewedAt) }}</span>
              <span>最近签约：{{ formatDate(dashboard.lastSignDate) }}</span>
            </div>
            <div class="user-kpis">
              <div class="user-kpi-item">
                <div class="kpi-label">累计看房</div>
                <div class="kpi-value">{{ dashboard.totalViewingRecords || 0 }}</div>
              </div>
              <div class="user-kpi-item">
                <div class="kpi-label">意向房源</div>
                <div class="kpi-value">{{ dashboard.intentionCount || 0 }}</div>
              </div>
              <div class="user-kpi-item">
                <div class="kpi-label">已签约</div>
                <div class="kpi-value">{{ dashboard.signedCount || 0 }}</div>
              </div>
              <div class="user-kpi-item">
                <div class="kpi-label">今日行程</div>
                <div class="kpi-value">{{ todayTimeline.length || 0 }}</div>
              </div>
            </div>
          </a-card>
          <a-card :bordered="false" class="soft-card nav-card" title="快捷入口">
            <a-space direction="vertical" style="width: 100%">
              <a-button block @click="goTo('/userrequirements/userrequirementsList')">我的需求</a-button>
              <a-button block @click="goTo('/piewingrecords/piewingrecordsList')">看房记录</a-button>
              <a-button block @click="goTo('/decisioncomparisons/decisioncomparisonsList')">对比决策</a-button>
            </a-space>
            <div class="nav-tip">建议：先看今日行程，再进入对比决策</div>
          </a-card>
        </aside>

        <main class="center-panel">
          <section class="data-cards">
            <a-card v-for="item in cardItems" :key="item.key" :bordered="false" class="soft-card metric-card">
              <div class="metric-label">{{ item.label }}</div>
              <div class="metric-value">{{ animatedValues[item.key] }}</div>
            </a-card>
          </section>
          <a-card :bordered="false" class="soft-card map-card" title="天地图地图">
            <div id="tdtMap" class="tdt-map"></div>
            <div class="map-actions">
              <a-select
                v-model:value="selectedSnapshotIds"
                mode="multiple"
                style="width: 100%"
                placeholder="选择房源进行批量通勤测算"
                :options="mapPointOptions"
              />
              <a-space>
                <a-button type="primary" @click="drawBatchCommuteLines">批量测算通勤</a-button>
                <a-button @click="planSelectedRoute">规划路线</a-button>
              </a-space>
            </div>
            <div v-if="selectedPointCard" class="selected-card">
              <div class="selected-title">{{ selectedPointCard.title || '未命名房源' }}</div>
              <div class="selected-row">价格：{{ selectedPointCard.totalPrice || '--' }} 万元</div>
              <div class="selected-row">评分：{{ selectedPointCard.overallRating || '--' }}</div>
              <div class="selected-row">通勤：{{ selectedPointCard.commuteLabel }}</div>
            </div>
            <div v-if="mapTip" class="map-tip">{{ mapTip }}</div>
          </a-card>
          <a-card :bordered="false" class="soft-card" title="今日看房日程">
            <a-timeline>
              <a-timeline-item v-for="item in todayTimeline" :key="item.recordId">
                <div class="timeline-item">
                  <div class="timeline-title">{{ item.timeText }} {{ item.title || '未命名房源' }}</div>
                  <a-space>
                    <a-button size="small" @click="navigateToHouse(item)">导航</a-button>
                    <a-button size="small" @click="markLate(item)">标记迟到</a-button>
                    <a-button size="small" @click="writeScheduleNote(item)">写笔记</a-button>
                  </a-space>
                </div>
              </a-timeline-item>
            </a-timeline>
          </a-card>
          <a-card :bordered="false" class="soft-card" title="最近看房速览">
            <div class="recent-scroll">
              <div v-for="item in dashboard.recentViewings || []" :key="item.recordId" class="recent-card">
                <div class="recent-cover" :style="{ backgroundImage: `url(${item.coverImage || ''})` }"></div>
                <div class="recent-name">{{ item.communityName || item.title || '未命名小区' }}</div>
                <div class="recent-rating">你的评分：{{ item.overallRating || '--' }}</div>
                <a-space size="small">
                  <a-button size="small" @click="viewRecordDetail(item)">查看详情</a-button>
                  <a-button size="small" @click="addToComparison(item)">加入对比</a-button>
                  <a-dropdown>
                    <a-button size="small">标记决策状态</a-button>
                    <template #overlay>
                      <a-menu @click="({ key }) => updateDecision(item, Number(key))">
                        <a-menu-item key="1">有意向</a-menu-item>
                        <a-menu-item key="3">已排除</a-menu-item>
                        <a-menu-item key="4">已签约</a-menu-item>
                      </a-menu>
                    </template>
                  </a-dropdown>
                </a-space>
              </div>
            </div>
          </a-card>
          <a-card :bordered="false" class="soft-card" title="候选清单（决策中）">
            <div class="candidate-line">
              <span>已看 {{ candidateSummary.viewedCount }} 套</span>
              <span>意向 {{ candidateSummary.intentionCount }} 套</span>
              <span>待决策 {{ candidateSummary.pendingDecisionCount }} 套</span>
            </div>
            <a-progress :percent="candidatePercent" stroke-color="#ff6b35" />
            <a-button type="primary" block @click="goToComparison">一键生成对比</a-button>
          </a-card>
          <a-card :bordered="false" class="soft-card" title="待办提醒">
            <div v-if="todoReminders.length === 0" class="todo-item">暂无待办，当前流程进度正常。</div>
            <div v-for="item in todoReminders" :key="`${item.trackId}-${item.content}`" class="todo-item" :class="{ urgent: item.urgent }">
              <span>{{ item.daysLeft }}天后需{{ item.content }}</span>
            </div>
          </a-card>
        </main>

        <aside class="right-panel" :class="{ collapsed: !rightVisible }">
          <a-card :bordered="false" class="soft-card" title="AI分析洞察">
            <div class="analysis-toolbar">
              <a-space>
                <a-button type="primary" @click="refreshAnalysis">刷新分析</a-button>
                <a-button @click="exportPdfReport">导出PDF报告</a-button>
              </a-space>
            </div>
            <a-space direction="vertical" style="width: 100%">
              <div v-for="(item, idx) in aiHighlights" :key="idx" class="insight-item highlight-item">{{ item }}</div>
            </a-space>
            <a-collapse v-model:activeKey="activePanels" class="analysis-collapse">
              <a-collapse-panel key="efficiency" header="看房效率分析">
                <div class="metric-line">
                  <span>本月看房：{{ aiAnalysis.thisMonthViewingCount || 0 }}</span>
                  <span>上月：{{ aiAnalysis.lastMonthViewingCount || 0 }}</span>
                  <span class="highlight-text">增长率：{{ formatPercent(aiAnalysis.viewingGrowthRate) }}</span>
                </div>
                <div class="metric-line">
                  <span>平均看房时长：{{ aiAnalysis.avgViewingDuration || 0 }} 分钟</span>
                  <span>意向率：{{ formatPercent(aiAnalysis.intentionRate) }}</span>
                  <span>已排除率：{{ formatPercent(aiAnalysis.excludeRate) }}</span>
                </div>
                <div ref="funnelRef" class="chart-box"></div>
              </a-collapse-panel>
              <a-collapse-panel key="budget" header="预算健康度">
                <div class="metric-line">
                  <span>预算区间：{{ aiAnalysis.budgetMin || 0 }} - {{ aiAnalysis.budgetMax || 0 }} 万元</span>
                  <span>看房均价：{{ aiAnalysis.viewedAvgPrice || 0 }} 万元</span>
                  <span>区域均价：{{ aiAnalysis.districtAvgPrice || 0 }} 万元</span>
                </div>
                <div class="highlight-text">{{ aiAnalysis.budgetAdvice }}</div>
                <div ref="budgetScatterRef" class="chart-box"></div>
              </a-collapse-panel>
              <a-collapse-panel key="commute" header="通勤分析">
                <div class="metric-line">
                  <span>地铁覆盖度：{{ formatPercent(aiAnalysis.subwayCoverageRate) }}</span>
                </div>
                <div ref="commutePieRef" class="chart-box"></div>
                <div class="top-title">最优通勤房源TOP3</div>
                <div v-for="item in aiAnalysis.topCommuteHouses || []" :key="item.snapshotId" class="todo-item">
                  {{ item.title }} - {{ item.commuteInfo }}
                </div>
              </a-collapse-panel>
              <a-collapse-panel key="preference" header="偏好挖掘">
                <div class="metric-line">
                  <span v-for="tag in aiAnalysis.preferenceTags || []" :key="tag" class="highlight-text">{{ tag }}</span>
                </div>
                <div class="highlight-text">{{ aiAnalysis.contradictionReminder }}</div>
                <div ref="radarRef" class="chart-box"></div>
              </a-collapse-panel>
              <a-collapse-panel key="market" header="市场时机建议">
                <div class="metric-line">
                  <span>平均挂牌天数：{{ aiAnalysis.avgListingDays || 0 }}</span>
                </div>
                <div class="highlight-text">{{ aiAnalysis.marketAdvice }}</div>
                <div ref="marketLineRef" class="chart-box"></div>
              </a-collapse-panel>
            </a-collapse>
          </a-card>
          <a-card :bordered="false" class="soft-card" title="决策状态分布">
            <div v-for="item in decisionProgress" :key="item.label" class="progress-line">
              <span>{{ item.label }}</span>
              <span>{{ item.count }}</span>
              <div class="progress-bg">
                <div class="progress-bar" :style="{ width: `${item.percent}%` }"></div>
              </div>
            </div>
          </a-card>
          <a-card :bordered="false" class="soft-card" title="待办提醒">
            <a-space direction="vertical" style="width: 100%">
              <div v-for="todo in reminders" :key="todo" class="todo-item">{{ todo }}</div>
            </a-space>
          </a-card>
          <a-card :bordered="false" class="soft-card" title="推荐房源">
            <a-table :data-source="dashboard.recommendations" :columns="recommendColumns" :pagination="false" rowKey="recommendationId" size="small" />
          </a-card>
        </aside>
        </div>
      </div>
    </a-spin>
  </div>
</template>

<script lang="ts" name="project-buyerworkbench" setup>
  import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref } from 'vue';
  import { useRoute, useRouter } from 'vue-router';
  import dayjs from 'dayjs';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { useECharts } from '/@/hooks/web/useECharts';
  import { getDashboard, saveCommuteInfo, updateViewingRecord } from './buyerworkbench.api';
  import { getDecisionStatusText, getFeedbackText } from './buyerworkbench.data';

  defineOptions({
    name: 'BuyerWorkbenchPage',
  });

  const TDT_TK = 'dabe88526e20d31a837cbd6bcc8ae31b';
  const DEFAULT_CENTER = { lng: 119.4513, lat: 32.3947 };
  const DEFAULT_CENTER_NAME = '扬州广陵区文昌花园';
  const route = useRoute();
  const router = useRouter();
  const { createMessage } = useMessage();
  const loading = ref(false);
  const leftVisible = ref(true);
  const rightVisible = ref(true);
  const mapTip = ref('地图准备中...');
  const queryUserId = ref(Number(route.query.userId || 1));
  const selectedSnapshotIds = ref<Array<number>>([]);
  const selectedMapPoint = ref<any>(null);
  const mapInstance = ref<any>(null);
  const mapOverlays = ref<any[]>([]);
  const pulseTimer = ref<number>(0);
  const activePanels = ref<Array<string>>(['efficiency', 'budget', 'commute', 'preference', 'market']);
  const funnelRef = ref<HTMLDivElement | null>(null);
  const budgetScatterRef = ref<HTMLDivElement | null>(null);
  const commutePieRef = ref<HTMLDivElement | null>(null);
  const radarRef = ref<HTMLDivElement | null>(null);
  const marketLineRef = ref<HTMLDivElement | null>(null);
  const { setOptions: setFunnelOptions } = useECharts(funnelRef as any);
  const { setOptions: setBudgetScatterOptions } = useECharts(budgetScatterRef as any);
  const { setOptions: setCommutePieOptions } = useECharts(commutePieRef as any);
  const { setOptions: setRadarOptions } = useECharts(radarRef as any);
  const { setOptions: setMarketLineOptions } = useECharts(marketLineRef as any);

  const dashboard = reactive<any>({
    userId: null,
    nickname: '',
    totalViewingRecords: 0,
    intentionCount: 0,
    signedCount: 0,
    averageRating: 0,
    upcomingScheduleCount: 0,
    recommendationCount: 0,
    lastViewedAt: null,
    lastSignDate: null,
    workLocation: '',
    upcomingSchedules: [],
    recommendations: [],
    decisionStats: [],
    mapPoints: [],
    todaySchedules: [],
    recentViewings: [],
    candidateSummary: {
      viewedCount: 0,
      intentionCount: 0,
      pendingDecisionCount: 0,
    },
    todoReminders: [],
    aiAnalysis: {
      thisMonthViewingCount: 0,
      lastMonthViewingCount: 0,
      viewingGrowthRate: 0,
      avgViewingDuration: 0,
      intentionRate: 0,
      excludeRate: 0,
      viewingFunnel: [],
      budgetMin: 0,
      budgetMax: 0,
      viewedAvgPrice: 0,
      districtAvgPrice: 0,
      budgetScatter: [],
      budgetAdvice: '',
      commuteDistribution: [],
      subwayCoverageRate: 0,
      topCommuteHouses: [],
      preferenceRadar: [],
      preferenceTags: [],
      contradictionReminder: '',
      marketTrend: [],
      avgListingDays: 0,
      marketAdvice: '',
      highlightInsights: [],
    },
  });

  const animatedValues = reactive<any>({
    totalViewingRecords: 0,
    intentionCount: 0,
    signedCount: 0,
    averageRating: 0,
    upcomingScheduleCount: 0,
    recommendationCount: 0,
  });

  const cardItems = computed(() => [
    { key: 'totalViewingRecords', label: '累计看房' },
    { key: 'intentionCount', label: '意向房源' },
    { key: 'signedCount', label: '已签约' },
    { key: 'averageRating', label: '平均评分' },
    { key: 'upcomingScheduleCount', label: '待执行日程' },
    { key: 'recommendationCount', label: '推荐池规模' },
  ]);

  const recommendColumns = [
    { title: '房源', dataIndex: 'title' },
    { title: '区域', dataIndex: 'district' },
    { title: '匹配分', dataIndex: 'matchScore' },
    {
      title: '反馈',
      dataIndex: 'userFeedback',
      customRender: ({ text }) => getFeedbackText(text),
    },
  ];

  const decisionProgress = computed(() => {
    const total = (dashboard.decisionStats || []).reduce((sum, item) => sum + Number(item.recordCount || 0), 0) || 1;
    return (dashboard.decisionStats || []).map((item) => {
      const count = Number(item.recordCount || 0);
      return {
        label: getDecisionStatusText(item.decisionStatus),
        count,
        percent: Math.round((count / total) * 100),
      };
    });
  });

  const insights = computed(() => {
    const avg = Number(dashboard.averageRating || 0);
    const signRate = dashboard.totalViewingRecords
      ? Math.round((Number(dashboard.signedCount || 0) / Number(dashboard.totalViewingRecords || 1)) * 100)
      : 0;
    return [
      `当前看房评分均值为 ${avg.toFixed(2)}，建议优先复盘评分≥4分房源的共性。`,
      `签约转化率约 ${signRate}% ，可重点跟进有意向且尚未二次复看的房源。`,
      `未来待执行日程 ${dashboard.upcomingScheduleCount || 0} 条，建议按通勤和总价分批看房。`,
    ];
  });

  const reminders = computed(() => {
    const scheduleTips = (dashboard.upcomingSchedules || []).slice(0, 3).map((item) => {
      return `${formatDate(item.startTime || item.scheduleDate)} - 完成日程确认`;
    });
    if (!scheduleTips.length) {
      return ['暂无待办，建议从推荐列表选择2套高匹配房源发起预约。'];
    }
    return scheduleTips;
  });

  const aiAnalysis = computed(() => dashboard.aiAnalysis || {});

  const aiHighlights = computed(() => {
    const list = aiAnalysis.value.highlightInsights || [];
    if (!list.length) {
      return insights.value;
    }
    return list;
  });

  const mapPointOptions = computed(() => {
    return (dashboard.mapPoints || [])
      .filter((item) => item.snapshotId)
      .map((item) => ({
        value: item.snapshotId,
        label: `${item.title || '未命名房源'} · ${item.markerType === 'VIEWED' ? '已看房' : '推荐房源'}`,
      }));
  });

  const selectedPointCard = computed(() => {
    if (!selectedMapPoint.value) {
      return null;
    }
    const work = parseLocation(dashboard.workLocation);
    const target = parseLocation(selectedMapPoint.value.location);
    const distance = work && target ? calcDistanceKm(work, target) : 0;
    const minutes = estimateCommuteMinutes(distance);
    return {
      ...selectedMapPoint.value,
      commuteLabel: `${distance.toFixed(2)}km / 约${minutes}分钟`,
    };
  });

  const todayTimeline = computed(() => {
    return (dashboard.todaySchedules || []).map((item) => ({
      ...item,
      timeText: dayjs(item.plannedTime).format('HH:mm'),
    }));
  });

  const candidateSummary = computed(() => {
    return dashboard.candidateSummary || {
      viewedCount: 0,
      intentionCount: 0,
      pendingDecisionCount: 0,
    };
  });

  const candidatePercent = computed(() => {
    const viewed = Number(candidateSummary.value.viewedCount || 0);
    const intention = Number(candidateSummary.value.intentionCount || 0);
    if (!viewed) {
      return 0;
    }
    return Math.min(100, Math.round((intention / viewed) * 100));
  });

  const todoReminders = computed(() => {
    return dashboard.todoReminders || [];
  });

  /**
   * 拉取工作台数据并触发数字动画。
   */
  async function loadDashboard() {
    loading.value = true;
    try {
      const res = await getDashboard({
        userId: queryUserId.value,
        scheduleLimit: 5,
        recommendationLimit: 6,
      });
      Object.assign(dashboard, res || {});
      animateNumber('totalViewingRecords', Number(dashboard.totalViewingRecords || 0));
      animateNumber('intentionCount', Number(dashboard.intentionCount || 0));
      animateNumber('signedCount', Number(dashboard.signedCount || 0));
      animateNumber('averageRating', Number(dashboard.averageRating || 0), true);
      animateNumber('upcomingScheduleCount', Number(dashboard.upcomingScheduleCount || 0));
      animateNumber('recommendationCount', Number(dashboard.recommendationCount || 0));
      syncTodayRouteSelection();
      await nextTick();
      await renderTdtMap();
      renderAiCharts();
    } finally {
      loading.value = false;
    }
  }

  function renderAiCharts() {
    renderFunnelChart();
    renderBudgetScatterChart();
    renderCommutePieChart();
    renderPreferenceRadarChart();
    renderMarketLineChart();
  }

  function renderFunnelChart() {
    const data = (aiAnalysis.value.viewingFunnel || []).map((item) => ({
      name: item.name,
      value: Number(item.value || 0),
    }));
    setFunnelOptions({
      tooltip: { trigger: 'item' },
      series: [
        {
          type: 'funnel',
          left: '8%',
          top: 10,
          bottom: 10,
          width: '84%',
          min: 0,
          max: data.length ? data[0].value : 1,
          sort: 'descending',
          gap: 4,
          label: { show: true, position: 'inside', color: '#fff' },
          itemStyle: { borderColor: '#fff', borderWidth: 1 },
          data,
        },
      ],
    });
  }

  function renderBudgetScatterChart() {
    const data = (aiAnalysis.value.budgetScatter || []).map((item) => [Number(item.x || 0), Number(item.y || 0), item.name]);
    setBudgetScatterOptions({
      tooltip: {
        trigger: 'item',
        formatter: (params) => `${params.value[2]}<br/>价格：${params.value[1]} 万元`,
      },
      xAxis: { type: 'value', name: '样本序号' },
      yAxis: { type: 'value', name: '总价（万元）' },
      series: [
        {
          type: 'scatter',
          symbolSize: 14,
          itemStyle: { color: '#1e3a5f' },
          data,
        },
      ],
    });
  }

  function renderCommutePieChart() {
    const data = (aiAnalysis.value.commuteDistribution || []).map((item) => ({
      name: item.name,
      value: Number(item.value || 0),
    }));
    setCommutePieOptions({
      tooltip: { trigger: 'item' },
      legend: { bottom: 0 },
      series: [
        {
          type: 'pie',
          radius: ['40%', '70%'],
          data,
          itemStyle: {
            color: (params) => ['#22c55e', '#f59e0b', '#ef4444'][params.dataIndex] || '#1e3a5f',
          },
        },
      ],
    });
  }

  function renderPreferenceRadarChart() {
    const radarData = aiAnalysis.value.preferenceRadar || [];
    setRadarOptions({
      tooltip: {},
      radar: {
        indicator: radarData.map((item) => ({ name: item.name, max: 5 })),
      },
      series: [
        {
          type: 'radar',
          data: [
            {
              value: radarData.map((item) => Number(item.value || 0)),
              areaStyle: { color: 'rgba(255,107,53,0.25)' },
              lineStyle: { color: '#ff6b35' },
            },
          ],
        },
      ],
    });
  }

  function renderMarketLineChart() {
    const trendData = aiAnalysis.value.marketTrend || [];
    setMarketLineOptions({
      tooltip: { trigger: 'axis' },
      xAxis: {
        type: 'category',
        data: trendData.map((item) => item.month),
      },
      yAxis: { type: 'value', name: '均价（万元）' },
      series: [
        {
          type: 'line',
          smooth: true,
          itemStyle: { color: '#ff6b35' },
          data: trendData.map((item) => Number(item.avgPrice || 0)),
        },
      ],
    });
  }

  /**
   * 渲染天地图并绘制点位。
   */
  async function renderTdtMap() {
    const T = await loadTdtScript(TDT_TK);
    const workPoint = parseLocation(dashboard.workLocation);
    const centerPoint = workPoint || DEFAULT_CENTER;
    if (!workPoint) {
      mapTip.value = `未获取到用户上班地点坐标，地图默认定位到${DEFAULT_CENTER_NAME}。`;
    } else {
      mapTip.value = '红色为上班地点，蓝色为已看房，绿色为推荐房源。';
    }
    if (!mapInstance.value) {
      mapInstance.value = new T.Map('tdtMap');
      mapInstance.value.centerAndZoom(new T.LngLat(centerPoint.lng, centerPoint.lat), 12);
      if (T.Control && T.Control.Scale) {
        mapInstance.value.addControl(new T.Control.Scale());
      }
      if (T.TrafficLayer) {
        const trafficLayer = new T.TrafficLayer();
        mapInstance.value.addOverLay(trafficLayer);
      }
    } else {
      mapInstance.value.clearOverLays();
      mapOverlays.value = [];
    }
    mapInstance.value.centerAndZoom(new T.LngLat(centerPoint.lng, centerPoint.lat), 12);
    drawWorkMarker(T, centerPoint);
    drawPropertyMarkers(T, workPoint);
    drawBatchCommuteLines();
  }

  /**
   * 绘制上班地点红色标记与脉冲动效。
   * @param TMap 天地图对象
   * @param point 坐标
   */
  function drawWorkMarker(TMap: any, point: { lng: number; lat: number }) {
    const marker = new TMap.Marker(new TMap.LngLat(point.lng, point.lat), { icon: createMarkerIcon(TMap, '#ef4444') });
    mapInstance.value.addOverLay(marker);
    mapOverlays.value.push(marker);
    const pulseCircle = new TMap.Circle(new TMap.LngLat(point.lng, point.lat), 180, {
      color: '#ef4444',
      weight: 1,
      opacity: 0.5,
      fillColor: '#ef4444',
      fillOpacity: 0.12,
    });
    mapInstance.value.addOverLay(pulseCircle);
    mapOverlays.value.push(pulseCircle);
    window.clearInterval(pulseTimer.value);
    let radius = 180;
    pulseTimer.value = window.setInterval(() => {
      radius = radius >= 450 ? 180 : radius + 20;
      pulseCircle.setRadius(radius);
    }, 120);
  }

  /**
   * 绘制房源点位并绑定点击弹窗。
   * @param TMap 天地图对象
   * @param workPoint 上班地点
   */
  function drawPropertyMarkers(TMap: any, workPoint: { lng: number; lat: number } | null) {
    (dashboard.mapPoints || []).forEach((item) => {
      const point = parseLocation(item.location);
      if (!point) {
        return;
      }
      const color = item.markerType === 'VIEWED' ? '#2563eb' : '#22c55e';
      const marker = new TMap.Marker(new TMap.LngLat(point.lng, point.lat), {
        icon: createMarkerIcon(TMap, color),
      });
      marker.addEventListener('click', () => {
        selectedMapPoint.value = item;
        const distance = workPoint ? calcDistanceKm(workPoint, point) : 0;
        const minutes = estimateCommuteMinutes(distance);
        const html = `
          <div style="width:230px;line-height:1.6;">
            <div style="font-weight:600;color:#1e3a5f;">${item.title || '未命名房源'}</div>
            <div>价格：${item.totalPrice || '--'} 万元</div>
            <div>评分：${item.overallRating || '--'}</div>
            <div>通勤：${distance.toFixed(2)}km / 约${minutes}分钟</div>
          </div>
        `;
        const infoWindow = new TMap.InfoWindow(html, { offset: new TMap.Point(0, -26) });
        marker.openInfoWindow(infoWindow);
      });
      mapInstance.value.addOverLay(marker);
      mapOverlays.value.push(marker);
    });
  }

  /**
   * 绘制批量通勤连线与标签。
   */
  function drawBatchCommuteLines() {
    if (!mapInstance.value) {
      return;
    }
    const TMap = (window as any).T;
    clearPolylineAndLabel(TMap);
    const workPoint = parseLocation(dashboard.workLocation);
    if (!workPoint) {
      return;
    }
    const selectedSet = new Set(selectedSnapshotIds.value || []);
    const targetPoints = (dashboard.mapPoints || []).filter((item) => {
      return item.snapshotId && (selectedSet.size === 0 || selectedSet.has(item.snapshotId));
    });
    targetPoints.forEach((item) => {
      const location = parseLocation(item.location);
      if (!location) {
        return;
      }
      const distance = calcDistanceKm(workPoint, location);
      const minutes = estimateCommuteMinutes(distance);
      const lineColor = getCommuteColor(minutes);
      const line = new TMap.Polyline([new TMap.LngLat(workPoint.lng, workPoint.lat), new TMap.LngLat(location.lng, location.lat)], {
        color: lineColor,
        weight: 3,
        opacity: 0.9,
        lineStyle: 'dashed',
      });
      mapInstance.value.addOverLay(line);
      mapOverlays.value.push(line);
      const midLng = (workPoint.lng + location.lng) / 2;
      const midLat = (workPoint.lat + location.lat) / 2;
      const label = new TMap.Label({
        text: `${distance.toFixed(2)}km / ${minutes}分钟`,
        position: new TMap.LngLat(midLng, midLat),
        offset: new TMap.Point(8, -10),
      });
      mapInstance.value.addOverLay(label);
      mapOverlays.value.push(label);
    });
  }

  /**
   * 规划选中房源路线。
   */
  async function planSelectedRoute() {
    const current = selectedPointCard.value;
    if (!current) {
      createMessage.warning('请先点击地图中的房源标记');
      return;
    }
    const workPoint = parseLocation(dashboard.workLocation);
    const target = parseLocation(current.location);
    if (!workPoint || !target) {
      createMessage.warning('缺少起点或终点坐标，无法规划');
      return;
    }
    const postStr = {
      orig: `${workPoint.lng},${workPoint.lat}`,
      dest: `${target.lng},${target.lat}`,
      style: '0',
      mid: '',
      startposition: '上班地点',
      endposition: current.title || '房源',
    };
    const requestUrl = `https://api.tianditu.gov.cn/drive?postStr=${encodeURIComponent(JSON.stringify(postStr))}&type=search&tk=${TDT_TK}`;
    try {
      const response = await fetch(requestUrl);
      const routeResult = await response.json();
      const route = routeResult?.routes?.[0] || {};
      const commutePayload = JSON.stringify({
        distance: route?.distance || null,
        duration: route?.duration || null,
        summary: route?.strat || '',
        raw: routeResult || {},
      });
      if (current.recordId) {
        await saveCommuteInfo({
          recordId: current.recordId,
          commuteInfo: commutePayload,
        });
      }
      createMessage.success('路线规划完成，通勤信息已更新');
    } catch (error) {
      createMessage.error('路线规划失败，请稍后重试');
    }
  }

  /**
   * 清理地图中的连线与标签。
   * @param TMap 天地图对象
   */
  function clearPolylineAndLabel(TMap: any) {
    mapOverlays.value = mapOverlays.value.filter((item) => {
      const isPolyline = item instanceof TMap.Polyline;
      const isLabel = item instanceof TMap.Label;
      if (isPolyline || isLabel) {
        mapInstance.value.removeOverLay(item);
        return false;
      }
      return true;
    });
  }

  /**
   * 创建地图标记图标。
   * @param TMap 天地图对象
   * @param color 颜色
   */
  function createMarkerIcon(TMap: any, color: string) {
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'><path fill='${color}' d='M16 2c-6.1 0-11 4.9-11 11 0 8.1 11 17 11 17s11-8.9 11-17c0-6.1-4.9-11-11-11z'/><circle cx='16' cy='13' r='4.5' fill='#fff'/></svg>`;
    return new TMap.Icon({
      iconUrl: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
      iconSize: new TMap.Point(28, 28),
      iconAnchor: new TMap.Point(14, 28),
    });
  }

  /**
   * 解析经纬度字符串。
   * @param location 坐标文本
   */
  function parseLocation(location: string): { lng: number; lat: number } | null {
    if (!location) {
      return null;
    }
    const text = String(location).trim();
    const parts = text.split(',');
    if (parts.length === 2) {
      const lng = Number(parts[0]);
      const lat = Number(parts[1]);
      if (!Number.isNaN(lng) && !Number.isNaN(lat)) {
        return { lng, lat };
      }
    }
    const match = text.match(/-?\d+(\.\d+)?/g);
    if (match && match.length >= 2) {
      const lng = Number(match[0]);
      const lat = Number(match[1]);
      if (!Number.isNaN(lng) && !Number.isNaN(lat)) {
        return { lng, lat };
      }
    }
    return null;
  }

  /**
   * 计算两点直线距离（km）。
   * @param from 起点
   * @param to 终点
   */
  function calcDistanceKm(from: { lng: number; lat: number }, to: { lng: number; lat: number }) {
    const toRad = (value: number) => (value * Math.PI) / 180;
    const earthRadiusKm = 6371;
    const dLat = toRad(to.lat - from.lat);
    const dLng = toRad(to.lng - from.lng);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(from.lat)) * Math.cos(toRad(to.lat)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * earthRadiusKm * Math.asin(Math.sqrt(a));
  }

  /**
   * 根据距离估算通勤分钟。
   * @param distanceKm 直线距离
   */
  function estimateCommuteMinutes(distanceKm: number) {
    return Math.max(8, Math.round(distanceKm * 3.2));
  }

  /**
   * 根据通勤时间返回连线颜色。
   * @param minutes 通勤分钟
   */
  function getCommuteColor(minutes: number) {
    if (minutes < 30) {
      return '#22c55e';
    }
    if (minutes <= 45) {
      return '#f59e0b';
    }
    return '#ef4444';
  }

  /**
   * 动态加载天地图脚本。
   * @param tk 天地图Token
   */
  async function loadTdtScript(tk: string) {
    const win = window as any;
    if (win.T) {
      return win.T;
    }
    const id = 'tdt-script-loader';
    if (!document.getElementById(id)) {
      const script = document.createElement('script');
      script.id = id;
      script.src = `https://api.tianditu.gov.cn/api?v=4.0&tk=${tk}`;
      script.async = true;
      document.body.appendChild(script);
    }
    await new Promise<void>((resolve, reject) => {
      const start = Date.now();
      const timer = window.setInterval(() => {
        if (win.T) {
          window.clearInterval(timer);
          resolve();
          return;
        }
        if (Date.now() - start > 12000) {
          window.clearInterval(timer);
          reject(new Error('天地图脚本加载超时'));
        }
      }, 120);
    });
    return win.T;
  }

  /**
   * 数字增长动画。
   * @param key 指标键
   * @param target 目标值
   * @param fixed 是否保留小数
   */
  function animateNumber(key: string, target: number, fixed = false) {
    const step = 24;
    let count = 0;
    const from = Number(animatedValues[key] || 0);
    const delta = target - from;
    const timer = window.setInterval(() => {
      count += 1;
      const current = from + (delta * count) / step;
      animatedValues[key] = fixed ? current.toFixed(2) : Math.round(current);
      if (count >= step) {
        animatedValues[key] = fixed ? target.toFixed(2) : Math.round(target);
        window.clearInterval(timer);
      }
    }, 18);
  }

  /**
   * 格式化日期。
   * @param value 日期值
   */
  function formatDate(value: string | Date) {
    if (!value) {
      return '--';
    }
    return dayjs(value).format('YYYY-MM-DD HH:mm');
  }

  /**
   * 页面快捷跳转。
   * @param path 目标路径
   */
  function goTo(path: string) {
    router.push(path);
  }

  /**
   * 同步今日日程对应的地图选中点位。
   */
  function syncTodayRouteSelection() {
    const ids = (dashboard.todaySchedules || []).map((item) => item.snapshotId).filter((id) => !!id);
    selectedSnapshotIds.value = ids;
  }

  /**
   * 导航到目标房源并同步高亮路线。
   * @param item 今日行程项
   */
  function navigateToHouse(item: any) {
    if (!item?.snapshotId) {
      createMessage.warning('该日程未关联房源，无法导航');
      return;
    }
    selectedSnapshotIds.value = [item.snapshotId];
    drawBatchCommuteLines();
    createMessage.success('已同步高亮今日路线');
  }

  /**
   * 标记日程迟到。
   * @param item 今日行程项
   */
  function markLate(item: any) {
    createMessage.warning(`已标记迟到：${item.title || '当前房源'}`);
  }

  /**
   * 写入当前日程看房笔记。
   * @param item 今日行程项
   */
  function writeScheduleNote(item: any) {
    if (!item?.recordId) {
      createMessage.warning('缺少看房记录，无法写笔记');
      return;
    }
    router.push(`/piewingrecords/piewingrecordsList?recordId=${item.recordId}`);
  }

  /**
   * 查看看房记录详情。
   * @param item 最近看房项
   */
  function viewRecordDetail(item: any) {
    router.push(`/piewingrecords/piewingrecordsList?recordId=${item.recordId}`);
  }

  /**
   * 将房源加入对比决策流程。
   * @param item 最近看房项
   */
  function addToComparison(item: any) {
    router.push(`/decisioncomparisons/decisioncomparisonsList?recordId=${item.recordId}`);
  }

  /**
   * 更新看房记录的决策状态。
   * @param item 最近看房项
   * @param status 决策状态
   */
  async function updateDecision(item: any, status: number) {
    if (!item?.recordId) {
      createMessage.warning('缺少记录ID，无法更新状态');
      return;
    }
    await updateViewingRecord({
      id: item.recordId,
      decisionStatus: status,
    });
    createMessage.success('决策状态更新成功');
    await loadDashboard();
  }

  /**
   * 一键跳转到对比决策页面。
   */
  function goToComparison() {
    router.push('/decisioncomparisons/decisioncomparisonsList');
  }

  function refreshAnalysis() {
    loadDashboard();
  }

  function exportPdfReport() {
    window.print();
  }

  function formatPercent(value: number | string) {
    return `${Number(value || 0).toFixed(2)}%`;
  }

  /**
   * 切换左侧边栏显示状态。
   */
  function toggleLeft() {
    leftVisible.value = !leftVisible.value;
  }

  /**
   * 切换右侧边栏显示状态。
   */
  function toggleRight() {
    rightVisible.value = !rightVisible.value;
  }

  onMounted(async () => {
    await loadDashboard();
  });

  onBeforeUnmount(() => {
    window.clearInterval(pulseTimer.value);
    if (mapInstance.value) {
      mapInstance.value.clearOverLays();
    }
  });
</script>

<style lang="less" scoped>
  .buyer-workbench {
    min-height: calc(100vh - 120px);
    background: #f5f7fb;
    padding: 16px;
  }

  .toolbar {
    margin-bottom: 12px;
  }

  .layout {
    display: grid;
    grid-template-columns: clamp(260px, 19vw, 320px) minmax(0, 1fr) clamp(300px, 23vw, 360px);
    gap: 16px;
    align-items: start;
  }

  .workspace-shell {
    max-width: 1780px;
    margin: 0 auto;
    padding: 12px;
    border-radius: 20px;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.78), rgba(255, 255, 255, 0.92));
    border: 1px solid #e7edf6;
  }

  .soft-card {
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(30, 58, 95, 0.08);
    background: #ffffff;
  }

  :deep(.soft-card .ant-card-body) {
    border-radius: 16px;
  }

  .left-panel,
  .center-panel,
  .right-panel {
    display: flex;
    flex-direction: column;
    gap: 16px;
    min-width: 0;
  }

  .user-card {
    background: linear-gradient(145deg, #1e3a5f, #244a78);
    color: #fff;
  }

  .user-title {
    font-size: 22px;
    font-weight: 600;
  }

  .user-subtitle {
    margin-top: 6px;
    opacity: 0.88;
  }

  .user-meta {
    margin-top: 14px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 12px;
    opacity: 0.88;
  }

  .user-kpis {
    margin-top: 14px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }

  .user-kpi-item {
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.12);
    padding: 8px 10px;
  }

  .kpi-label {
    font-size: 11px;
    opacity: 0.86;
  }

  .kpi-value {
    margin-top: 4px;
    font-size: 18px;
    font-weight: 700;
    line-height: 1;
  }

  .nav-tip {
    margin-top: 10px;
    color: #64748b;
    font-size: 12px;
  }

  .data-cards {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
  }

  .metric-card {
    border-top: 4px solid #ff6b35;
  }

  .metric-label {
    color: #6b7280;
    font-size: 13px;
  }

  .metric-value {
    margin-top: 8px;
    font-size: 30px;
    color: #1e3a5f;
    font-weight: 700;
    line-height: 1;
  }

  .map-card {
    min-height: 320px;
  }

  .left-panel {
    position: sticky;
    top: 12px;
  }

  .right-panel {
    position: sticky;
    top: 12px;
  }

  .tdt-map {
    height: 360px;
    border-radius: 12px;
    overflow: hidden;
    border: 1px solid rgba(30, 58, 95, 0.12);
  }

  .map-actions {
    margin-top: 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .selected-card {
    margin-top: 10px;
    border: 1px solid #dbe4f0;
    border-radius: 12px;
    background: #f9fbff;
    padding: 10px 12px;
  }

  .selected-title {
    color: #1e3a5f;
    font-weight: 600;
    margin-bottom: 4px;
  }

  .selected-row {
    color: #475569;
    font-size: 13px;
  }

  .map-tip {
    margin-top: 10px;
    color: #6b7280;
    font-size: 12px;
  }

  .timeline-item {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .timeline-title {
    color: #1e3a5f;
    font-weight: 600;
    font-size: 13px;
  }

  .recent-scroll {
    display: flex;
    gap: 12px;
    overflow-x: auto;
    padding-bottom: 4px;
  }

  .recent-card {
    min-width: 220px;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    padding: 10px;
    background: #fff;
  }

  .recent-cover {
    width: 100%;
    height: 110px;
    border-radius: 10px;
    background: linear-gradient(145deg, rgba(30, 58, 95, 0.2), rgba(255, 107, 53, 0.2));
    background-size: cover;
    background-position: center;
    margin-bottom: 8px;
  }

  .recent-name {
    color: #1e3a5f;
    font-weight: 600;
    margin-bottom: 4px;
    font-size: 13px;
  }

  .recent-rating {
    color: #64748b;
    margin-bottom: 8px;
    font-size: 12px;
  }

  .candidate-line {
    display: flex;
    justify-content: space-between;
    margin-bottom: 8px;
    color: #334155;
    font-size: 13px;
  }

  .insight-item,
  .todo-item {
    padding: 10px 12px;
    border-radius: 12px;
    background: #f8fafc;
    border: 1px solid #eef2f7;
    color: #334155;
    font-size: 13px;
  }

  .todo-item.urgent {
    border-color: #ef4444;
    background: rgba(239, 68, 68, 0.08);
    color: #b91c1c;
  }

  .analysis-toolbar {
    margin-bottom: 10px;
  }

  .analysis-collapse {
    margin-top: 12px;
    background: #fff;
  }

  .chart-box {
    height: 220px;
    width: 100%;
  }

  .metric-line {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    color: #334155;
    font-size: 12px;
    margin-bottom: 8px;
  }

  .highlight-item {
    border-left: 4px solid #ff6b35;
    background: rgba(255, 107, 53, 0.08);
  }

  .highlight-text {
    color: #ff6b35;
    font-weight: 600;
  }

  .top-title {
    margin-top: 8px;
    margin-bottom: 6px;
    color: #1e3a5f;
    font-weight: 600;
  }

  .progress-line {
    margin-bottom: 12px;
    color: #334155;
    font-size: 13px;
  }

  .progress-line > span:first-child {
    float: left;
  }

  .progress-line > span:nth-child(2) {
    float: right;
    color: #1e3a5f;
    font-weight: 600;
  }

  .progress-bg {
    clear: both;
    margin-top: 6px;
    height: 8px;
    border-radius: 999px;
    background: #e5e7eb;
    overflow: hidden;
  }

  .progress-bar {
    height: 8px;
    border-radius: 999px;
    background: linear-gradient(90deg, #1e3a5f, #ff6b35, #1e3a5f);
    background-size: 200% 100%;
    animation: stream 2s linear infinite;
  }

  .tablet-btn {
    display: none;
  }

  @keyframes stream {
    0% {
      background-position: 0% 50%;
    }
    100% {
      background-position: 100% 50%;
    }
  }

  @media (max-width: 1366px) {
    .layout {
      grid-template-columns: 230px minmax(0, 1fr) 280px;
    }
    .data-cards {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 1100px) {
    .layout {
      grid-template-columns: 1fr;
    }
    .workspace-shell {
      padding: 0;
      background: transparent;
      border: 0;
    }
    .tablet-btn {
      display: inline-flex;
    }
    .left-panel,
    .right-panel {
      position: static;
    }
    .left-panel,
    .right-panel {
      display: none;
    }
    .left-panel.collapsed,
    .right-panel.collapsed {
      display: none;
    }
    .left-panel:not(.collapsed),
    .right-panel:not(.collapsed) {
      display: flex;
    }
    .data-cards {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 768px) {
    .buyer-workbench {
      padding: 10px;
    }
    .data-cards {
      grid-template-columns: 1fr;
    }
    .chart-box {
      height: 200px;
    }
  }

  @media print {
    .toolbar,
    .tablet-btn,
    .map-actions {
      display: none !important;
    }
    .buyer-workbench {
      padding: 0;
      background: #fff;
    }
    .soft-card {
      box-shadow: none;
      border: 1px solid #dbe4f0;
    }
  }
</style>
