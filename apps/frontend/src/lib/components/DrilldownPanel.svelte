<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import * as echarts from 'echarts';
  import type { ScenarioData } from '$lib/api';
  import { twMerge } from 'tailwind-merge';

  let { scenario, onClose }: { scenario: ScenarioData; onClose: () => void } = $props();

  let runChartEl: HTMLDivElement = $state()!;
  let runChart: echarts.ECharts | null = null;
  let activeTab: 'runs' | 'unpart_plan' | 'part_plan' = $state('runs');

  function buildRunOption(s: ScenarioData) {
    const labels = s.unpartitionedDurations.map((_, i) => `Run ${i + 1}`);
    return {
      tooltip: {
        trigger: 'axis',
        formatter: (params: any[]) =>
          params.map((p) => `${p.marker}${p.seriesName}: <strong>${p.value.toFixed(2)} ms</strong>`).join('<br/>'),
      },
      legend: { data: ['Unpartitioned', 'Partitioned'], top: 4 },
      grid: { left: 12, right: 12, top: 36, bottom: 24, containLabel: true },
      xAxis: { type: 'category', data: labels, axisLabel: { fontSize: 11 } },
      yAxis: { type: 'value', name: 'ms', axisLabel: { fontSize: 11 } },
      series: [
        {
          name: 'Unpartitioned',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: 7,
          itemStyle: { color: '#3b82f6' },
          areaStyle: { color: 'rgba(59,130,246,0.08)' },
          data: s.unpartitionedDurations.map((v) => +v.toFixed(2)),
          animationDelay: (i: number) => i * 50,
        },
        {
          name: 'Partitioned',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: 7,
          itemStyle: { color: '#8b5cf6' },
          areaStyle: { color: 'rgba(139,92,246,0.08)' },
          data: s.partitionedDurations.map((v) => +v.toFixed(2)),
          animationDelay: (i: number) => i * 50 + 25,
        },
      ],
      animationEasing: 'cubicOut',
    };
  }

  $effect(() => {
    if (!runChart || !scenario) return;
    runChart.setOption(buildRunOption(scenario), { notMerge: true });
  });

  onMount(() => {
    runChart = echarts.init(runChartEl, undefined, { renderer: 'svg' });
    runChart.setOption(buildRunOption(scenario));
    const onResize = () => runChart?.resize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  });

  onDestroy(() => runChart?.dispose());

  function extractPlanStats(plan: unknown): { planningMs: number; executionMs: number; totalCost: number } | null {
    try {
      const root = (plan as any[])[0]?.['QUERY PLAN']?.[0] ?? (plan as any[])?.[0];
      return {
        planningMs: root?.['Planning Time'] ?? 0,
        executionMs: root?.['Execution Time'] ?? 0,
        totalCost: root?.Plan?.['Total Cost'] ?? 0,
      };
    } catch {
      return null;
    }
  }

  const pct = $derived(scenario.pctChange);
  const pctSign = $derived(pct >= 0 ? '+' : '');
  const pctColor = $derived(pct >= 0 ? 'text-teal-700' : 'text-red-700');
  const pctBg = $derived(pct >= 0 ? 'bg-teal-50 border-teal-200' : 'bg-red-50 border-red-200');

  const uStats = $derived(extractPlanStats(scenario.unpartitionedPlan));
  const pStats = $derived(extractPlanStats(scenario.partitionedPlan));
</script>

<div class="rounded-2xl border border-[var(--color-border)] bg-white shadow-lg overflow-hidden">
  <!-- Header -->
  <div class="flex items-start justify-between gap-4 px-5 py-4 border-b border-[var(--color-border)] bg-gray-50/60">
    <div>
      <h3 class="text-base font-bold text-gray-900">{scenario.label}</h3>
      <p class="text-xs text-gray-500 mt-0.5">{scenario.description}</p>
    </div>
    <div class="flex items-center gap-3 shrink-0">
      <span class={twMerge('inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold border', pctBg, pctColor)}>
        {pctSign}{pct.toFixed(1)}%
        <span class="font-normal text-xs">{pct >= 0 ? 'faster ↑' : 'slower ↓'}</span>
      </span>
      <button
        onclick={onClose}
        class="text-gray-400 hover:text-gray-700 transition-colors text-xl leading-none"
        aria-label="Close"
      >×</button>
    </div>
  </div>

  <!-- KPI row -->
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[var(--color-border)]">
    {#each [
      { label: 'Unpart. avg', value: scenario.unpartitionedAvgMs.toFixed(1) + ' ms', color: 'text-blue-600' },
      { label: 'Part. avg', value: scenario.partitionedAvgMs.toFixed(1) + ' ms', color: 'text-violet-600' },
      { label: 'Unpart. exec', value: uStats ? uStats.executionMs.toFixed(1) + ' ms' : '—', color: 'text-blue-500' },
      { label: 'Part. exec', value: pStats ? pStats.executionMs.toFixed(1) + ' ms' : '—', color: 'text-violet-500' },
    ] as kpi}
      <div class="bg-white px-4 py-3">
        <div class="text-xs text-gray-500">{kpi.label}</div>
        <div class={twMerge('text-lg font-bold mt-0.5', kpi.color)}>{kpi.value}</div>
      </div>
    {/each}
  </div>

  <!-- Tabs -->
  <div class="flex border-b border-[var(--color-border)] px-5 pt-1 gap-1">
    {#each [
      { id: 'runs' as const, label: 'Per-run timeline' },
      { id: 'unpart_plan' as const, label: 'Unpart. plan' },
      { id: 'part_plan' as const, label: 'Part. plan' },
    ] as tab}
      <button
        onclick={() => (activeTab = tab.id)}
        class={twMerge(
          'px-3 py-2 text-sm font-medium border-b-2 -mb-px transition-colors',
          activeTab === tab.id
            ? 'border-violet-600 text-violet-700'
            : 'border-transparent text-gray-500 hover:text-gray-800'
        )}
      >{tab.label}</button>
    {/each}
  </div>

  <!-- Tab content -->
  <div class="p-5">
    {#if activeTab === 'runs'}
      <div bind:this={runChartEl} class="w-full h-60"></div>
    {:else}
      {@const plan = activeTab === 'unpart_plan' ? scenario.unpartitionedPlan : scenario.partitionedPlan}
      {@const stats = activeTab === 'unpart_plan' ? uStats : pStats}
      {#if stats}
        <div class="flex gap-4 mb-3 text-xs text-gray-500">
          <span>Planning: <strong>{stats.planningMs.toFixed(2)} ms</strong></span>
          <span>Execution: <strong>{stats.executionMs.toFixed(2)} ms</strong></span>
          <span>Est. total cost: <strong>{stats.totalCost.toFixed(0)}</strong></span>
        </div>
      {/if}
      <pre class="rounded-xl bg-slate-900 text-blue-100 text-xs p-4 overflow-auto max-h-96 leading-relaxed">{JSON.stringify(plan, null, 2)}</pre>
    {/if}
  </div>
</div>
