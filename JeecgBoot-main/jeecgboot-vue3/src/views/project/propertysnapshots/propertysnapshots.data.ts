import {BasicColumn} from '/@/components/Table';
import {FormSchema} from '/@/components/Table';
import { rules} from '/@/utils/helper/validator';
import { render } from '/@/utils/common/renderUtils';
import { getWeekMonthQuarterYear } from '/@/utils';
//列表数据
export const columns: BasicColumn[] = [
   {
    title: '外部房源ID（贝壳/链家等）',
    align:"center",
    dataIndex: 'externalId'
   },
   {
    title: '房源标题',
    align:"center",
    dataIndex: 'title'
   },
   {
    title: '区域',
    align:"center",
    dataIndex: 'district'
   },
   {
    title: '小区名',
    align:"center",
    dataIndex: 'communityName'
   },
   {
    title: '建成年份',
    align:"center",
    dataIndex: 'buildingYear'
   },
   {
    title: '挂牌总价（万）',
    align:"center",
    dataIndex: 'totalPrice'
   },
   {
    title: '单价（万/平）',
    align:"center",
    dataIndex: 'unitPrice'
   },
   {
    title: '几室',
    align:"center",
    dataIndex: 'roomCount'
   },
   {
    title: '几厅',
    align:"center",
    dataIndex: 'hallCount'
   },
   {
    title: '建筑面积',
    align:"center",
    dataIndex: 'area'
   },
   {
    title: '朝向',
    align:"center",
    dataIndex: 'orientation'
   },
   {
    title: '楼层',
    align:"center",
    dataIndex: 'floor'
   },
   {
    title: '总楼层',
    align:"center",
    dataIndex: 'totalFloors'
   },
   {
    title: '["subway_500m","elevator","five_years_only"]',
    align:"center",
    dataIndex: 'tagsSnapshot'
   },
   {
    title: '封面图',
    align:"center",
    dataIndex: 'coverImage'
   },
   {
    title: 'VR链接',
    align:"center",
    dataIndex: 'vrLink'
   },
   {
    title: '视频链接',
    align:"center",
    dataIndex: 'videoUrl'
   },
   {
    title: '来源平台',
    align:"center",
    dataIndex: 'sourcePlatform'
   },
   {
    title: '经纪人姓名',
    align:"center",
    dataIndex: 'brokerName'
   },
   {
    title: '经纪人电话',
    align:"center",
    dataIndex: 'brokerPhone'
   },
   {
    title: '快照时间',
    align:"center",
    dataIndex: 'snapshotTime'
   },
   {
    title: '房源坐标',
    align:"center",
    dataIndex: 'location'
   },
];
//查询数据
export const searchFormSchema: FormSchema[] = [
];
//表单数据
export const formSchema: FormSchema[] = [
  {
    label: '外部房源ID（贝壳/链家等）',
    field: 'externalId',
    component: 'Input',
  },
  {
    label: '房源标题',
    field: 'title',
    component: 'Input',
  },
  {
    label: '区域',
    field: 'district',
    component: 'Input',
  },
  {
    label: '小区名',
    field: 'communityName',
    component: 'Input',
  },
  {
    label: '建成年份',
    field: 'buildingYear',
    component: 'InputNumber',
  },
  {
    label: '挂牌总价（万）',
    field: 'totalPrice',
    component: 'InputNumber',
  },
  {
    label: '单价（万/平）',
    field: 'unitPrice',
    component: 'InputNumber',
  },
  {
    label: '几室',
    field: 'roomCount',
    component: 'InputNumber',
  },
  {
    label: '几厅',
    field: 'hallCount',
    component: 'InputNumber',
  },
  {
    label: '建筑面积',
    field: 'area',
    component: 'InputNumber',
  },
  {
    label: '朝向',
    field: 'orientation',
    component: 'Input',
  },
  {
    label: '楼层',
    field: 'floor',
    component: 'Input',
  },
  {
    label: '总楼层',
    field: 'totalFloors',
    component: 'InputNumber',
  },
  {
    label: '["subway_500m","elevator","five_years_only"]',
    field: 'tagsSnapshot',
    component: 'Input',
  },
  {
    label: '封面图',
    field: 'coverImage',
    component: 'Input',
  },
  {
    label: 'VR链接',
    field: 'vrLink',
    component: 'Input',
  },
  {
    label: '视频链接',
    field: 'videoUrl',
    component: 'Input',
  },
  {
    label: '来源平台',
    field: 'sourcePlatform',
    component: 'Input',
  },
  {
    label: '经纪人姓名',
    field: 'brokerName',
    component: 'Input',
  },
  {
    label: '经纪人电话',
    field: 'brokerPhone',
    component: 'Input',
  },
  {
    label: '快照时间',
    field: 'snapshotTime',
    component: 'DatePicker',
    componentProps: {
       showTime: true,
       valueFormat: 'YYYY-MM-DD HH:mm:ss'
     },
  },
  {
    label: '房源坐标',
    field: 'location',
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
  externalId: {title: '外部房源ID（贝壳/链家等）',order: 0,view: 'text', type: 'string',},
  title: {title: '房源标题',order: 1,view: 'text', type: 'string',},
  district: {title: '区域',order: 2,view: 'text', type: 'string',},
  communityName: {title: '小区名',order: 3,view: 'text', type: 'string',},
  buildingYear: {title: '建成年份',order: 4,view: 'number', type: 'number',},
  totalPrice: {title: '挂牌总价（万）',order: 5,view: 'number', type: 'number',},
  unitPrice: {title: '单价（万/平）',order: 6,view: 'number', type: 'number',},
  roomCount: {title: '几室',order: 7,view: 'number', type: 'number',},
  hallCount: {title: '几厅',order: 8,view: 'number', type: 'number',},
  area: {title: '建筑面积',order: 9,view: 'number', type: 'number',},
  orientation: {title: '朝向',order: 10,view: 'text', type: 'string',},
  floor: {title: '楼层',order: 11,view: 'text', type: 'string',},
  totalFloors: {title: '总楼层',order: 12,view: 'number', type: 'number',},
  tagsSnapshot: {title: '["subway_500m","elevator","five_years_only"]',order: 13,view: 'text', type: 'string',},
  coverImage: {title: '封面图',order: 14,view: 'text', type: 'string',},
  vrLink: {title: 'VR链接',order: 15,view: 'text', type: 'string',},
  videoUrl: {title: '视频链接',order: 16,view: 'text', type: 'string',},
  sourcePlatform: {title: '来源平台',order: 17,view: 'text', type: 'string',},
  brokerName: {title: '经纪人姓名',order: 18,view: 'text', type: 'string',},
  brokerPhone: {title: '经纪人电话',order: 19,view: 'text', type: 'string',},
  snapshotTime: {title: '快照时间',order: 20,view: 'datetime', type: 'string',},
  location: {title: '房源坐标',order: 21,view: 'text', type: 'string',},
};

/**
* 流程表单调用这个方法获取formSchema
* @param param
*/
export function getBpmFormSchema(_formData): FormSchema[]{
  // 默认和原始表单保持一致 如果流程中配置了权限数据，这里需要单独处理formSchema
  return formSchema;
}