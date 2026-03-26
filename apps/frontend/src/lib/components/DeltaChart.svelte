<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import * as echarts from 'echarts';
  import type { ScenarioData } from '$lib/api';

  let { scenarios, onSelect }: { scenarios: ScenarioData[]; onSelect: (id: string) => void } =
    $props();

  let el: HTMLDivElement = $state()!;
  let chart: echarts.ECharts | null = null;

  function buildOption(data: ScenarioData[]) {
    // Sort by pctChange ascending so gains appear at top
    const sorted = [...data].sort((a, b) => b.pctChange - a.pctChange);

    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter: (params: any[]) => {
          const s = sorted[params[0].dataIndex];
          const pct = s.pctChange;
          const dir = pct >= 0 ? 'faster' : 'slower';
          const sign = pct >= 0 ? '+' : '';
          return `<strong>${s.label}</strong><br/>Partitioned is <strong>${sign}${pct.toFixed(1)}%</strong> ${dir}`;
        },
      },
      grid: { left: 8, right: 48, top: 8, bottom: 8, containLabel: true },
      xAxis: {
        type: 'value',
        name: '% change',
        nameLocation: 'end',
        nameTextStyle: { fontSize: 11 },
        axisLabel: {
          fontSize: 11,
          formatter: (v: number) => `${v > 0 ? '+' : ''}${v}%`,
        },
        splitLine: { lineStyle: { type: 'dashed', color: '#e5e7eb' } },
        axisLine: { show: false },
      },
      yAxis: {
        type: 'category',
        data: sorted.map((s) => s.label),
        axisLabel: { fontSize: 11 },
        axisTick: { show: false },
        axisLine: { show: false },
      },
      series: [
        {
          name: '% change',
          type: 'bar',
          barMaxWidth: 36,
          itemStyle: {
            borderRadius: 4,
            color: (params: any) => {
              const val = sorted[params.dataIndex].pctChange;
              return val >= 0 ? '#0f766e' : '#b91c1c';
            },
          },
          emphasis: {
            itemStyle: {
              color: (params: any) => {
                const val = sorted[params.dataIndex].pctChange;
                return val >= 0 ? '#134e4a' : '#7f1d1d';
              },
            },
          },
          label: {
            show: true,
            position: (params: any) => (sorted[params.dataIndex].pctChange >= 0 ? 'right' : 'left'),
            fontSize: 11,
            formatter: (params: any) => {
              const pct = sorted[params.dataIndex].pctChange;
              return `${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%`;
            },
          },
          data: sorted.map((s) => +s.pctChange.toFixed(2)),
          animationDelay: (i: number) => i * 80,
        },
      ],
      animationEasing: 'cubicOut',
      animationDuration: 600,
    };
  }

  $effect(() => {
    if (!chart || !scenarios) return;
    chart.off('click');
    chart.setOption(buildOption(scenarios), { notMerge: true });
    chart.on('click', (params) => {
      const sorted = [...scenarios].sort((a, b) => b.pctChange - a.pctChange);
      const s = sorted[params.dataIndex];
      if (s) onSelect(s.id);
    });
  });

  onMount(() => {
    const sorted = [...scenarios].sort((a, b) => b.pctChange - a.pctChange);
    chart = echarts.init(el, undefined, { renderer: 'svg' });
    chart.setOption(buildOption(scenarios));
    chart.on('click', (params) => {
      const s = sorted[params.dataIndex];
      if (s) onSelect(s.id);
    });

    const onResize = () => chart?.resize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  });

  onDestroy(() => chart?.dispose());
</script>

<div bind:this={el} class="w-full h-72"></div>
<p class="text-xs text-center text-gray-400 mt-1">Click a bar to drill down into that scenario</p>
