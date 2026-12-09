export const statuses = ['待办', '进行中', '待验收', '已完成'] as const;
export type Status = typeof statuses[number];
export type Task = {
  id: string;
  title: string;
  project: string;
  status: Status;
  priority: '高' | '普通';
  urgent?: boolean;
  dueDate?: string | null;
  dueTime?: string;
  description?: string;
  tags?: string[];
  subtasks?: { title: string; completed: boolean }[];
  createdOn?: string;
  completedOn?: string;
  statusBeforeCompletion?: Exclude<Status, '已完成'>;
};
export type Project = { id: string; name: string; detail: string; dueDate?: string };
export type Appointment = { id: string; date: string; time: string; title: string; endTime?: string; location?: string; scope?: 'mine' | 'team' | 'shared' };
export type Entry = { id: string; title: string; detail: string; date?: string; category?: string; completed?: boolean; shared?: boolean; fileName?: string; fileData?: string };
export type TeamMessage = { id: string; author: string; text: string; at: string; liked?: boolean };
export type WorkspaceNotifications = { tasks: boolean; messages: boolean; email: boolean };

export interface WorkspaceData {
  tasks: Task[];
  projects: Project[];
  schedule: Appointment[];
  files: Entry[];
  reviews: Entry[];
  notes: Entry[];
  people: Entry[];
  name: string;
  compact: boolean;
  messages?: TeamMessage[];
  notifications?: WorkspaceNotifications;
  startInCalendar?: boolean;
}

export const storageKey = 'portico.personal-workbench.v1';

