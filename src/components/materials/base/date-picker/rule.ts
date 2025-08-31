export const disabledDateRule = [
  {
    label: '今天不可选',
    value: `function disableDate(cur) {
      const today = dayjs();
      return cur.isSame(today, 'day');
    }`,
  },
  {
    label: '过去的日期不可选(不包含今天)',
    value: `function disableDate(cur) {
      const today = dayjs();
      return cur.isBefore(today, 'day');
    }`,
  },
  {
    label: '未来的日期不可选(不包含今天)',
    value: `function disableDate(cur) {
      const today = dayjs();
      return cur.isAfter(today, 'day');
    }`,
  },
]
