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
    title: '[
        {"record_id":100,"snapshot_id":200,"score":92},
        {"record_id":101,"snapshot_id":201,"score":85}
    ]',
    align:"center",
    dataIndex: 'candidateRecords'
   },
   {
    title: '["price","commute","school","layout","potential"]',
    align:"center",
    dataIndex: 'compareDimensions'
   },
   {
    title: 'AI对比分析报告',
    align:"center",
    dataIndex: 'aiAnalysis'
   },
   {
    title: '最终选择的record_id',
    align:"center",
    dataIndex: 'yourChoice'
   },
   {
    title: '选择理由',
    align:"center",
    dataIndex: 'choiceReason'
   },
   {
    title: 'createdAt',
    align:"center",
    dataIndex: 'createdAt'
   },
   {
    title: '决策时间',
    align:"center",
    dataIndex: 'decidedAt'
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
    label: '[
        {"record_id":100,"snapshot_id":200,"score":92},
        {"record_id":101,"snapshot_id":201,"score":85}
    ]',
    field: 'candidateRecords',
    component: 'Input',
  },
  {
    label: '["price","commute","school","layout","potential"]',
    field: 'compareDimensions',
    component: 'Input',
  },
  {
    label: 'AI对比分析报告',
    field: 'aiAnalysis',
    component: 'InputTextArea',
  },
  {
    label: '最终选择的record_id',
    field: 'yourChoice',
    component: 'InputNumber',
  },
  {
    label: '选择理由',
    field: 'choiceReason',
    component: 'InputTextArea',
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
    label: '决策时间',
    field: 'decidedAt',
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
  candidateRecords: {title: '[
        {"record_id":100,"snapshot_id":200,"score":92},
        {"record_id":101,"snapshot_id":201,"score":85}
    ]',order: 2,view: 'text', type: 'string',},
  compareDimensions: {title: '["price","commute","school","layout","potential"]',order: 3,view: 'text', type: 'string',},
  aiAnalysis: {title: 'AI对比分析报告',order: 4,view: 'textarea', type: 'string',},
  yourChoice: {title: '最终选择的record_id',order: 5,view: 'number', type: 'number',},
  choiceReason: {title: '选择理由',order: 6,view: 'textarea', type: 'string',},
  createdAt: {title: 'createdAt',order: 7,view: 'datetime', type: 'string',},
  decidedAt: {title: '决策时间',order: 8,view: 'datetime', type: 'string',},
};

/**
* 流程表单调用这个方法获取formSchema
* @param param
*/
export function getBpmFormSchema(_formData): FormSchema[]{
  // 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}