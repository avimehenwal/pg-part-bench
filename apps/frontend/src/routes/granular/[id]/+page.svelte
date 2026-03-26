<script lang="ts">
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import { twMerge } from 'tailwind-merge';
  import { fetchGranular, type GranularityData, type GranularWindowData, type GranularResponse } from '$lib/api';
  import WindowComparisonChart from '$lib/components/WindowComparisonChart.svelte';
  import PctDeltaLineChart from '$lib/components/PctDeltaLineChart.svelte';
  import DrilldownPanel from '$lib/components/DrilldownPanel.svelte';
  import Tooltip from '$lib/components/Tooltip.svelte';
  import AnalysisCallout from '$lib/components/AnalysisCallout.svelte';

  const GRANULARITY_LABELS: Record<string, string> = {
    hourly: 'Hourly Samples',
    daily: 'Daily Samples',
    weekly: 'Weekly Samples',
    monthly: 'Monthly Samples',
    yearly: 'Yearly Samples',
  };

  const GRANULARITY_EMOJI: Record<string, string> = {
    hourly: '⏱', daily: '📅', weekly: '📆', monthly: '🗓', yearly: '📊',
  };

  let granularityId = $derived($page.params.id);
  let runs = $state(3);
  let loading = $state(false);
  let error = $state('');
  let granularity: GranularityData | null = $state(null);
  let dataInfo: GranularResponse['dataInfo'] | null = $state(null);
  let selectedWindow: GranularWindowData | null = $state(null);
  let showAnalysis = $state(true);

  async function run() {
    loading = true;
    error = '';
    selectedWindow = null;
    try {
      const resp = await fetchGranular({ runs });
      granularity = resp.granularities.find((g) => g.id === granularityId) ?? null;
      dataInfo = resp.dataInfo ?? null;
      if (!granularity) error = `Unknown granularity: ${granularityId}`;
    } catch (e) {
      error = (e as Error).message;
    } finally {
      loading = false;
    }
  }

  onMount(() => { void run(); });

  function selectWindow(w: GranularWindowData) {
    selectedWindow = w;
    setTimeout(() => {
      document.getElementById('window-drilldown')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  }

  // Adapt GranularWindowData → ScenarioData shape for DrilldownPanel
  function toScenario(w: GranularWindowData, g: GranularityData) {
    return {
      id: `${g.id}_${w.windowLabel}`,
      label: `${g.label} · ${w.windowLabel}`,
      description: `${g.truncUnit.toUpperCase()} buckets over a ${w.windowLabel} window — ${w.bucketCount} bucket${w.bucketCount !== 1 ? 's' : ''} returned`,
      windowLabel: w.windowLabel,
      unpartitionedDurations: w.unpartitionedDurations,
      partitionedDurations: w.partitionedDurations,
      unpartitionedAvgMs: w.unpartitionedAvgMs,
      partitionedAvgMs: w.partitionedAvgMs,
      pctChange: w.pctChange,
      unpartitionedPlan: w.unpartitionedPlan,
      partitionedPlan: w.partitionedPlan,
    };
  }
</script>

<svelte:head>
  <title>{GRANULARITY_LABELS[granularityId] ?? granularityId} · PG Benchmark</title>
</svelte:head>

<main class="max-w-6xl mx-auto px-4 py-8 space-y-8">

  <!-- Breadcrumb -->
  <nav class="flex items-center gap-2 text-sm text-gray-500">
    <a href="/" class="hover:text-violet-600 transition-colors">Dashboard</a>
    <span>›</span>
    <a href="/granular" class="hover:text-violet-600 transition-colors">Granular Benchmarks</a>
    <span>›</span>
    <span class="text-gray-800 font-medium">
      {GRANULARITY_EMOJI[granularityId] ?? ''} {GRANULARITY_LABELS[granularityId] ?? granularityId}
    </span>
  </nav>

  <!-- Header + controls -->
  <div class="flex flex-wrap gap-4 items-end justify-between">
    <div>
      <h1 class="text-2xl font-bold text-gray-900">
        {GRANULARITY_EMOJI[granularityId] ?? ''} {GRANULARITY_LABELS[granularityId] ?? granularityId}
      </h1>
      {#if granularity}
        <p class="mt-1 text-sm text-gray-500 max-w-2xl">{granularity.description}</p>
      {:else}
        <p class="mt-1 text-sm text-gray-400 animate-pulse">Loading…</p>
      {/if}
    </div>
    <div class="flex gap-3 items-end">
      <label class="flex flex-col gap-1">
        <span class="text-xs font-semibold text-gray-600">Runs per window</span>
        <input type="number" bind:value={runs} min="1" max="10"
          class="w-24 rounded-lg border border-gray-200 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" />
      </label>
      <button onclick={run} disabled={loading}
        class={twMerge('rounded-lg px-4 py-2 text-sm font-bold text-white transition-all',
          loading ? 'bg-gray-400 cursor-wait' : 'bg-violet-600 hover:bg-violet-700 active:scale-95 shadow-sm')}>
        {loading ? 'Running…' : 'Re-run'}
      </button>
    </div>
  </div>

  {#if error}
    <p class="text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>
  {/if}

  {#if loading && !granularity}
    <div class="text-center text-gray-400 py-20 text-sm animate-pulse">
      Running {GRANULARITY_LABELS[granularityId] ?? granularityId} benchmarks across all window sizes…
    </div>
  {/if}

  {#if granularity}
    <!-- Dataset info banner -->
    {#if dataInfo}
      <div class="flex flex-wrap gap-3 rounded-xl border border-sky-200 bg-sky-50/60 px-4 py-3 text-xs text-sky-900">
        <span>📊 <strong>{dataInfo.totalRows.toLocaleString()}</strong> total rows</span>
        <span class="text-sky-400">·</span>
        <span>📅 <strong>{dataInfo.dateRange}</strong></span>
        <span class="text-sky-400">·</span>
        <span>🗂 <strong>{dataInfo.partitionCount}</strong> daily partitions</span>
        <span class="text-sky-400">·</span>
        <span>~<strong>{dataInfo.rowsPerPartition.toLocaleString()}</strong> rows/partition</span>
        <Tooltip
          text="Data is evenly spread across 91 daily pg_partman partitions. This allows meaningful partition pruning on narrow time windows while exposing planning overhead on wide scans."
          position="right"
        />
      </div>
    {/if}

    <!-- Insight callout -->
    <div class="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50/60 px-5 py-4">
      <span class="text-xl shrink-0 mt-0.5">💡</span>
      <p class="text-sm text-amber-900 leading-relaxed">{granularity.insight}</p>
    </div>

    <!-- Summary KPIs -->
    <section class="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {#each [
        { label: 'Windows tested', value: String(granularity.windows.length), sub: `${runs} runs each`, color: 'text-gray-800' },
        { label: 'Avg Δ', value: `${granularity.summary.avgPctChange >= 0 ? '+' : ''}${granularity.summary.avgPctChange.toFixed(1)}%`,
          sub: granularity.summary.avgPctChange >= 0 ? 'part. faster on avg' : 'part. slower on avg',
          color: granularity.summary.avgPctChange >= 0 ? 'text-teal-700' : 'text-red-700' },
        { label: 'Best Δ', value: `+${granularity.summary.bestPctChange.toFixed(1)}%`,
          sub: granularity.summary.fastestWindowLabel, color: 'text-teal-700' },
        { label: 'Worst Δ', value: `${granularity.summary.worstPctChange.toFixed(1)}%`,
          sub: granularity.summary.slowestWindowLabel, color: 'text-red-700' },
      ] as kpi}
        <div class="rounded-2xl border border-[var(--color-border)] bg-white/90 px-4 py-3">
          <div class="text-xs text-gray-500">{kpi.label}</div>
          <div class={twMerge('text-2xl font-bold mt-1', kpi.color)}>{kpi.value}</div>
          <div class="text-xs text-gray-400 mt-0.5 truncate">{kpi.sub}</div>
        </div>
      {/each}
    </section>

    <!-- Summary analysis -->
    <div class="rounded-2xl border border-violet-200 bg-violet-50/50 px-5 py-4 space-y-1.5">
      <h2 class="text-sm font-bold text-violet-800 flex items-center gap-2">
        🤖 AI Analysis
        <span class="text-xs font-normal text-violet-500">(rule-based, from query plan data)</span>
      </h2>
      <p class="text-sm text-violet-900 leading-relaxed">{granularity.summary.analysisText}</p>
    </div>

    <!-- Two charts side by side -->
    <section class="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div class="rounded-2xl border border-[var(--color-border)] bg-white/90 px-5 pt-4 pb-3">
        <div class="flex items-center gap-2 mb-2">
          <h2 class="text-sm font-bold text-gray-700">Query times by window size</h2>
          <Tooltip
            text="Grouped bars show average query time (ms) for unpartitioned (blue) vs partitioned (purple) tables across increasing time windows. Click a bar to drill into that window's per-run data and query plan."
            position="bottom"
          />
        </div>
        <WindowComparisonChart windows={granularity.windows} onSelect={selectWindow} />
      </div>

      <div class="rounded-2xl border border-[var(--color-border)] bg-white/90 px-5 pt-4 pb-3">
        <div class="flex items-center gap-2 mb-2">
          <h2 class="text-sm font-bold text-gray-700">Performance delta as window grows</h2>
          <Tooltip
            text="Green bars = partitioned is faster. Red bars = partitioned is slower. The dashed purple line shows the trend. Watch for inflection points where partition overhead overtakes the pruning benefit."
            position="bottom"
          />
        </div>
        <p class="text-xs text-gray-400 mb-1">
          <span class="inline-block w-2 h-2 rounded-sm bg-teal-500 mr-1"></span>Partitioned faster &nbsp;
          <span class="inline-block w-2 h-2 rounded-sm bg-red-500 mr-1"></span>Partitioned slower
        </p>
        <PctDeltaLineChart windows={granularity.windows} />
      </div>
    </section>

    <!-- Per-window analysis callouts -->
    <section class="space-y-3">
      <div class="flex items-center justify-between">
        <h2 class="text-sm font-bold text-gray-700 flex items-center gap-2">
          🤖 Per-window Analysis
          <span class="text-xs font-normal text-gray-400">(derived from EXPLAIN ANALYZE plan)</span>
        </h2>
        <button
          onclick={() => (showAnalysis = !showAnalysis)}
          class="text-xs text-violet-600 hover:underline"
        >
          {showAnalysis ? 'Hide' : 'Show'}
        </button>
      </div>
      {#if showAnalysis}
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          {#each granularity.windows as w}
            <AnalysisCallout analysis={w.analysis} windowLabel={w.windowLabel} />
          {/each}
        </div>
      {/if}
    </section>

    <!-- Detail table -->
    <section class="rounded-2xl border border-[var(--color-border)] bg-white/90 overflow-hidden">
      <div class="px-5 py-3 border-b border-[var(--color-border)] flex items-center gap-2">
        <h2 class="text-sm font-bold text-gray-700">Window-by-window results</h2>
        <Tooltip
          text="Click any row to open the drill-down panel with per-run timeline and full EXPLAIN ANALYZE output for both table types."
          position="right"
        />
      </div>
      <table class="w-full text-sm">
        <thead>
          <tr class="text-xs text-gray-500 border-b border-[var(--color-border)]">
            <th class="text-left px-5 py-2 font-semibold">Window</th>
            <th class="text-right px-4 py-2 font-semibold">Buckets</th>
            <th class="text-right px-4 py-2 font-semibold">Unpart. avg</th>
            <th class="text-right px-4 py-2 font-semibold">Part. avg</th>
            <th class="text-right px-4 py-2 font-semibold">Δ %</th>
            <th class="text-left px-4 py-2 font-semibold hidden sm:table-cell">Verdict</th>
          </tr>
        </thead>
        <tbody>
          {#each granularity.windows as w}
            {@const gain = w.pctChange >= 0}
            {@const isSelected = selectedWindow?.windowLabel === w.windowLabel}
            <tr
              role="button"
              tabindex="0"
              onclick={() => selectWindow(w)}
              onkeydown={(e) => e.key === 'Enter' && selectWindow(w)}
              class={twMerge(
                'border-b border-[var(--color-border)] last:border-0 cursor-pointer transition-colors',
                isSelected ? 'bg-violet-50' : 'hover:bg-gray-50/80'
              )}
            >
              <td class="px-5 py-3 font-medium text-gray-800">{w.windowLabel}</td>
              <td class="px-4 py-3 text-right text-gray-500">{w.bucketCount}</td>
              <td class="px-4 py-3 text-right font-mono text-blue-600">{w.unpartitionedAvgMs.toFixed(1)} ms</td>
              <td class="px-4 py-3 text-right font-mono text-violet-600">{w.partitionedAvgMs.toFixed(1)} ms</td>
              <td class="px-4 py-3 text-right">
                <span class={twMerge('inline-block px-2 py-0.5 rounded-full text-xs font-bold',
                  gain ? 'bg-teal-100 text-teal-800' : 'bg-red-100 text-red-800')}>
                  {gain ? '+' : ''}{w.pctChange.toFixed(1)}%
                </span>
              </td>
              <td class="px-4 py-3 text-xs text-gray-600 hidden sm:table-cell">
                {w.analysis?.verdictLabel ?? '—'}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </section>

    <!-- Drilldown for selected window -->
    {#if selectedWindow}
      <section id="window-drilldown">
        <!-- Per-window analysis shown above drilldown -->
        <div class="mb-4">
          <AnalysisCallout analysis={selectedWindow.analysis} windowLabel={selectedWindow.windowLabel} />
        </div>
        <DrilldownPanel
          scenario={toScenario(selectedWindow, granularity)}
          onClose={() => (selectedWindow = null)}
        />
      </section>
    {/if}

    <p class="text-xs text-center text-gray-400">
      {granularity.label} · {runs} runs per window · 1 warm-up run discarded · data: {dataInfo?.dateRange ?? ''}
    </p>
  {/if}

</main>

