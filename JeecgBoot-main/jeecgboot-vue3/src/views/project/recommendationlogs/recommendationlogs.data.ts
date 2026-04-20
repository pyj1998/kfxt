import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
import { getWeekMonthQuarterYear } from '/@/utils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: 'userId',
    align:"center",
    dataIndex: 'userId'
   },
   {
    title: 'requirementId',
    align:"center",
    dataIndex: 'requirementId'
   },
   {
    title: '推荐的房源快照',
    align:"center",
    dataIndex: 'recommendedSnapshotId'
   },
   {
    title: '匹配分数',
    align:"center",
    dataIndex: 'matchScore'
   },
   {
    title: '匹配原因 ["通勤35分钟符合","预算内"]',
    align:"center",
    dataIndex: 'matchReason'
   },
   {
    title: '排除原因（如果有）',
    align:"center",
    dataIndex: 'excludeReason'
   },
   {
    title: '你的反馈 1感兴趣 2无感 3已看过',
    align:"center",
    dataIndex: 'userFeedback'
   },
   {
    title: '点击时间',
    align:"center",
    dataIndex: 'clickedAt'
   },
   {
    title: 'createdAt',
    align:"center",
    dataIndex: 'createdAt'
   },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: 'userId',
    field: 'userId',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入userId!'},
          ];
     },
  },
  {
    label: 'requirementId',
    field: 'requirementId',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入requirementId!'},
          ];
     },
  },
  {
    label: '推荐的房源快照',
    field: 'recommendedSnapshotId',
    component: 'InputNumber',
  },
  {
    label: '匹配分数',
    field: 'matchScore',
    component: 'InputNumber',
  },
  {
    label: '匹配原因 ["通勤35分钟符合","预算内"]',
    field: 'matchReason',
    component: 'Input',
  },
  {
    label: '排除原因（如果有）',
    field: 'excludeReason',
    component: 'Input',
  },
  {
    label: '你的反馈 1感兴趣 2无感 3已看过',
    field: 'userFeedback',
    component: 'InputNumber',
  },
  {
    label: '点击时间',
    field: 'clickedAt',
    component: 'DatePicker',
    componentProps: {
       showTime: true,
       valueFormat: 'YYYY-MM-DD HH:mm:ss'
     },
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
  userId: {title: 'userId',order: 0,view: 'number', type: 'number',},
  requirementId: {title: 'requirementId',order: 1,view: 'number', type: 'number',},
  recommendedSnapshotId: {title: '推荐的房源快照',order: 2,view: 'number', type: 'number',},
  matchScore: {title: '匹配分数',order: 3,view: 'number', type: 'number',},
  matchReason: {title: '匹配原因 ["通勤35分钟符合","预算内"]',order: 4,view: 'text', type: 'string',},
  excludeReason: {title: '排除原因（如果有）',order: 5,view: 'text', type: 'string',},
  userFeedback: {title: '你的反馈 1感兴趣 2无感 3已看过',order: 6,view: 'number', type: 'number',},
  clickedAt: {title: '点击时间',order: 7,view: 'datetime', type: 'string',},
  createdAt: {title: 'createdAt',order: 8,view: 'datetime', type: 'string',},
};

/**
* 流程表单调用这个方法获取formSchema
* @param param
*/
export function getBpmFormSchema(_formData): FormSchema[]{
  // 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}