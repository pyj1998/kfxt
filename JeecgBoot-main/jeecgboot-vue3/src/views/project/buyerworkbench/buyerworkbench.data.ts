/**
 * 获取决策状态文案。
 * @param status 决策状态值
 */
export function getDecisionStatusText(status: number) {
  const map = {
    0: '未决策',
    1: '有意向',
    2: '不感兴趣',
    3: '已排除',
    4: '已签约',
  };
  return map[status] || '未知状态';
}

/**
 * 获取日程状态文案。
 * @param status 日程状态值
 */
export function getScheduleStatusText(status: number) {
  const map = {
    0: '规划中',
    1: '已确认',
    2: '进行中',
    3: '已完成',
    4: '已取消',
  };
  return map[status] || '未知状态';
}

/**
 * 获取用户反馈文案。
 * @param feedback 用户反馈值
 */
export function getFeedbackText(feedback: number) {
  const map = {
    1: '感兴趣',
    2: '无感',
    3: '已看过',
  };
  return map[feedback] || '未反馈';
}
