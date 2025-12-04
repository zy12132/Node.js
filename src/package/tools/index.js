// 补零函数：确保数字为两位数，小于10则前面补0
function padZero(num) {
  return num < 10 ? '0' + num : num;
}

// 日期时间格式化函数：将时间戳/日期对象格式化为 "YYYY-MM-DD HH:mm:ss"
function dataFormat(time) {
  // 处理入参：兼容时间戳、字符串、Date对象
  const dt = new Date(time);
  // 校验日期是否有效
  if (isNaN(dt.getTime())) {
    console.error('无效的时间参数');
    return '';
  }

  const y = dt.getFullYear(); // 年（4位）
  const m = padZero(dt.getMonth() + 1); // 月（月份从0开始，需+1）
  const d = padZero(dt.getDate()); // 日
  const hh = padZero(dt.getHours()); // 时
  const mm = padZero(dt.getMinutes()); // 分
  const ss = padZero(dt.getSeconds()); // 秒

  return `${y}-${m}-${d} ${hh}:${mm}:${ss}`;
}

module.exports = {
  dataFormat
}
