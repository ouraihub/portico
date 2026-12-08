const cli = 'pnpm dlx shadcn-svelte@1.8.2 add';

export interface GalleryCase {
  id: string;
  name: string;
  chineseName: string;
  description: string;
  commands: string[];
  docs: string;
  viteConfig?: string;
}

function entry(id: string, chineseName: string, description: string, commands = [`${cli} ${id}`]): GalleryCase {
  const name = id === 'input-otp' ? 'Input OTP' : id.split('-').map(part => part[0].toUpperCase() + part.slice(1)).join(' ');
  return { id, name, chineseName, description, commands, docs: `https://www.shadcn-svelte.com/docs/components/${id}` };
}

export const groups = [
  { name: '表单与输入', cases: [
    entry('button', '按钮', '按钮变体、点击计数和重置'),
    entry('button-group', '按钮组', '将相关按钮组合成一组', [`${cli} button-group button`]),
    entry('calendar', '日历', '在日历中选择日期'),
    entry('checkbox', '复选框', '勾选选项并查看多选框状态'),
    entry('combobox', '组合框', '搜索并通过自动完成选择选项', [`${cli} button command popover`]),
    entry('date-picker', '日期选择器', '通过弹出面板选择日期', [`${cli} button calendar popover`]),
    entry('field', '表单字段', '检查邮箱格式，查看说明和错误如何关联到输入框', [`${cli} field input button`]),
    entry('input', '输入框', '输入文本并查看实时预览', [`${cli} input field`]),
    entry('input-group', '输入框组', '为输入框添加图标或辅助按钮'),
    entry('input-otp', '验证码输入', '逐位输入或粘贴一次性验证码'),
    entry('label', '标签', '将表单标签关联到对应控件', [`${cli} label input`]),
    entry('native-select', '原生下拉框', '使用浏览器原生下拉选择器'),
    entry('radio-group', '单选组', '在一组选项里单选', [`${cli} radio-group label`]),
    entry('select', '下拉选择', '选择发布状态，查看绑定值', [`${cli} select`]),
    entry('slider', '滑块', '拖动滑块调节数值'),
    entry('switch', '开关', '打开或关闭一个设置项', [`${cli} switch label`]),
    entry('textarea', '文本域', '输入多行文本'),
  ] },
  { name: '布局与导航', cases: [
    entry('accordion', '手风琴', '展开或收起一组内容面板'),
    entry('breadcrumb', '面包屑', '显示当前页面所在的导航路径'),
    entry('navigation-menu', '导航菜单', '展开站点导航菜单'),
    entry('resizable', '可调面板', '拖动或用键盘调整面板尺寸'),
    entry('scroll-area', '滚动区域', '在限定高度内滚动长列表'),
    entry('separator', '分隔线', '在同一区域里分隔内容'),
    entry('sidebar', '侧栏', '组合侧栏、菜单项和当前项状态'),
    entry('tabs', '选项卡', '通过选项卡切换内容'),
  ] },
  { name: '浮层与对话框', cases: [
    entry('alert-dialog', '确认弹窗', '确认或取消一项操作'),
    entry('command', '命令面板', '筛选并执行命令'),
    entry('context-menu', '右键菜单', '右键或使用键盘打开上下文菜单'),
    entry('dialog', '对话框', '打开模态弹窗编辑内容', [`${cli} dialog input`]),
    entry('drawer', '抽屉', '从屏幕边缘打开抽屉面板'),
    entry('dropdown-menu', '下拉菜单', '从下拉动作菜单选择命令'),
    entry('hover-card', '悬停卡片', '悬停时预览关联内容'),
    entry('menubar', '菜单栏', '在菜单栏展开命令分组'),
    entry('popover', '弹出浮层', '在触发控件旁显示一个浮层', [`${cli} popover input`]),
    entry('sheet', '侧滑面板', '打开侧边覆盖面板', [`${cli} sheet input`]),
    entry('tooltip', '工具提示', '通过指针或焦点显示悬浮提示'),
  ] },
  { name: '反馈与状态', cases: [
    entry('alert', '警示', '在页面内展示通知或错误', [`${cli} alert button`]),
    entry('badge', '徽标', '用标签呈现状态和变体'),
    entry('empty', '空状态', '显示空状态和操作入口', [`${cli} empty button`]),
    entry('progress', '进度条', '显示任务完成百分比'),
    entry('skeleton', '骨架屏', '以骨架屏保留加载中的布局'),
    entry('sonner', '轻提示', '触发临时通知', [`${cli} sonner button`]),
    entry('spinner', '加载指示器', '在请求期间显示加载状态'),
  ] },
  { name: '展示与媒体', cases: [
    entry('aspect-ratio', '宽高比', '按固定宽高比展示内容'),
    entry('attachment', '附件', '展示附件的名称、状态与操作'),
    entry('avatar', '头像', '显示头像和姓名缩写回退'),
    entry('bubble', '对话气泡', '用气泡组织对话内容'),
    entry('card', '卡片', '组合卡片标题、内容和页脚'),
    entry('carousel', '轮播', '通过按钮或滑动浏览轮播内容', [`${cli} carousel card`]),
    entry('chart', '图表', '用 LayerChart 绘制图表并查看数据提示'),
    {
      ...entry('data-table', '数据表格', '用 TanStack Table 筛选并排序表格', [`${cli} table button input`, 'pnpm add @tanstack/svelte-table@9.0.0']),
      viteConfig: `define: { 'process.env.NODE_ENV': JSON.stringify('production') },`,
    },
    entry('item', '列表项', '组合列表项的图标、说明和操作', [`${cli} item button`]),
    entry('kbd', '键盘按键', '显示键盘按键与快捷键'),
    entry('marker', '事件标记', '标记对话中的系统事件'),
    entry('message', '消息', '组合消息、发送者和正文', [`${cli} message avatar`]),
    entry('table', '表格', '展示有表头和数据行的表格'),
    entry('typography', '排版', '用 Tailwind 工具类排版标题、正文和列表', []),
  ] },
  { name: '其他', cases: [
    entry('code-block', '代码块', '展示带复制操作的代码块'),
    entry('collapsible', '折叠区', '展开或折叠一段内容', [`${cli} collapsible button`]),
    entry('message-scroller', '消息滚动区', '浏览对话历史并跳转到最新消息', [`${cli} message-scroller message button`]),
    entry('pagination', '分页', '切换数据页并查看当前页码'),
    entry('questionnaire', '问卷', '填写并提交多步问卷'),
    entry('range-calendar', '日期范围日历', '选择开始和结束日期'),
    entry('toggle', '切换按钮', '切换按钮的按下状态'),
    entry('toggle-group', '切换按钮组', '切换一组格式选项'),
    entry('trace', '执行记录', '展开查看执行步骤和追踪结果', [`${cli} trace code-block`]),
  ] },
];

