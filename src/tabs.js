/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const allCount = tasks.length;
  const doneCount = tasks.filter(task => task.done === true).length;
  const activeCount = allCount - doneCount;
  const normalized = typeof current === 'string'
    ? current.trim().toLowerCase()
    : '';
  const selected = ['all', 'active', 'done'].includes(normalized)
    ? normalized
    : 'all';

  const tabs = [
    `Tất cả (${allCount})`,
    `Đang làm (${activeCount})`,
    `Đã xong (${doneCount})`,
  ];

  tabs.forEach((tab, index) => {
    if (['all', 'active', 'done'][index] === selected) {
      tabs[index] = `[${tab}]`;
    }
  });

  return tabs.join(' · ');
}
module.exports = { renderTabs };
