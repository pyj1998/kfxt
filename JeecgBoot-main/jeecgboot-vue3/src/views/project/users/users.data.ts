import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
import { getWeekMonthQuarterYear } from '/@/utils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '手机号登录',
    align:"center",
    dataIndex: 'phone'
   },
   {
    title: '昵称',
    align:"center",
    dataIndex: 'nickname'
   },
   {
    title: '头像',
    align:"center",
    dataIndex: 'avatarUrl'
   },
   {
    title: '工作地点坐标（用于计算通勤）',
    align:"center",
    dataIndex: 'workLocation'
   },
   {
    title: '1单身 2情侣 3夫妻 4有娃 5三代同堂',
    align:"center",
    dataIndex: 'familyType'
   },
   {
    title: '是否允许经纪人主动打电话',
    align:"center",
    dataIndex: 'allowBrokerCall'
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
    label: '手机号登录',
    field: 'phone',
    component: 'Input',
    dynamicRules: ({model,schema}) => {
          return [
                 { required: true, message: '请输入手机号登录!'},
          ];
     },
  },
  {
    label: '昵称',
    field: 'nickname',
    component: 'Input',
  },
  {
    label: '头像',
    field: 'avatarUrl',
    component: 'Input',
  },
  {
    label: '工作地点坐标（用于计算通勤）',
    field: 'workLocation',
    component: 'InputNumber',
  },
  {
    label: '1单身 2情侣 3夫妻 4有娃 5三代同堂',
    field: 'familyType',
    component: 'InputNumber',
  },
  {
    label: '是否允许经纪人主动打电话',
    field: 'allowBrokerCall',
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
  phone: {title: '手机号登录',order: 0,view: 'text', type: 'string',},
  nickname: {title: '昵称',order: 1,view: 'text', type: 'string',},
  avatarUrl: {title: '头像',order: 2,view: 'text', type: 'string',},
  workLocation: {title: '工作地点坐标（用于计算通勤）',order: 3,view: 'number', type: 'number',},
  familyType: {title: '1单身 2情侣 3夫妻 4有娃 5三代同堂',order: 4,view: 'number', type: 'number',},
  allowBrokerCall: {title: '是否允许经纪人主动打电话',order: 5,view: 'number', type: 'number',},
  createdAt: {title: 'createdAt',order: 6,view: 'datetime', type: 'string',},
};

/**
* 流程表单调用这个方法获取formSchema
* @param param
*/
export function getBpmFormSchema(_formData): FormSchema[]{
  // 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}