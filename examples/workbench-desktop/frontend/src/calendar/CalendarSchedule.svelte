<script lang="ts">
  import { untrack } from 'svelte';
  import ArrowRight from '@lucide/svelte/icons/arrow-right';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import ChevronLeft from '@lucide/svelte/icons/chevron-left';
  import ChevronRight from '@lucide/svelte/icons/chevron-right';
  import Clock3 from '@lucide/svelte/icons/clock-3';
  import MapPin from '@lucide/svelte/icons/map-pin';
  import Plus from '@lucide/svelte/icons/plus';
  import { localDate, offsetDate, type Appointment } from '../model.js';
  import { t, language } from '../locale.js';

  let { appointments, today, calendar, query, create }: {
    appointments: Appointment[];
    today: string;
    calendar: boolean;
    query: string;
    create?: (date?: string) => void;
  } = $props();

  const weekdayLabels = { 'zh-CN': ['一', '二', '三', '四', '五', '六', '日'], en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] } as const;
  const views = $derived([
    { id: 'month', label: $t('月', 'Month') },
    { id: 'week', label: $t('周', 'Week') },
    { id: 'day', label: $t('日', 'Day') },
  ] as const);
  const scopeLabels = $derived({ all: $t('全部', 'All'), mine: $t('我的日程', 'My schedule'), team: $t('团队日程', 'Team schedule'), shared: $t('共享日程', 'Shared schedule') });
  const groupLabels = $derived({ today: $t('今天', 'Today'), upcoming: $t('即将开始', 'Upcoming'), ended: $t('已结束', 'Ended') });
  const scopes = ['all', 'mine', 'team', 'shared'] as const;
  const weekdays = $derived(weekdayLabels[$language === 'zh-CN' ? 'zh-CN' : 'en']);
  const monthLabel = $derived(new Intl.DateTimeFormat($language, { year: 'numeric', month: 'long' }));
  const dayLabel = $derived(new Intl.DateTimeFormat($language, { month: 'long', day: 'numeric', weekday: 'long' }));
  const shortDateLabel = $derived(new Intl.DateTimeFormat($language, { year: 'numeric', month: 'short', day: 'numeric' }));
  const timeFormat = $derived(new Intl.DateTimeFormat($language, { timeStyle: 'short', timeZone: 'UTC' }));
  const countFormat = $derived(new Intl.NumberFormat($language));

  let view = $state<typeof views[number]['id']>('month');
  let scope = $state<typeof scopes[number]>('all');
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
  function statusKey(item: Appointment) {
    const now = clock.toTimeString().slice(0, 5);
    if (item.date > today || (item.date === today && item.time > now)) return 'upcoming';
    if (item.date === today && item.endTime && item.endTime > now) return 'active';
    return 'ended';
  }
  function statusLabel(item: Appointment) {
    const status = statusKey(item);
    return status === 'upcoming' ? $t('待开始', 'Upcoming') : status === 'active' ? $t('进行中', 'In progress') : $t('已结束', 'Ended');
  }
  function dateLabel(value: string) { return value === today ? $t('今天', 'Today') : shortDateLabel.format(dateFor(value)); }
  function timeLabel(value: string) {
    const date = new Date(`2000-01-01T${value}Z`);
    return Number.isNaN(date.getTime()) ? value : timeFormat.format(date);
  }
  function dayDescription(date: string, count: number) {
    const day = dayLabel.format(dateFor(date));
    const number = countFormat.format(count);
    return $t(`${day}，${number} 项日程`, `${day}, ${number} ${count === 1 ? 'event' : 'events'}`);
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
      return !needle || [item.title, item.location, item.date, item.time].some(value => value?.toLowerCase().includes(needle)) || item.participants?.some(name => name.toLowerCase().includes(needle));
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
      const aUpcoming = statusKey(a) !== 'ended';
      const bUpcoming = statusKey(b) !== 'ended';
      if (aUpcoming !== bUpcoming) return aUpcoming ? -1 : 1;
      return aUpcoming ? a.time.localeCompare(b.time) : b.time.localeCompare(a.time);
    });
    const upcoming = [...visible].filter(item => item.date > today).sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
    const ended = [...visible].filter(item => item.date < today).sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`));
    return ([
      { id: 'today', items: todaySorted },
      { id: 'upcoming', items: upcoming },
      { id: 'ended', items: ended },
    ] as const).filter(group => group.items.length);
  });
</script>

<section class="cs-panel" aria-label={calendar ? $t('日历', 'Calendar') : $t('日程安排', 'Schedule')}>
  {#if calendar}
  <div class="cs-tools">
    <div class="cs-period">
      <button type="button" aria-label={$t('上一个时段', 'Previous period')} onclick={() => shift(-1)}><ChevronLeft size={18} aria-hidden="true" /></button>
      <strong>{period}</strong>
      <button type="button" aria-label={$t('下一个时段', 'Next period')} onclick={() => shift(1)}><ChevronRight size={18} aria-hidden="true" /></button>
      <button class="cs-today" type="button" onclick={resetToday}>{$t('今天', 'Today')}</button>
    </div>
    <div class="cs-controls">
        <div class="cs-view-switch" role="group" aria-label={$t('日历视图', 'Calendar view')}>
          {#each views as option (option.id)}
            <button type="button" aria-pressed={view === option.id} onclick={() => view = option.id}>{option.label}</button>
          {/each}
        </div>
      {#if create}<button class="cs-create" type="button" onclick={() => create?.(selectedDate)}><Plus size={16} aria-hidden="true" />{$t('新建日程', 'New event')}</button>{/if}
    </div>
  </div>

    {#if view === 'month'}
      <div class="cs-calendar" aria-label={period}>
        <div class="cs-weekdays">{#each weekdays as weekday}<span>{weekday}</span>{/each}</div>
        <div class="cs-grid">
          {#each monthDays as cell (cell.date)}
            {@const events = dayAppointments(cell.date)}
            <button type="button" aria-label={dayDescription(cell.date, events.length)} aria-pressed={selectedDate === cell.date} class:adjacent={!cell.current} class:selected={selectedDate === cell.date} class:current={today === cell.date} class="cs-cell" onclick={() => select(cell.date)}>
              <span class="cs-day-number">{countFormat.format(cell.day)}</span>
              <span class="cs-cell-events">
                {#each events as item (item.id)}<span class="cs-event-chip" data-tone={tone(item)} title={item.title}>{timeLabel(item.time)} {item.title}</span>{/each}
              </span>
            </button>
          {/each}
        </div>
      </div>
    {:else}
      {@const days = view === 'week' ? weekDays : [selectedDate]}
      <div class="cs-range-grid" class:single={view === 'day'}>
        {#each days as date (date)}
          {@const count = dayAppointments(date).length}
          {@const number = countFormat.format(count)}
          <button type="button" aria-label={dayDescription(date, count)} aria-pressed={date === selectedDate} class:selected={date === selectedDate} class:current={date === today} onclick={() => select(date)}>
            <small>{weekdays[(dateFor(date).getDay() + 6) % 7]}</small><strong>{date.slice(8)}</strong>
            <span>{$t(`${number} 项`, `${number} ${count === 1 ? 'event' : 'events'}`)}</span>
          </button>
        {/each}
      </div>
    {/if}

    <section class="cs-selected" aria-labelledby="cs-selected-title">
      <div class="cs-section-head"><h2 id="cs-selected-title">{selectedDate === today ? $t('今日日程', "Today's schedule") : $t('当天日程', 'Daily schedule')} · {dayLabel.format(dateFor(selectedDate))}</h2><a href="#schedule">{$t('全部', 'All events')} <ArrowRight size={14} aria-hidden="true" /></a></div>
      <ul class="cs-day-list">
        {#each selectedAppointments as item (item.id)}
          <li data-tone={tone(item)}><time datetime={`${item.date}T${item.time}`}>{timeLabel(item.time)}{#if item.endTime}–{timeLabel(item.endTime)}{/if}</time><div><strong>{item.title}</strong><span>{#if item.location}<MapPin size={14} aria-hidden="true" />{item.location}{/if}<em>{statusLabel(item)}</em></span>{#if item.participants?.length}<small class="cs-participants">{$t('参与人：', 'Participants: ')}{item.participants.join('、')}</small>{/if}</div></li>
        {:else}<li class="cs-empty">{$t('这一天暂无日程', 'No events on this day')}</li>{/each}
      </ul>
    </section>
  {:else}
    <div class="cs-schedule" id="schedule">
      <div class="cs-scope-tabs" role="group" aria-label={$t('日程范围', 'Schedule scope')}>
        {#each scopes as option (option)}<button type="button" aria-pressed={scope === option} onclick={() => scope = option}>{scopeLabels[option]}</button>{/each}
      </div>
      {#if timelineGroups.length}
        <div class="cs-timeline-groups">
          {#each timelineGroups as group, groupIndex (group.id)}
            <section class="cs-timeline-group" aria-labelledby={'cs-group-' + groupIndex}>
              <h3 id={'cs-group-' + groupIndex}>{groupLabels[group.id]}</h3>
              <ul class="cs-timeline">
                {#each group.items as item (item.id)}
                  <li id={'pw-item-' + item.id} tabindex="-1" data-tone={tone(item)}><time datetime={`${item.date}T${item.time}`}>{dateLabel(item.date)}<br /><strong>{timeLabel(item.time)}</strong>{#if item.endTime}<small>–{timeLabel(item.endTime)}</small>{/if}</time><i aria-hidden="true"></i><div><strong>{item.title}</strong><span>{scopeLabels[tone(item)] ?? scopeLabels.mine}{#if item.location} · {item.location}{/if}</span>{#if item.participants?.length}<small class="cs-participants">{$t('参与人：', 'Participants: ')}{item.participants.join('、')}</small>{/if}</div><em>{statusLabel(item)}</em></li>
                {/each}
              </ul>
            </section>
          {/each}
        </div>
      {:else}<p class="cs-empty">{$t('暂无匹配的日程', 'No matching events')}</p>{/if}
    </div>
  {/if}
</section>