export const cases = groups.flatMap(group => group.cases);

const aliases: Record<string, string> = {
  'alert-dialog': '确认框 警告对话框',
  checkbox: '多选框 勾选框',
  combobox: '自动补全 自动完成 可搜索下拉框',
  dialog: '弹窗 模态框',
  'dropdown-menu': '下拉动作菜单 操作菜单',
  'input-otp': '一次性密码 OTP',
  pagination: '页码 翻页',
  'range-calendar': '日期区间 日期范围',
  select: '选择器 下拉框 下拉列表',
  sonner: 'Toast 消息提示',
  tabs: '页签 标签页',
  trace: '追踪 跟踪记录',
};

export function searchRank(item: GalleryCase, group: string, words: string[]) {
  const names = [item.name.toLowerCase(), item.chineseName];
  const nameText = names.join(' ');
  const terms = (aliases[item.id] ?? '').toLowerCase().split(' ');
  const keywords = `${nameText} ${terms.join(' ')}`;
  const query = words.join(' ');
  if (names.includes(query)) return 0;
  if (terms.includes(query)) return 1;
  if (words.every(word => nameText.includes(word))) return 2;
  if (words.every(word => keywords.includes(word))) return 3;
  const description = `${keywords} ${item.description} ${group}`.toLowerCase();
  return words.every(word => description.includes(word)) ? 4 : -1;
}
