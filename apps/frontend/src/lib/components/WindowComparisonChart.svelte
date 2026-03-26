<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import * as echarts from 'echarts';
  import type { GranularWindowData } from '$lib/api';

  let { windows, onSelect }: {
    windows: GranularWindowData[];
    onSelect?: (w: GranularWindowData) => void;
  } = $props();

  let el: HTMLDivElement = $state()!;
  let chart: echarts.ECharts | null = null;

  function buildOption(data: GranularWindowData[]) {
    const labels = data.map((w) => w.windowLabel);
    const unpart = data.map((w) => +w.unpartitionedAvgMs.toFixed(2));
    const part   = data.map((w) => +w.partitionedAvgMs.toFixed(2));

    return {
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter: (params: any[]) => {
          const w = data[params[0].dataIndex];
          let tip = `<strong>Window: ${w.windowLabel}</strong><br/>`;
          tip += `Buckets returned: <strong>${w.bucketCount}</strong><br/><br/>`;
          for (const p of params) {
            const dot = `<span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${p.color};margin-right:4px"></span>`;
            tip += `${dot}${p.seriesName}: <strong>${p.value} ms</strong><br/>`;
          }
          const pct = w.pctChange;
          const col = pct >= 0 ? '#0f766e' : '#b91c1c';
          tip += `<br/>Δ: <strong style="color:${col}">${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%</strong>`;
          return tip;
        },
      },
      legend: { data: ['Unpartitioned', 'Partitioned'], top: 4, textStyle: { fontSize: 11 } },
      grid: { left: 12, right: 12, top: 36, bottom: 28, containLabel: true },
      xAxis: {
        type: 'category',
        data: labels,
        axisLabel: { fontSize: 11, rotate: labels.length > 4 ? 12 : 0 },
        name: 'Time window',
        nameLocation: 'middle',
        nameGap: 28,
        nameTextStyle: { fontSize: 11 },
      },
      yAxis: {
        type: 'value',
        name: 'Avg ms',
        nameTextStyle: { fontSize: 11 },
        axisLabel: { fontSize: 11 },
        splitLine: { lineStyle: { type: 'dashed', color: '#e5e7eb' } },
      },
      series: [
        {
          name: 'Unpartitioned',
          type: 'bar',
          barGap: '10%',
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
      animationDuration: 700,
    };
  }

  $effect(() => {
    if (!chart || !windows) return;
    chart.off('click');
    chart.setOption(buildOption(windows), { notMerge: true });
    if (onSelect) {
      chart.on('click', (p) => onSelect?.(windows[p.dataIndex]));
    }
  });

  onMount(() => {
    chart = echarts.init(el, undefined, { renderer: 'svg' });
    chart.setOption(buildOption(windows));
    if (onSelect) chart.on('click', (p) => onSelect?.(windows[p.dataIndex]));
    const r = () => chart?.resize();
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  });
  onDestroy(() => chart?.dispose());
</script>

<div bind:this={el} class="w-full h-72"></div>
