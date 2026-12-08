const cli = 'pnpm dlx shadcn-svelte@1.8.2 add';

export interface GalleryCase {
  id: string;
  name: string;
  description: string;
  commands: string[];
  docs: string;
}

function entry(id: string, description: string, commands = [`${cli} ${id}`]): GalleryCase {
  const name = id === 'input-otp' ? 'Input OTP' : id.split('-').map(part => part[0].toUpperCase() + part.slice(1)).join(' ');
  return { id, name, description, commands, docs: `https://www.shadcn-svelte.com/docs/components/${id}` };
}

export const groups = [
  { name: '表单与输入', cases: [
    entry('button', '按钮变体、点击计数和重置'),
    entry('button-group', '将相关按钮组合成一组', [`${cli} button-group button`]),
    entry('calendar', '在日历中选择日期'),
    entry('checkbox', '勾选选项并查看选中状态'),
    entry('combobox', '搜索并选择带自动完成的选项', [`${cli} button command popover`]),
    entry('date-picker', '通过弹出面板选择日期', [`${cli} button calendar popover`]),
    entry('field', '将表单标签、输入、说明和错误放在同一字段', [`${cli} field input`]),
    entry('input', '输入文本并查看实时预览', [`${cli} input field`]),
    entry('input-group', '为输入框添加图标或辅助按钮'),
    entry('input-otp', '逐位输入或粘贴一次性验证码'),
    entry('label', '将表单标签关联到对应控件', [`${cli} label input`]),
    entry('native-select', '使用浏览器原生下拉选择器'),
    entry('radio-group', '在一组选项里单选', [`${cli} radio-group label`]),
    entry('select', '从下拉列表中选择一项'),
    entry('slider', '拖动滑块调节数值'),
    entry('switch', '打开或关闭一个设置项', [`${cli} switch label`]),
    entry('textarea', '输入多行文本'),
  ] },
  { name: '布局与导航', cases: [
    entry('accordion', '展开或收起一组内容面板'),
    entry('breadcrumb', '显示当前页面所在的导航路径'),
    entry('navigation-menu', '展开站点导航菜单'),
    entry('resizable', '拖动或用键盘调整面板尺寸'),
    entry('scroll-area', '在限定高度内滚动长列表'),
    entry('separator', '在同一区域里分隔内容'),
    entry('sidebar', '组合侧栏、菜单项和当前项状态'),
    entry('tabs', '通过选项卡切换内容'),
  ] },
  { name: '浮层与对话框', cases: [
    entry('alert-dialog', '确认或取消一项操作'),
    entry('command', '筛选并执行命令'),
    entry('context-menu', '右键或使用键盘打开上下文菜单'),
    entry('dialog', '打开模态对话框编辑内容', [`${cli} dialog input`]),
    entry('drawer', '从屏幕边缘打开抽屉面板'),
    entry('dropdown-menu', '从下拉动作菜单选择命令'),
    entry('hover-card', '悬停时预览关联内容'),
    entry('menubar', '在菜单栏展开命令分组'),
    entry('popover', '在触发控件旁显示一个浮层', [`${cli} popover input`]),
    entry('sheet', '打开侧边覆盖面板', [`${cli} sheet input`]),
    entry('tooltip', '通过指针或焦点显示简短提示'),
  ] },
  { name: '反馈与状态', cases: [
    entry('alert', '在页面内展示通知或错误', [`${cli} alert button`]),
    entry('badge', '用标签呈现状态和变体'),
    entry('empty', '显示空状态和操作入口', [`${cli} empty button`]),
    entry('progress', '显示任务完成百分比'),
    entry('skeleton', '以骨架屏保留加载中的布局'),
    entry('sonner', '触发临时通知', [`${cli} sonner button`]),
    entry('spinner', '在请求期间显示加载状态'),
  ] },
  { name: '展示与媒体', cases: [
    entry('aspect-ratio', '按固定宽高比展示内容'),
    entry('attachment', '展示附件的名称、状态与操作'),
    entry('avatar', '显示头像和姓名缩写回退'),
    entry('bubble', '用气泡组织对话内容'),
    entry('card', '组合卡片标题、内容和页脚'),
    entry('carousel', '通过按钮或滑动浏览轮播内容', [`${cli} carousel card`]),
    entry('chart', '用 LayerChart 绘制图表并查看数据提示'),
    entry('data-table', '用 TanStack Table 筛选并排序表格', [`${cli} table button input`, 'pnpm add @tanstack/svelte-table@9.0.0']),
    entry('item', '组合列表项的图标、说明和操作', [`${cli} item button`]),
    entry('kbd', '显示键盘按键与快捷键'),
    entry('marker', '标记对话中的系统事件'),
    entry('message', '组合消息、发送者和正文', [`${cli} message avatar`]),
    entry('table', '展示有表头和数据行的表格'),
    entry('typography', '用 Tailwind 工具类排版标题、正文和列表', []),
  ] },
  { name: '其他', cases: [
    entry('code-block', '展示带复制操作的代码块'),
    entry('collapsible', '展开或折叠一段内容', [`${cli} collapsible button`]),
    entry('message-scroller', '浏览对话历史并跳转到最新消息', [`${cli} message-scroller message button`]),
    entry('pagination', '切换数据页并查看当前页码'),
    entry('questionnaire', '填写并提交多步问卷'),
    entry('range-calendar', '选择开始和结束日期'),
    entry('toggle', '切换按钮的按下状态'),
    entry('toggle-group', '切换一组格式选项'),
    entry('trace', '展开查看执行步骤和结果', [`${cli} trace code-block`]),
  ] },
];

export const cases = groups.flatMap(group => group.cases);
