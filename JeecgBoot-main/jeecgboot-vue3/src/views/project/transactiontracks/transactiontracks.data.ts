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
    title: '关联的看房记录',
    align:"center",
    dataIndex: 'recordId'
   },
   {
    title: '成交价格',
    align:"center",
    dataIndex: 'finalPrice'
   },
   {
    title: '签约日期',
    align:"center",
    dataIndex: 'signedDate',
    customRender:({text}) =>{
      text = !text ? "" : (text.length > 10 ? text.substr(0,10) : text);
      return text;
    },
   },
   {
    title: 'milestones',
    align:"center",
    dataIndex: 'milestones'
   },
   {
    title: '监管账户',
    align:"center",
    dataIndex: 'escrowAccount'
   },
   {
    title: '监管金额',
    align:"center",
    dataIndex: 'escrowAmount'
   },
   {
    title: 'pendingTasks',
    align:"center",
    dataIndex: 'pendingTasks'
   },
   {
    title: '合同、收据扫描件地址',
    align:"center",
    dataIndex: 'documents'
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
    label: '关联的看房记录',
    field: 'recordId',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入关联的看房记录!'},
          ];
     },
  },
  {
    label: '成交价格',
    field: 'finalPrice',
    component: 'InputNumber',
  },
  {
    label: '签约日期',
    field: 'signedDate',
    component: 'DatePicker',
    componentProps: {
      valueFormat: 'YYYY-MM-DD'
    },
  },
  {
    label: 'milestones',
    field: 'milestones',
    component: 'Input',
  },
  {
    label: '监管账户',
    field: 'escrowAccount',
    component: 'Input',
  },
  {
    label: '监管金额',
    field: 'escrowAmount',
    component: 'InputNumber',
  },
  {
    label: 'pendingTasks',
    field: 'pendingTasks',
    component: 'Input',
  },
  {
    label: '合同、收据扫描件地址',
    field: 'documents',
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
  recordId: {title: '关联的看房记录',order: 1,view: 'number', type: 'number',},
  finalPrice: {title: '成交价格',order: 2,view: 'number', type: 'number',},
  signedDate: {title: '签约日期',order: 3,view: 'date', type: 'string',},
  milestones: {title: 'milestones',order: 4,view: 'text', type: 'string',},
  escrowAccount: {title: '监管账户',order: 5,view: 'text', type: 'string',},
  escrowAmount: {title: '监管金额',order: 6,view: 'number', type: 'number',},
  pendingTasks: {title: 'pendingTasks',order: 7,view: 'text', type: 'string',},
  documents: {title: '合同、收据扫描件地址',order: 8,view: 'text', type: 'string',},
  createdAt: {title: 'createdAt',order: 9,view: 'datetime', type: 'string',},
  updatedAt: {title: 'updatedAt',order: 10,view: 'datetime', type: 'string',},
};

/**
* 流程表单调用这个方法获取formSchema
* @param param
*/
export function getBpmFormSchema(_formData): FormSchema[]{
  // 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}