export function localDate(now = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export function offsetDate(day: string, offset: number) {
  const date = new Date(`${day}T12:00`);
  date.setDate(date.getDate() + offset);
  return localDate(date);
}

const demoDueDays: Record<string, string> = {
  t1: '12', t2: '20', t3: '22', t4: '15',
  t5: '20', t6: '24', t7: '25', t8: '28',
  t10: '15', t11: '18', t12: '20', t13: '22',
  t14: '12', t15: '14', t16: '16', t17: '20',
  t18: '08', t19: '07', t20: '06',
};

function fillDemoDueDates(tasks: Task[], date: string) {
  const month = date.slice(0, 7);
  for (const task of tasks) {
    // A cleared date is saved as null so reloading keeps it empty.
    if (task.dueDate === undefined && Object.hasOwn(demoDueDays, task.id)) {
      task.dueDate = `${month}-${demoDueDays[task.id]}`;
    }
  }
}

export function initialData(): WorkspaceData {
  const date = localDate();
  const tasks: Task[] = [
    { id: 't1', title: '整理品牌访谈要点', project: 'p1', status: '进行中', priority: '高' },
    { id: 't2', title: '复核首页信息层级', project: 'p1', status: '待验收', priority: '普通' },
    { id: 't3', title: '完成品牌素材盘点', project: 'p1', status: '已完成', priority: '普通' },
    { id: 't4', title: '准备周五评审材料', project: 'p2', status: '待办', priority: '高', urgent: true },
    { id: 't5', title: '汇总试用反馈', project: 'p2', status: '进行中', priority: '普通', urgent: true },
    { id: 't6', title: '确认发布窗口', project: 'p2', status: '已完成', priority: '普通' },
    { id: 't7', title: '归档上周会议纪要', project: 'p3', status: '已完成', priority: '普通' },
    { id: 't8', title: '补齐资料标签', project: 'p3', status: '待办', priority: '普通' },
    { id: 't9', title: '完成发布流程交接', project: 'p4', status: '已完成', priority: '普通' },
    // Extra tasks for richer kanban columns
    { id: 't10', title: '评估 AI 工具在研发中的应用', project: 'p1', status: '待办', priority: '高' },
    { id: 't11', title: '优化设备联机稳定性', project: 'p2', status: '待办', priority: '普通' },
    { id: 't12', title: '撰写项目周报', project: 'p1', status: '待办', priority: '普通' },
    { id: 't13', title: '调研开源视觉库', project: 'p3', status: '待办', priority: '普通' },
    { id: 't14', title: '开发 MES 数据对接接口', project: 'p2', status: '进行中', priority: '高' },
    { id: 't15', title: '实现设备参数配置功能', project: 'p2', status: '进行中', priority: '普通' },
    { id: 't16', title: '优化报表导出性能', project: 'p1', status: '进行中', priority: '普通' },
    { id: 't17', title: '增加日志分析功能', project: 'p3', status: '进行中', priority: '普通' },
    { id: 't18', title: '修复登录异常问题', project: 'p2', status: '已完成', priority: '高' },
    { id: 't19', title: '完善用户权限管理', project: 'p1', status: '已完成', priority: '普通' },
    { id: 't20', title: '更新帮助文档', project: 'p3', status: '已完成', priority: '普通' },
    // Overdue tasks (due date in the past, not completed)
    { id: 't21', title: '增加数据备份功能', project: 'p2', status: '待办', priority: '高', urgent: true },
    { id: 't22', title: '优化查询性能', project: 'p1', status: '进行中', priority: '普通' },
  ];
  const createdOffsets = [-6, -6, -6, -5, -3, -3, -2, 0, -2, -4, -4, -3, -3, -5, -5, -4, -4, -7, -6, -5, -1, -2];
  createdOffsets.forEach((offset, index) => { if (tasks[index]) tasks[index].createdOn = offsetDate(date, offset); });
  tasks[2].completedOn = offsetDate(date, -4);
  tasks[5].completedOn = offsetDate(date, -1);
  tasks[6].completedOn = date;
  tasks[8].completedOn = offsetDate(date, -1);
  tasks[17].completedOn = offsetDate(date, -2); // t18
  tasks[18].completedOn = offsetDate(date, -3); // t19
  tasks[19].completedOn = offsetDate(date, -4); // t20
  // Set overdue due dates
  tasks[20].dueDate = offsetDate(date, -2); // t21 overdue
  tasks[21].dueDate = offsetDate(date, -1); // t22 overdue
  fillDemoDueDates(tasks, date);
  return {
    tasks,
    projects: [
      { id: 'p1', name: '品牌升级', detail: '整理访谈与方案，准备视觉评审。', dueDate: offsetDate(date, 7) },
      { id: 'p2', name: '产品发布', detail: '收集试用反馈，跟进上线事项。', dueDate: offsetDate(date, 10) },
      { id: 'p3', name: '内部知识库', detail: '集中整理常用文档与流程。', dueDate: offsetDate(date, -2) },
      { id: 'p4', name: '发布流程梳理', detail: '已完成发布检查和交接。', dueDate: date },
    ],
    schedule: [
      { id: 'a1', date, time: '09:30', endTime: '10:30', location: '研发部会议室', title: '需求对齐会' },
      { id: 'a2', date, time: '11:00', endTime: '12:00', location: '线上会议', title: '品牌方案初稿检查', scope: 'team' },
      { id: 'a3', date, time: '13:30', endTime: '14:30', location: '会议室 A', title: '客户反馈整理' },
      { id: 'a4', date: offsetDate(date, 2), time: '15:30', title: '发布风险复盘', scope: 'shared' },
      { id: 'a5', date: offsetDate(date, 5), time: '17:10', title: '梳理下周行动' },
    ],
    files: [
      { id: 'f1', title: '品牌访谈纪要', detail: '研究资料 · 品牌升级', category: '文档', date },
      { id: 'f2', title: '发布检查清单', detail: '流程文档 · 产品发布', category: '文档', date: offsetDate(date, -5) },
      { id: 'f3', title: '工作台使用指引', detail: '内部文档 · 知识库', category: '其他', date: offsetDate(date, -12) },
    ],
    reviews: [
      { id: 'r1', title: '试用反馈复盘', detail: '优先确认会阻碍用户完成任务的问题。', date, category: '项目复盘', completed: true },
      { id: 'r2', title: '产品发布复盘', detail: '复核交接节奏和后续待办。', date: offsetDate(date, -2), category: '项目复盘' },
    ],
    notes: [
      { id: 'n1', title: '周会纪要', detail: '周五评审聚焦首页信息层级和发布检查项。', date, shared: true },
      { id: 'n2', title: '品牌方案评审纪要', detail: '下次评审前补齐素材。', date: offsetDate(date, -4) },
    ],
    messages: [
      { id: 'msg1', author: '林澄', text: '请大家看一下最新的需求文档。', at: `${date}T09:30:00`, liked: true },
      { id: 'msg2', author: '杨帆', text: '品牌方案已更新，欢迎反馈。', at: `${date}T11:00:00` },
    ],
    people: [
      { id: 'm1', title: '林澄', detail: '产品 · 推进评审和排期' },
      { id: 'm2', title: '杨帆', detail: '设计 · 跟进品牌方案' },
      { id: 'm3', title: '李文', detail: '开发 · 负责发布检查' },
    ],
    name: '工作伙伴',
    compact: false,
  };
}

export function restoreData(): WorkspaceData {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      const data = JSON.parse(saved) as WorkspaceData;
      const date = localDate();
      for (const item of data.schedule) item.date ??= date;
      data.messages ??= [];
      fillDemoDueDates(data.tasks, date);
      return data;
    }
  } catch {
    // Browser storage can be unavailable.
  }
  return initialData();
}

export function projectProgress(tasks: Task[], project: string) {
  const assigned = tasks.filter(task => task.project === project);
  const complete = assigned.filter(task => task.status === '已完成').length;
  return { total: assigned.length, complete, percent: assigned.length ? Math.round(complete * 100 / assigned.length) : 0 };
}
