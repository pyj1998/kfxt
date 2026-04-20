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
    title: '关联的需求（当时在看哪套房）',
    align:"center",
    dataIndex: 'requirementId'
   },
   {
    title: '房源快照ID',
    align:"center",
    dataIndex: 'snapshotId'
   },
   {
    title: '1线下实地 2VR远程 3直播 4视频',
    align:"center",
    dataIndex: 'viewingType'
   },
   {
    title: '预约时间',
    align:"center",
    dataIndex: 'plannedTime'
   },
   {
    title: '实际开始',
    align:"center",
    dataIndex: 'actualStart'
   },
   {
    title: '实际结束',
    align:"center",
    dataIndex: 'actualEnd'
   },
   {
    title: '看房时长',
    align:"center",
    dataIndex: 'durationMinutes'
   },
  {
    title: '路线信息JSON',
    align:"center",
    dataIndex: 'routeInfo'
  },
   {
    title: '整体评分 1-5',
    align:"center",
    dataIndex: 'overallRating'
   },
   {
    title: '心情标签 "惊喜"/"失望"/"犹豫"',
    align:"center",
    dataIndex: 'moodTag'
   },
   {
    title: '语音转文字内容',
    align:"center",
    dataIndex: 'voiceNotes'
   },
   {
    title: 'AI自动总结要点',
    align:"center",
    dataIndex: 'aiSummary'
   },
  {
    title: '媒体文件JSON',
    align:"center",
    dataIndex: 'mediaFiles'
  },
  {
    title: '详细评分JSON',
    align:"center",
    dataIndex: 'detailedScores'
  },
   {
    title: '["南北通透","地铁直达"]',
    align:"center",
    dataIndex: 'pros'
   },
   {
    title: '["厨房偏小","停车位紧张"]',
    align:"center",
    dataIndex: 'cons'
   },
   {
    title: '0未决策 1有意向 2不感兴趣 3已排除 4已签约',
    align:"center",
    dataIndex: 'decisionStatus'
   },
   {
    title: '分享给哪些家人',
    align:"center",
    dataIndex: 'sharedWith'
   },
   {
    title: '家人反馈 [{"user_id":2,"comment":"太贵了","time":"xxx"}]',
    align:"center",
    dataIndex: 'familyComments'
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
    title: '计算好的通勤信息（缓存，避免重复计算）',
    align:"center",
    dataIndex: 'commuteInfo'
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
    label: '关联的需求（当时在看哪套房）',
    field: 'requirementId',
    component: 'InputNumber',
  },
  {
    label: '房源快照ID',
    field: 'snapshotId',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入房源快照ID!'},
          ];
     },
  },
  {
    label: '1线下实地 2VR远程 3直播 4视频',
    field: 'viewingType',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入1线下实地 2VR远程 3直播 4视频!'},
          ];
     },
  },
  {
    label: '预约时间',
    field: 'plannedTime',
    component: 'DatePicker',
    componentProps: {
       showTime: true,
       valueFormat: 'YYYY-MM-DD HH:mm:ss'
     },
  },
  {
    label: '实际开始',
    field: 'actualStart',
    component: 'DatePicker',
    componentProps: {
       showTime: true,
       valueFormat: 'YYYY-MM-DD HH:mm:ss'
     },
  },
  {
    label: '实际结束',
    field: 'actualEnd',
    component: 'DatePicker',
    componentProps: {
       showTime: true,
       valueFormat: 'YYYY-MM-DD HH:mm:ss'
     },
  },
  {
    label: '看房时长',
    field: 'durationMinutes',
    component: 'InputNumber',
  },
  {
    label: '路线信息JSON',
    field: 'routeInfo',
    component: 'Input',
  },
  {
    label: '整体评分 1-5',
    field: 'overallRating',
    component: 'InputNumber',
  },
  {
    label: '心情标签 "惊喜"/"失望"/"犹豫"',
    field: 'moodTag',
    component: 'Input',
  },
  {
    label: '语音转文字内容',
    field: 'voiceNotes',
    component: 'InputTextArea',
  },
  {
    label: 'AI自动总结要点',
    field: 'aiSummary',
    component: 'Input',
  },
  {
    label: '媒体文件JSON',
    field: 'mediaFiles',
    component: 'Input',
  },
  {
    label: '详细评分JSON',
    field: 'detailedScores',
    component: 'Input',
  },
  {
    label: '["南北通透","地铁直达"]',
    field: 'pros',
    component: 'Input',
  },
  {
    label: '["厨房偏小","停车位紧张"]',
    field: 'cons',
    component: 'Input',
  },
  {
    label: '0未决策 1有意向 2不感兴趣 3已排除 4已签约',
    field: 'decisionStatus',
    component: 'InputNumber',
  },
  {
    label: '分享给哪些家人',
    field: 'sharedWith',
    component: 'Input',
  },
  {
    label: '家人反馈 [{"user_id":2,"comment":"太贵了","time":"xxx"}]',
    field: 'familyComments',
    component: 'Input',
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
    label: '计算好的通勤信息（缓存，避免重复计算）',
    field: 'commuteInfo',
    component: 'Input',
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
  requirementId: {title: '关联的需求（当时在看哪套房）',order: 1,view: 'number', type: 'number',},
  snapshotId: {title: '房源快照ID',order: 2,view: 'number', type: 'number',},
  viewingType: {title: '1线下实地 2VR远程 3直播 4视频',order: 3,view: 'number', type: 'number',},
  plannedTime: {title: '预约时间',order: 4,view: 'datetime', type: 'string',},
  actualStart: {title: '实际开始',order: 5,view: 'datetime', type: 'string',},
  actualEnd: {title: '实际结束',order: 6,view: 'datetime', type: 'string',},
  durationMinutes: {title: '看房时长',order: 7,view: 'number', type: 'number',},
  routeInfo: {title: '路线信息JSON',order: 8,view: 'text', type: 'string',},
  overallRating: {title: '整体评分 1-5',order: 9,view: 'number', type: 'number',},
  moodTag: {title: '心情标签 "惊喜"/"失望"/"犹豫"',order: 10,view: 'text', type: 'string',},
  voiceNotes: {title: '语音转文字内容',order: 11,view: 'textarea', type: 'string',},
  aiSummary: {title: 'AI自动总结要点',order: 12,view: 'text', type: 'string',},
  mediaFiles: {title: '媒体文件JSON',order: 13,view: 'text', type: 'string',},
  detailedScores: {title: '详细评分JSON',order: 14,view: 'text', type: 'string',},
  pros: {title: '["南北通透","地铁直达"]',order: 15,view: 'text', type: 'string',},
  cons: {title: '["厨房偏小","停车位紧张"]',order: 16,view: 'text', type: 'string',},
  decisionStatus: {title: '0未决策 1有意向 2不感兴趣 3已排除 4已签约',order: 17,view: 'number', type: 'number',},
  sharedWith: {title: '分享给哪些家人',order: 18,view: 'text', type: 'string',},
  familyComments: {title: '家人反馈 [{"user_id":2,"comment":"太贵了","time":"xxx"}]',order: 19,view: 'text', type: 'string',},
  createdAt: {title: 'createdAt',order: 20,view: 'datetime', type: 'string',},
  updatedAt: {title: 'updatedAt',order: 21,view: 'datetime', type: 'string',},
  commuteInfo: {title: '计算好的通勤信息（缓存，避免重复计算）',order: 22,view: 'text', type: 'string',},
};

/**
* 流程表单调用这个方法获取formSchema
* @param param
*/
export function getBpmFormSchema(_formData): FormSchema[]{
  // 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}
