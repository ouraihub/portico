<script lang="ts">
  import { untrack } from 'svelte';
  import ArrowRight from '@lucide/svelte/icons/arrow-right';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import ChevronLeft from '@lucide/svelte/icons/chevron-left';
  import ChevronRight from '@lucide/svelte/icons/chevron-right';
  import Clock3 from '@lucide/svelte/icons/clock-3';
  import MapPin from '@lucide/svelte/icons/map-pin';
  import Plus from '@lucide/svelte/icons/plus';
  import { localDate, offsetDate, type Appointment } from './model.js';

  let { appointments, today, calendar, query, create }: {
    appointments: Appointment[];
    today: string;
    calendar: boolean;
    query: string;
    create?: (date?: string) => void;
  } = $props();

  const weekdays = ['一', '二', '三', '四', '五', '六', '日'];
  const views = [{ id: 'month', label: '月' }, { id: 'week', label: '周' }, { id: 'day', label: '日' }] as const;
  const scopes = [
    { id: 'all', label: '全部' },
    { id: 'mine', label: '我的日程' },
    { id: 'team', label: '团队日程' },
    { id: 'shared', label: '共享日程' },
  ] as const;
  const monthLabel = new Intl.DateTimeFormat('zh-CN', { year: 'numeric', month: 'long' });
  const dayLabel = new Intl.DateTimeFormat('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' });

  let view = $state<typeof views[number]['id']>('month');
  let scope = $state<typeof scopes[number]['id']>('all');
  let selectedDate = $state(untrack(() => today));
  let clock = $state(new Date());
  $effect(() => {
    const timer = setInterval(() => clock = new Date(), 30000);
    return () => clearInterval(timer);
  });

  const cursor = $derived(dateFor(selectedDate));

  function dateFor(value: string) { return new Date(`${value}T12:00:00`); }
  const addDays = offsetDate;
  function dayAppointments(date: string) {
    return visible.filter(item => item.date === date).sort((a, b) => a.time.localeCompare(b.time));
  }
  function periodDays(start: string, count: number) {
    return Array.from({ length: count }, (_, index) => addDays(start, index));
  }
  function tone(item: Appointment) { return item.scope ?? 'mine'; }
  function scopeLabel(item: Appointment) { return scopes.find(option => option.id === tone(item))?.label ?? '我的日程'; }
  function status(item: Appointment) {
    const now = clock.toTimeString().slice(0, 5);
    if (item.date > today || (item.date === today && item.time > now)) return '待开始';
    if (item.date === today && item.endTime && item.endTime > now) return '进行中';
    return '已结束';
  }

  function select(date: string) { selectedDate = date; }
  function shift(amount: number) {
    if (view !== 'month') {
      select(addDays(selectedDate, amount * (view === 'week' ? 7 : 1)));
      return;
    }
    const next = new Date(cursor.getFullYear(), cursor.getMonth() + amount, 1, 12);
    const lastDay = new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate();
    next.setDate(Math.min(lastDay, cursor.getDate()));
    select(localDate(next));
  }
  function resetToday() { select(today); }
  function weekStart(date: string) {
    const value = dateFor(date);
    value.setDate(value.getDate() - ((value.getDay() + 6) % 7));
    return localDate(value);
  }

  const visible = $derived(appointments
    .filter(item => scope === 'all' || tone(item) === scope)
    .filter(item => {
      const needle = query.trim().toLowerCase();
      return !needle || [item.title, item.location, item.date, item.time].some(value => value?.toLowerCase().includes(needle));
    }));
  const monthDays = $derived.by(() => {
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1, 12);
    const offset = (first.getDay() + 6) % 7;
    const count = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
    const total = offset + count > 35 ? 42 : 35;
    return Array.from({ length: total }, (_, index) => {
      const date = new Date(cursor.getFullYear(), cursor.getMonth(), index - offset + 1, 12);
      return { date: localDate(date), day: date.getDate(), current: date.getMonth() === cursor.getMonth() };
    });
  });
  const weekDays = $derived(periodDays(weekStart(selectedDate), 7));
  const period = $derived(calendar && view === 'month' ? monthLabel.format(cursor) : dayLabel.format(dateFor(selectedDate)));
  const selectedAppointments = $derived(dayAppointments(selectedDate));
  const timelineGroups = $derived.by(() => {
    const todayItems = visible.filter(item => item.date === today);
    const todaySorted = [...todayItems].sort((a, b) => {
      const aUpcoming = status(a) !== '已结束';
      const bUpcoming = status(b) !== '已结束';
      if (aUpcoming !== bUpcoming) return aUpcoming ? -1 : 1;
      return aUpcoming ? a.time.localeCompare(b.time) : b.time.localeCompare(a.time);
    });
    const upcoming = [...visible].filter(item => item.date > today).sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
    const ended = [...visible].filter(item => item.date < today).sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`));
    return [
      { label: '今天', items: todaySorted },
      { label: '即将开始', items: upcoming },
      { label: '已结束', items: ended },
    ].filter(group => group.items.length);
  });
</script>

<section class="cs-panel" aria-label={calendar ? '日历' : '日程安排'}>
  {#if calendar}
  <div class="cs-tools">
    <div class="cs-period">
      <button type="button" aria-label="上一个时段" onclick={() => shift(-1)}><ChevronLeft size={18} aria-hidden="true" /></button>
      <strong>{period}</strong>
      <button type="button" aria-label="下一个时段" onclick={() => shift(1)}><ChevronRight size={18} aria-hidden="true" /></button>
      <button class="cs-today" type="button" onclick={resetToday}>今天</button>
    </div>
    <div class="cs-controls">
        <div class="cs-view-switch" role="group" aria-label="日历视图">
          {#each views as option (option.id)}
            <button type="button" aria-pressed={view === option.id} onclick={() => view = option.id}>{option.label}</button>
          {/each}
        </div>
      {#if create}<button class="cs-create" type="button" onclick={() => create?.(selectedDate)}><Plus size={16} aria-hidden="true" />新建日程</button>{/if}
    </div>
  </div>

    {#if view === 'month'}
      <div class="cs-calendar" aria-label={period}>
        <div class="cs-weekdays">{#each weekdays as weekday}<span>{weekday}</span>{/each}</div>
        <div class="cs-grid">
          {#each monthDays as cell (cell.date)}
            {@const events = dayAppointments(cell.date)}
            <button type="button" aria-label={`${dayLabel.format(dateFor(cell.date))}，${events.length} 项日程`} aria-pressed={selectedDate === cell.date} class:adjacent={!cell.current} class:selected={selectedDate === cell.date} class:current={today === cell.date} class="cs-cell" onclick={() => select(cell.date)}>
              <span class="cs-day-number">{cell.day}</span>
              <span class="cs-cell-events">
                {#each events as item (item.id)}<span class="cs-event-chip" data-tone={tone(item)} title={item.title}>{item.time} {item.title}</span>{/each}
              </span>
            </button>
          {/each}
        </div>
      </div>
    {:else}
      {@const days = view === 'week' ? weekDays : [selectedDate]}
      <div class="cs-range-grid" class:single={view === 'day'}>
        {#each days as date (date)}
          <button type="button" aria-label={`${dayLabel.format(dateFor(date))}，${dayAppointments(date).length} 项日程`} aria-pressed={date === selectedDate} class:selected={date === selectedDate} class:current={date === today} onclick={() => select(date)}>
            <small>{weekdays[(dateFor(date).getDay() + 6) % 7]}</small><strong>{date.slice(8)}</strong>
            <span>{dayAppointments(date).length} 项</span>
          </button>
        {/each}
      </div>
    {/if}

    <section class="cs-selected" aria-labelledby="cs-selected-title">
      <div class="cs-section-head"><h2 id="cs-selected-title">{selectedDate === today ? '今日日程' : '当天日程'} · {dayLabel.format(dateFor(selectedDate))}</h2><a href="#schedule">全部 <ArrowRight size={14} aria-hidden="true" /></a></div>
      <ul class="cs-day-list">
        {#each selectedAppointments as item (item.id)}
          <li data-tone={tone(item)}><time>{item.time}{#if item.endTime}–{item.endTime}{/if}</time><div><strong>{item.title}</strong><span>{#if item.location}<MapPin size={14} aria-hidden="true" />{item.location}{/if}<em>{status(item)}</em></span></div></li>
        {:else}<li class="cs-empty">这一天暂无日程</li>{/each}
      </ul>
    </section>
  {:else}
    <div class="cs-schedule" id="schedule">
      <div class="cs-scope-tabs" role="group" aria-label="日程范围">
        {#each scopes as option (option.id)}<button type="button" aria-pressed={scope === option.id} onclick={() => scope = option.id}>{option.label}</button>{/each}
      </div>
      {#if timelineGroups.length}
        <div class="cs-timeline-groups">
          {#each timelineGroups as group, groupIndex (group.label)}
            <section class="cs-timeline-group" aria-labelledby={'cs-group-' + groupIndex}>
              <h3 id={'cs-group-' + groupIndex}>{group.label}</h3>
              <ul class="cs-timeline">
                {#each group.items as item (item.id)}
                  <li id={'pw-item-' + item.id} tabindex="-1" data-tone={tone(item)}><time datetime={`${item.date}T${item.time}`}>{item.date === today ? '今天' : item.date}<br /><strong>{item.time}</strong>{#if item.endTime}<small>–{item.endTime}</small>{/if}</time><i aria-hidden="true"></i><div><strong>{item.title}</strong><span>{scopeLabel(item)}{#if item.location} · {item.location}{/if}</span></div><em>{status(item)}</em></li>
                {/each}
              </ul>
            </section>
          {/each}
        </div>
      {:else}<p class="cs-empty">暂无匹配的日程</p>{/if}
    </div>
  {/if}
</section>
