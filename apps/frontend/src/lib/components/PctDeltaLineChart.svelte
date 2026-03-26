<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import * as echarts from 'echarts';
  import type { GranularWindowData } from '$lib/api';

  let { windows }: { windows: GranularWindowData[] } = $props();

  let el: HTMLDivElement = $state()!;
  let chart: echarts.ECharts | null = null;

  function buildOption(data: GranularWindowData[]) {
    const labels = data.map((w) => w.windowLabel);
    const pcts   = data.map((w) => +w.pctChange.toFixed(2));

    return {
      tooltip: {
        trigger: 'axis',
        formatter: (params: any[]) => {
          const w = data[params[0].dataIndex];
          const pct = w.pctChange;
          const dir = pct >= 0 ? 'faster' : 'slower';
          return `<strong>${w.windowLabel}</strong><br/>Partitioned is <strong>${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%</strong> ${dir}<br/>Buckets: ${w.bucketCount}`;
        },
      },
      grid: { left: 12, right: 16, top: 24, bottom: 24, containLabel: true },
      xAxis: {
        type: 'category',
        data: labels,
        axisLabel: { fontSize: 11, rotate: labels.length > 4 ? 12 : 0 },
        axisTick: { show: false },
      },
      yAxis: {
        type: 'value',
        name: '% Δ',
        nameTextStyle: { fontSize: 11 },
        axisLabel: { fontSize: 11, formatter: (v: number) => `${v > 0 ? '+' : ''}${v}%` },
        splitLine: { lineStyle: { type: 'dashed', color: '#e5e7eb' } },
        axisLine: { show: false },
      },
      visualMap: {
        show: false,
        dimension: 1,
        pieces: [
          { lt: 0, color: '#ef4444' },
          { gte: 0, color: '#14b8a6' },
        ],
      },
      series: [
        {
          name: '% change',
          type: 'bar',
          barMaxWidth: 48,
          itemStyle: { borderRadius: [4, 4, 0, 0] },
          markLine: {
            silent: true,
            symbol: 'none',
            data: [{ yAxis: 0 }],
            lineStyle: { color: '#6b7280', type: 'solid', width: 1.5 },
            label: { show: false },
          },
          data: pcts,
          animationDelay: (i: number) => i * 70,
        },
        // overlay a line to show the trend
        {
          name: 'trend',
          type: 'line',
          smooth: true,
          symbol: 'circle',
          symbolSize: 6,
          itemStyle: { color: '#7c3aed' },
          lineStyle: { color: '#7c3aed', width: 2, type: 'dashed' },
          data: pcts,
          animationDelay: (i: number) => i * 70 + 400,
          tooltip: { show: false },
        },
      ],
      animationEasing: 'cubicOut',
      animationDuration: 700,
    };
  }

  $effect(() => {
    if (!chart || !windows) return;
    chart.setOption(buildOption(windows), { notMerge: true });
  });

  onMount(() => {
    chart = echarts.init(el, undefined, { renderer: 'svg' });
    chart.setOption(buildOption(windows));
    const r = () => chart?.resize();
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  });
  onDestroy(() => chart?.dispose());
</script>

<div bind:this={el} class="w-full h-60"></div>
