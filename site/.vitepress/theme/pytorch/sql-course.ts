import questions from '../../../../exercises/sql/questions.json';

export const sqlQuestions = questions;
export const sqlCategories = [
  ['basic', '基础查询'], ['joins', '连接与子查询'], ['updates', '增删改'],
  ['aggregates', '聚合与窗口函数'], ['date', '日期与时间'],
  ['string', '字符串'], ['recursive', '递归查询'],
] as const;
