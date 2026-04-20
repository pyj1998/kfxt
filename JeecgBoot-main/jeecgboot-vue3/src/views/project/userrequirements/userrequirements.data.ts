import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
import { getWeekMonthQuarterYear } from '/@/utils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '你的ID',
    align:"center",
    dataIndex: 'userId'
   },
   {
    title: '最高总价（万）',
    align:"center",
    dataIndex: 'budgetMax'
   },
   {
    title: '最低总价（防低价陷阱）',
    align:"center",
    dataIndex: 'budgetMin'
   },
   {
    title: '首付上限',
    align:"center",
    dataIndex: 'downPaymentMax'
   },
   {
    title: '月供上限',
    align:"center",
    dataIndex: 'monthlyPaymentMax'
   },
   {
    title: '最少几居',
    align:"center",
    dataIndex: 'roomCountMin'
   },
   {
    title: '最多几居',
    align:"center",
    dataIndex: 'roomCountMax'
   },
   {
    title: '最小面积',
    align:"center",
    dataIndex: 'areaMin'
   },
   {
    title: '最大面积',
    align:"center",
    dataIndex: 'areaMax'
   },
   {
    title: '目标区域列表 ["朝阳区","通州区"]',
    align:"center",
    dataIndex: 'targetDistricts'
   },
   {
    title: '最长通勤时间（分钟）',
    align:"center",
    dataIndex: 'commuteMaxMinutes'
   },
   {
    title: '通勤方式 1地铁 2公交 3开车',
    align:"center",
    dataIndex: 'commuteMode'
   },
   {
    title: '["commute","school","price","age"]',
    align:"center",
    dataIndex: 'priorityRank'
   },
   {
    title: '排除楼层 ["top","bottom"]',
    align:"center",
    dataIndex: 'excludeFloors'
   },
   {
    title: '排除朝向 ["north"]',
    align:"center",
    dataIndex: 'excludeOrientations'
   },
   {
    title: '必须有 ["subway","elevator"]',
    align:"center",
    dataIndex: 'mustHaveTags'
   },
   {
    title: '1自住首套 2改善 3投资 4学区',
    align:"center",
    dataIndex: 'purchasePurpose'
   },
   {
    title: '紧急程度 1随便看看 2半年内 3三个月内 4立即买',
    align:"center",
    dataIndex: 'urgencyLevel'
   },
   {
    title: '协同人ID列表',
    align:"center",
    dataIndex: 'decisionMakers'
   },
   {
    title: '当前生效的需求',
    align:"center",
    dataIndex: 'isActive'
   },
   {
    title: 'createdAt',
    align:"center",
    dataIndex: 'createdAt'
   },
   {
    title: 'updatedAt',
    align:"center",
    dataIndex: 'updatedAt'
   },
   {
    title: '使用users.work_locations中的第几个',
    align:"center",
    dataIndex: 'workLocationId'
   },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '你的ID',
    field: 'userId',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入你的ID!'},
          ];
     },
  },
  {
    label: '最高总价（万）',
    field: 'budgetMax',
    component: 'InputNumber',
  },
  {
    label: '最低总价（防低价陷阱）',
    field: 'budgetMin',
    component: 'InputNumber',
  },
  {
    label: '首付上限',
    field: 'downPaymentMax',
    component: 'InputNumber',
  },
  {
    label: '月供上限',
    field: 'monthlyPaymentMax',
    component: 'InputNumber',
  },
  {
    label: '最少几居',
    field: 'roomCountMin',
    component: 'InputNumber',
  },
  {
    label: '最多几居',
    field: 'roomCountMax',
    component: 'InputNumber',
  },
  {
    label: '最小面积',
    field: 'areaMin',
    component: 'InputNumber',
  },
  {
    label: '最大面积',
    field: 'areaMax',
    component: 'InputNumber',
  },
  {
    label: '目标区域列表 ["朝阳区","通州区"]',
    field: 'targetDistricts',
    component: 'Input',
  },
  {
    label: '最长通勤时间（分钟）',
    field: 'commuteMaxMinutes',
    component: 'InputNumber',
  },
  {
    label: '通勤方式 1地铁 2公交 3开车',
    field: 'commuteMode',
    component: 'InputNumber',
  },
  {
    label: '["commute","school","price","age"]',
    field: 'priorityRank',
    component: 'Input',
  },
  {
    label: '排除楼层 ["top","bottom"]',
    field: 'excludeFloors',
    component: 'Input',
  },
  {
    label: '排除朝向 ["north"]',
    field: 'excludeOrientations',
    component: 'Input',
  },
  {
    label: '必须有 ["subway","elevator"]',
    field: 'mustHaveTags',
    component: 'Input',
  },
  {
    label: '1自住首套 2改善 3投资 4学区',
    field: 'purchasePurpose',
    component: 'InputNumber',
  },
  {
    label: '紧急程度 1随便看看 2半年内 3三个月内 4立即买',
    field: 'urgencyLevel',
    component: 'InputNumber',
  },
  {
    label: '协同人ID列表',
    field: 'decisionMakers',
    component: 'Input',
  },
  {
    label: '当前生效的需求',
    field: 'isActive',
    component: 'InputNumber',
  },
  {
    label: 'createdAt',
    field: 'createdAt',
    component: 'DatePicker',
    componentProps: {
       showTime: true,
       valueFormat: 'YYYY-MM-DD HH:mm:ss'
     },
  },
  {
    label: 'updatedAt',
    field: 'updatedAt',
    component: 'DatePicker',
    componentProps: {
       showTime: true,
       valueFormat: 'YYYY-MM-DD HH:mm:ss'
     },
  },
  {
    label: '使用users.work_locations中的第几个',
    field: 'workLocationId',
    component: 'InputNumber',
  },
	// TODO 主键隐藏字段，目前写死为ID
	{
	  label: '',
	  field: 'id',
	  component: 'Input',
	  show: false
	},
];

