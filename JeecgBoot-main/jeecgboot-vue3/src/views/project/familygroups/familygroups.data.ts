import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
import { getWeekMonthQuarterYear } from '/@/utils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '创建者（你）',
    align:"center",
    dataIndex: 'ownerUserId'
   },
   {
    title: '家庭组名称"我们买房小组"',
    align:"center",
    dataIndex: 'groupName'
   },
  {
   title: '成员列表JSON',
   align:"center",
   dataIndex: 'members'
  },
   {
    title: '当前共同看的需求',
    align:"center",
    dataIndex: 'activeRequirementId'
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
    label: '创建者（你）',
    field: 'ownerUserId',
    component: 'InputNumber',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入创建者（你）!'},
          ];
     },
  },
  {
    label: '家庭组名称"我们买房小组"',
    field: 'groupName',
    component: 'Input',
  },
  {
    label: '成员列表JSON',
    field: 'members',
    component: 'Input',
  },
  {
    label: '当前共同看的需求',
    field: 'activeRequirementId',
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
  ownerUserId: {title: '创建者（你）',order: 0,view: 'number', type: 'number',},
  groupName: {title: '家庭组名称"我们买房小组"',order: 1,view: 'text', type: 'string',},
  members: {title: '成员列表JSON',order: 2,view: 'text', type: 'string',},
  activeRequirementId: {title: '当前共同看的需求',order: 3,view: 'number', type: 'number',},
  createdAt: {title: 'createdAt',order: 4,view: 'datetime', type: 'string',},
};

/**
* 流程表单调用这个方法获取formSchema
* @param param
*/
export function getBpmFormSchema(_formData): FormSchema[]{
  // 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}
