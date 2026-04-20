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
    title: '看房日期',
    align:"center",
    dataIndex: 'scheduleDate',
    customRender:({text}) =>{
      text = !text ? "" : (text.length > 10 ? text.substr(0,10) : text);
      return text;
    },
   },
   {
    title: '开始时间',
    align:"center",
    dataIndex: 'startTime',
    customRender:({text}) =>{
      text = !text ? "" : (text.length > 10 ? text.substr(0,10) : text);
      return text;
    },
   },
   {
    title: '结束时间',
    align:"center",
    dataIndex: 'endTime',
    customRender:({text}) =>{
      text = !text ? "" : (text.length > 10 ? text.substr(0,10) : text);
      return text;
    },
   },
  {
   title: '优化路线JSON',
   align:"center",
   dataIndex: 'optimizedRoute'
  },
   {
    title: '0规划中 1已确认 2进行中 3已完成 4取消',
    align:"center",
    dataIndex: 'status'
   },
   {
    title: '提前多少分钟提醒',
    align:"center",
    dataIndex: 'remindBefore'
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
    label: '看房日期',
    field: 'scheduleDate',
    component: 'DatePicker',
    componentProps: {
      valueFormat: 'YYYY-MM-DD'
    },
  },
  {
    label: '开始时间',
    field: 'startTime',
    component: 'DatePicker',
    componentProps: {
      valueFormat: 'YYYY-MM-DD'
    },
  },
  {
    label: '结束时间',
    field: 'endTime',
    component: 'DatePicker',
    componentProps: {
      valueFormat: 'YYYY-MM-DD'
    },
  },
  {
    label: '优化路线JSON',
    field: 'optimizedRoute',
    component: 'Input',
  },
  {
    label: '0规划中 1已确认 2进行中 3已完成 4取消',
    field: 'status',
    component: 'InputNumber',
  },
  {
    label: '提前多少分钟提醒',
    field: 'remindBefore',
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
  scheduleDate: {title: '看房日期',order: 1,view: 'date', type: 'string',},
  startTime: {title: '开始时间',order: 2,view: 'date', type: 'string',},
  endTime: {title: '结束时间',order: 3,view: 'date', type: 'string',},
  optimizedRoute: {title: '优化路线JSON',order: 4,view: 'text', type: 'string',},
  status: {title: '0规划中 1已确认 2进行中 3已完成 4取消',order: 5,view: 'number', type: 'number',},
  remindBefore: {title: '提前多少分钟提醒',order: 6,view: 'number', type: 'number',},
  createdAt: {title: 'createdAt',order: 7,view: 'datetime', type: 'string',},
};

/**
* 流程表单调用这个方法获取formSchema
* @param param
*/
export function getBpmFormSchema(_formData): FormSchema[]{
  // 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}