// 高级查询数据
export const superQuerySchema = {
  userId: {title: '你的ID',order: 0,view: 'number', type: 'number',},
  budgetMax: {title: '最高总价（万）',order: 1,view: 'number', type: 'number',},
  budgetMin: {title: '最低总价（防低价陷阱）',order: 2,view: 'number', type: 'number',},
  downPaymentMax: {title: '首付上限',order: 3,view: 'number', type: 'number',},
  monthlyPaymentMax: {title: '月供上限',order: 4,view: 'number', type: 'number',},
  roomCountMin: {title: '最少几居',order: 5,view: 'number', type: 'number',},
  roomCountMax: {title: '最多几居',order: 6,view: 'number', type: 'number',},
  areaMin: {title: '最小面积',order: 7,view: 'number', type: 'number',},
  areaMax: {title: '最大面积',order: 8,view: 'number', type: 'number',},
  targetDistricts: {title: '目标区域列表 ["朝阳区","通州区"]',order: 9,view: 'text', type: 'string',},
  commuteMaxMinutes: {title: '最长通勤时间（分钟）',order: 10,view: 'number', type: 'number',},
  commuteMode: {title: '通勤方式 1地铁 2公交 3开车',order: 11,view: 'number', type: 'number',},
  priorityRank: {title: '["commute","school","price","age"]',order: 12,view: 'text', type: 'string',},
  excludeFloors: {title: '排除楼层 ["top","bottom"]',order: 13,view: 'text', type: 'string',},
  excludeOrientations: {title: '排除朝向 ["north"]',order: 14,view: 'text', type: 'string',},
  mustHaveTags: {title: '必须有 ["subway","elevator"]',order: 15,view: 'text', type: 'string',},
  purchasePurpose: {title: '1自住首套 2改善 3投资 4学区',order: 16,view: 'number', type: 'number',},
  urgencyLevel: {title: '紧急程度 1随便看看 2半年内 3三个月内 4立即买',order: 17,view: 'number', type: 'number',},
  decisionMakers: {title: '协同人ID列表',order: 18,view: 'text', type: 'string',},
  isActive: {title: '当前生效的需求',order: 19,view: 'number', type: 'number',},
  createdAt: {title: 'createdAt',order: 20,view: 'datetime', type: 'string',},
  updatedAt: {title: 'updatedAt',order: 21,view: 'datetime', type: 'string',},
  workLocationId: {title: '使用users.work_locations中的第几个',order: 22,view: 'number', type: 'number',},
};

/**
* 流程表单调用这个方法获取formSchema
* @param param
*/
export function getBpmFormSchema(_formData): FormSchema[]{
  // 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}