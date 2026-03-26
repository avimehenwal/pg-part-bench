<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import * as echarts from 'echarts';
  import { fetchBenchmark, type BenchmarkResponse } from '$lib/api';

  let deviceId = 1;
  let runs = 5;
  let windowHours = 24;
  let loading = false;
  let errorMessage = '';
  let response: BenchmarkResponse | null = null;

  let runtimeChartEl: HTMLDivElement;
  let aggregateChartEl: HTMLDivElement;
  let runtimeChart: echarts.ECharts | null = null;
  let aggregateChart: echarts.ECharts | null = null;

  function renderCharts() {
    if (!response || !runtimeChartEl || !aggregateChartEl) {
      return;
    }

    if (!runtimeChart) {
      runtimeChart = echarts.init(runtimeChartEl);
    }

    if (!aggregateChart) {
      aggregateChart = echarts.init(aggregateChartEl);
    }

    const runLabels = response.benchmark.unpartitionedDurations.map((_, index) => `Run ${index + 1}`);
    runtimeChart.setOption({
      title: { text: 'Benchmark Runtime Per Run (ms)' },
      tooltip: { trigger: 'axis' },
      legend: { data: ['Unpartitioned', 'Partitioned'] },
      xAxis: {
        type: 'category',
        data: runLabels,
      },
      yAxis: { type: 'value', name: 'Milliseconds' },
      series: [
        {
          name: 'Unpartitioned',
          type: 'line',
          smooth: true,
          data: response.benchmark.unpartitionedDurations,
        },
        {
          name: 'Partitioned',
          type: 'line',
          smooth: true,
          data: response.benchmark.partitionedDurations,
        },
      ],
    });

    aggregateChart.setOption({
      title: { text: 'Hourly CPU Average Comparison' },
      tooltip: { trigger: 'axis' },
      legend: { data: ['Unpartitioned', 'Partitioned'] },
      xAxis: {
        type: 'category',
        data: response.chartData.unpartitionedAgg.map((row) => (row.hour_bucket ?? '').slice(11, 16)),
      },
      yAxis: { type: 'value', name: 'Average CPU Usage' },
      series: [
        {
          name: 'Unpartitioned',
          type: 'bar',
          data: response.chartData.unpartitionedAgg.map((row) => row.avg_cpu_usage),
        },
        {
          name: 'Partitioned',
          type: 'bar',
          data: response.chartData.partitionedAgg.map((row) => row.avg_cpu_usage),
        },
      ],
    });
  }

  async function runBenchmark() {
    loading = true;
    errorMessage = '';

    try {
      response = await fetchBenchmark({ deviceId, runs, windowHours });
      renderCharts();
    } catch (error) {
      errorMessage = (error as Error).message;
    } finally {
      loading = false;
    }
  }

  onMount(() => {
    void runBenchmark();
    const onResize = () => {
      runtimeChart?.resize();
      aggregateChart?.resize();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  });

  onDestroy(() => {
    runtimeChart?.dispose();
    aggregateChart?.dispose();
  });
</script>

<svelte:head>
  <title>Partition Benchmark Dashboard</title>
</svelte:head>

<main>
  <h1>Postgres Time-Series Benchmark</h1>
  <p>Compare partitioned vs unpartitioned query performance and inspect query plans.</p>

  <section class="controls">
    <label>
      Device ID
      <input type="number" bind:value={deviceId} min="1" />
    </label>
    <label>
      Benchmark runs
      <input type="number" bind:value={runs} min="1" max="20" />
    </label>
    <label>
      Time window (hours)
      <input type="number" bind:value={windowHours} min="1" max="168" />
    </label>
    <button on:click={runBenchmark} disabled={loading}>
      {#if loading}
        Running...
      {:else}
        Run Benchmark
      {/if}
    </button>
  </section>

  {#if errorMessage}
    <p class="error">{errorMessage}</p>
  {/if}

  {#if response}
    <section class="kpis">
      <article>
        <h2>Unpartitioned Avg</h2>
        <p>{response.benchmark.unpartitionedAverageMs.toFixed(2)} ms</p>
      </article>
      <article>
        <h2>Partitioned Avg</h2>
        <p>{response.benchmark.partitionedAverageMs.toFixed(2)} ms</p>
      </article>
      <article>
        <h2>Improvement</h2>
        <p>
          {(
            ((response.benchmark.unpartitionedAverageMs - response.benchmark.partitionedAverageMs) /
              response.benchmark.unpartitionedAverageMs) *
            100
          ).toFixed(2)}%
        </p>
      </article>
    </section>

    <section class="chart-grid">
      <div class="chart" bind:this={runtimeChartEl}></div>
      <div class="chart" bind:this={aggregateChartEl}></div>
    </section>

    <section class="plans">
      <article>
        <h2>Unpartitioned Query Plan</h2>
        <pre>{JSON.stringify(response.queryPlan.unpartitionedPlan, null, 2)}</pre>
      </article>
      <article>
        <h2>Partitioned Query Plan</h2>
        <pre>{JSON.stringify(response.queryPlan.partitionedPlan, null, 2)}</pre>
      </article>
    </section>
  {/if}
</main>

<style>
  :global(body) {
    margin: 0;
    font-family: 'IBM Plex Sans', 'Segoe UI', sans-serif;
    background: radial-gradient(circle at top left, #f8fbff, #eef2f7 45%, #e6edf5);
    color: #111827;
  }

  main {
    max-width: 1200px;
    margin: 0 auto;
    padding: 1.5rem;
  }

  h1 {
    margin-bottom: 0.4rem;
  }

  .controls {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
    gap: 0.8rem;
    align-items: end;
    margin-top: 1rem;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    font-weight: 600;
  }

  input {
    border: 1px solid #c4cedb;
    border-radius: 0.5rem;
    padding: 0.45rem 0.6rem;
    font-size: 0.95rem;
  }

  button {
    border: none;
    border-radius: 0.5rem;
    padding: 0.6rem 1rem;
    background: #0f766e;
    color: #ffffff;
    font-weight: 700;
    cursor: pointer;
  }

  button:disabled {
    opacity: 0.6;
    cursor: wait;
  }

  .error {
    color: #b91c1c;
    font-weight: 600;
  }

  .kpis {
    margin-top: 1rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 0.8rem;
  }

  .kpis article {
    background: #ffffffcc;
    border: 1px solid #dbe3ee;
    border-radius: 0.75rem;
    padding: 0.9rem;
  }

  .chart-grid {
    margin-top: 1rem;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 1rem;
  }

  .chart {
    min-height: 340px;
    background: #ffffffdd;
    border: 1px solid #dbe3ee;
    border-radius: 0.75rem;
  }

  .plans {
    margin-top: 1rem;
    display: grid;
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  pre {
    background: #0f172a;
    color: #dbeafe;
    border-radius: 0.75rem;
    padding: 0.75rem;
    overflow-x: auto;
    font-size: 0.8rem;
  }
</style>
