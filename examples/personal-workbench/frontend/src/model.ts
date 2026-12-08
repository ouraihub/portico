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
  statusBeforeCompletion?: Exclude<Status, '已完成'>;
};
export type Project = { id: string; name: string; detail: string };
export type Appointment = { id: string; date: string; time: string; title: string };
export type Entry = { id: string; title: string; detail: string };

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
}

export const storageKey = 'portico.personal-workbench.v1';

export function localDate(now = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

const demoDueDays: Record<string, string> = {
  t1: '12', t2: '20', t3: '22', t4: '15',
  t5: '20', t6: '24', t7: '25', t8: '28',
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
    { id: 't4', title: '准备周五评审材料', project: 'p2', status: '待办', priority: '高', urgent: true, dueDate: date, dueTime: '18:00' },
    { id: 't5', title: '汇总试用反馈', project: 'p2', status: '进行中', priority: '普通', urgent: true, dueDate: date, dueTime: '17:00' },
    { id: 't6', title: '确认发布窗口', project: 'p2', status: '已完成', priority: '普通' },
    { id: 't7', title: '归档上周会议纪要', project: 'p3', status: '已完成', priority: '普通' },
    { id: 't8', title: '补齐资料标签', project: 'p3', status: '待办', priority: '普通' },
  ];
  fillDemoDueDates(tasks, date);
  return {
    tasks,
    projects: [
      { id: 'p1', name: '品牌升级', detail: '整理访谈与方案，准备视觉评审。' },
      { id: 'p2', name: '产品发布', detail: '收集试用反馈，跟进上线事项。' },
      { id: 'p3', name: '内部知识库', detail: '集中整理常用文档与流程。' },
    ],
    schedule: [
      { id: 'a1', date, time: '09:30', title: '需求对齐会' },
      { id: 'a2', date, time: '11:00', title: '品牌方案初稿检查' },
      { id: 'a3', date, time: '13:30', title: '客户反馈整理' },
      { id: 'a4', date, time: '15:30', title: '发布风险复盘' },
      { id: 'a5', date, time: '17:10', title: '梳理明日行动' },
    ],
    files: [
      { id: 'f1', title: '品牌访谈纪要', detail: '研究资料 · 品牌升级' },
      { id: 'f2', title: '发布检查清单', detail: '流程文档 · 产品发布' },
      { id: 'f3', title: '工作台使用指引', detail: '内部文档 · 知识库' },
    ],
    reviews: [{ id: 'r1', title: '试用反馈复盘', detail: '将反馈按影响面分组，优先确认会阻碍用户完成任务的问题。' }],
    notes: [{ id: 'n1', title: '周会纪要', detail: '周五评审聚焦首页信息层级和发布检查项，会后更新责任人。' }],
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
