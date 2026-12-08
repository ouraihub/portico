# 个人工作台

使用 Portico 提供页面与静态资源，用 Svelte 组织同页切换的十个面板。任务清单和看板共用任务数据，完成状态会更新总览和项目进度。搜索结果可以定位对应记录。

示例数据和显示偏好保存在当前浏览器。资料档案登记名称和分类，团队协同演示成员与分工。示例使用本地记录，不依赖数据库或后台账号。

日程按本地日期和时间排列，总览只显示当天安排。首次读取旧版无日期记录时会补为当天，时间投入图展示固定示例计划。

## 运行

```sh
zig build run
```

打开 <http://127.0.0.1:8086/personal-workbench>。按需设置 `PORTICO_PREVIEW_PORT` 更换监听端口。

## 修改外观或前端

`src/assets/tokens.css` 定义七套配色与浅深模式，同时集中定义面板间距、密度、圆角、宽度、文字尺寸和控件高度。页面样式和主题预览引用这些变量。修改 token 后重新构建 Zig 即可。

修改 Svelte 或布局样式后，在 `frontend/` 中执行以下命令，再回到示例目录运行 `zig build run`。

```sh
pnpm install --frozen-lockfile
pnpm check
pnpm build
```
