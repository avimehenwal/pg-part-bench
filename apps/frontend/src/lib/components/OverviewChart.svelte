<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import * as echarts from 'echarts';
  import type { ScenarioData } from '$lib/api';

  let { scenarios }: { scenarios: ScenarioData[] } = $props();

  let el: HTMLDivElement = $state()!;
  let chart: echarts.ECharts | null = null;

  function buildOption(data: ScenarioData[]) {
    const labels = data.map((s) => s.label);
    const unpart = data.map((s) => +s.unpartitionedAvgMs.toFixed(2));
    const part = data.map((s) => +s.partitionedAvgMs.toFixed(2));

    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter: (params: any[]) => {
          const scenario = data[params[0].dataIndex];
          let tip = `<strong>${scenario.label}</strong><br/>${scenario.description}<br/><br/>`;
          for (const p of params) {
            const color = `<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${p.color};margin-right:4px"></span>`;
            tip += `${color}${p.seriesName}: <strong>${p.value} ms</strong><br/>`;
          }
          const pct = scenario.pctChange;
          const sign = pct >= 0 ? '+' : '';
          const col = pct >= 0 ? '#0f766e' : '#b91c1c';
          tip += `<br/>Delta: <strong style="color:${col}">${sign}${pct.toFixed(1)}%</strong>`;
          return tip;
        },
      },
      legend: {
        data: ['Unpartitioned', 'Partitioned'],
        top: 8,
        textStyle: { fontSize: 12 },
      },
      grid: { left: 16, right: 16, bottom: 40, top: 44, containLabel: true },
      xAxis: {
        type: 'category',
        data: labels,
        axisLabel: { fontSize: 11, interval: 0, rotate: labels.length > 4 ? 14 : 0 },
      },
      yAxis: {
        type: 'value',
        name: 'Avg ms',
        nameTextStyle: { fontSize: 11 },
        axisLabel: { fontSize: 11, formatter: (v: number) => `${v}` },
      },
      series: [
        {
          name: 'Unpartitioned',
          type: 'bar',
          barGap: '8%',
          itemStyle: { color: '#3b82f6', borderRadius: [4, 4, 0, 0] },
          emphasis: { itemStyle: { color: '#2563eb' } },
          data: unpart,
          animationDelay: (i: number) => i * 60,
        },
        {
          name: 'Partitioned',
          type: 'bar',
          itemStyle: { color: '#8b5cf6', borderRadius: [4, 4, 0, 0] },
          emphasis: { itemStyle: { color: '#7c3aed' } },
          data: part,
          animationDelay: (i: number) => i * 60 + 30,
        },
      ],
      animationEasing: 'cubicOut',
      animationDuration: 600,
    };
  }

  $effect(() => {
    if (!chart || !scenarios) return;
    chart.setOption(buildOption(scenarios), { notMerge: true });
  });

  onMount(() => {
    chart = echarts.init(el, undefined, { renderer: 'svg' });
    chart.setOption(buildOption(scenarios));

    const onResize = () => chart?.resize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  });

  onDestroy(() => chart?.dispose());
</script>

<div bind:this={el} class="w-full h-80"></div>
