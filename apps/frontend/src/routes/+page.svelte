<script lang="ts">
  import { onMount } from 'svelte';
  import { twMerge } from 'tailwind-merge';
  import { fetchScenarios, type ScenarioData, type ScenariosResponse } from '$lib/api';
  import OverviewChart from '$lib/components/OverviewChart.svelte';
  import DeltaChart from '$lib/components/DeltaChart.svelte';
  import DrilldownPanel from '$lib/components/DrilldownPanel.svelte';

  // ── Params ──────────────────────────────────────────────────────────────────
  let deviceId = $state(1);
  let runs = $state(5);
  let windowHours = $state(168);
  let narrowWindowHours = $state(2);

  // ── State ────────────────────────────────────────────────────────────────────
  let loading = $state(false);
  let errorMessage = $state('');
  let response: ScenariosResponse | null = $state(null);
  let selectedScenario: ScenarioData | null = $state(null);

  // ── Helpers ──────────────────────────────────────────────────────────────────
  async function run() {
    loading = true;
    errorMessage = '';
    selectedScenario = null;
    try {
      response = await fetchScenarios({ deviceId, runs, windowHours, narrowWindowHours });
    } catch (e) {
      errorMessage = (e as Error).message;
    } finally {
      loading = false;
    }
  }

  function selectScenario(id: string) {
    selectedScenario = response?.scenarios.find((s) => s.id === id) ?? null;
    if (selectedScenario) {
      setTimeout(() => {
        document.getElementById('drilldown')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  }

  onMount(() => { void run(); });

  // ── Derived summary badges ────────────────────────────────────────────────────
  const summary = $derived(response?.summary ?? null);
  const avgColor = $derived(
    summary ? (summary.avgPctChange >= 0 ? 'text-teal-700' : 'text-red-700') : 'text-gray-400'
  );
</script>

<svelte:head>
  <title>PG Partition Benchmark</title>
</svelte:head>

<main class="max-w-6xl mx-auto px-4 py-8 space-y-8">

  <!-- ── Header ─────────────────────────────────────────────────────────────── -->
  <div>
    <h1 class="text-2xl font-bold text-gray-900">Postgres Partition Benchmark</h1>
    <p class="mt-1 text-sm text-gray-500">
      6 query scenarios — partitioned vs unpartitioned — measured with <code class="text-violet-600">process.hrtime.bigint()</code>
      and traced with OpenTelemetry.
    </p>
  </div>

  <!-- ── Controls ───────────────────────────────────────────────────────────── -->
  <section class="rounded-2xl border border-[var(--color-border)] bg-white/80 px-5 py-4">
    <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 items-end">

      <label class="flex flex-col gap-1">
        <span class="text-xs font-semibold text-gray-600">Device ID</span>
        <input type="number" bind:value={deviceId} min="1" max="100"
          class="rounded-lg border border-gray-200 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" />
      </label>
      <label class="flex flex-col gap-1">
        <span class="text-xs font-semibold text-gray-600">Runs</span>
        <input type="number" bind:value={runs} min="1" max="20"
          class="rounded-lg border border-gray-200 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" />
      </label>
      <label class="flex flex-col gap-1">
        <span class="text-xs font-semibold text-gray-600">Window (hrs)</span>
        <input type="number" bind:value={windowHours} min="1" max="720"
          class="rounded-lg border border-gray-200 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" />
      </label>
      <label class="flex flex-col gap-1">
        <span class="text-xs font-semibold text-gray-600">Narrow window (hrs)</span>
        <input type="number" bind:value={narrowWindowHours} min="1" max="24"
          class="rounded-lg border border-gray-200 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400" />
      </label>

      <button
        onclick={run}
        disabled={loading}
        class={twMerge(
          'rounded-lg px-4 py-2 text-sm font-bold text-white transition-all',
          loading
            ? 'bg-gray-400 cursor-wait'
            : 'bg-violet-600 hover:bg-violet-700 active:scale-95 shadow-sm'
        )}
      >
        {loading ? 'Running…' : 'Run Benchmark'}
      </button>
    </div>

    {#if errorMessage}
      <p class="mt-3 text-sm font-medium text-red-600">{errorMessage}</p>
    {/if}
  </section>

  {#if response}
    <!-- ── Summary KPI row ─────────────────────────────────────────────────── -->
    <section class="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {#each [
        {
          label: 'Scenarios run',
          value: String(response.scenarios.length),
          sub: `${response.request.runs} runs each`,
          color: 'text-gray-800',
        },
        {
          label: 'Avg Δ (partitioned)',
          value: `${response.summary.avgPctChange >= 0 ? '+' : ''}${response.summary.avgPctChange.toFixed(1)}%`,
          sub: response.summary.avgPctChange >= 0 ? 'partitioned faster on avg' : 'partitioned slower on avg',
          color: avgColor,
        },
        {
          label: 'Biggest gain',
          value: `+${response.summary.bestPartitionedGainPct.toFixed(1)}%`,
          sub: response.summary.scenarioWithBiggestGain,
          color: 'text-teal-700',
        },
        {
          label: 'Biggest loss',
          value: `${response.summary.worstPartitionedLossPct.toFixed(1)}%`,
          sub: response.summary.scenarioWithBiggestLoss,
          color: 'text-red-700',
        },
      ] as kpi}
        <div class="rounded-2xl border border-[var(--color-border)] bg-white/90 px-4 py-3">
          <div class="text-xs text-gray-500">{kpi.label}</div>
          <div class={twMerge('text-2xl font-bold mt-1', kpi.color)}>{kpi.value}</div>
          <div class="text-xs text-gray-400 mt-0.5 truncate">{kpi.sub}</div>
        </div>
      {/each}
    </section>

    <!-- ── Charts row ──────────────────────────────────────────────────────── -->
    <section class="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div class="rounded-2xl border border-[var(--color-border)] bg-white/90 px-5 pt-4 pb-3">
        <h2 class="text-sm font-bold text-gray-700 mb-2">Query times by scenario</h2>
        <OverviewChart scenarios={response.scenarios} />
      </div>

      <div class="rounded-2xl border border-[var(--color-border)] bg-white/90 px-5 pt-4 pb-3">
        <h2 class="text-sm font-bold text-gray-700 mb-2">Performance delta (% change)</h2>
        <p class="text-xs text-gray-400 mb-1">
          <span class="inline-block w-2 h-2 rounded-full bg-teal-600 mr-1"></span>Green = partitioned faster &nbsp;
          <span class="inline-block w-2 h-2 rounded-full bg-red-600 mr-1"></span>Red = partitioned slower
        </p>
        <DeltaChart scenarios={response.scenarios} onSelect={selectScenario} />
      </div>
    </section>

    <!-- ── Scenario table ──────────────────────────────────────────────────── -->
    <section class="rounded-2xl border border-[var(--color-border)] bg-white/90 overflow-hidden">
      <div class="px-5 py-3 border-b border-[var(--color-border)]">
        <h2 class="text-sm font-bold text-gray-700">All scenarios — click to drill down</h2>
      </div>
      <table class="w-full text-sm">
        <thead>
          <tr class="text-xs text-gray-500 border-b border-[var(--color-border)]">
            <th class="text-left px-5 py-2 font-semibold">Scenario</th>
            <th class="text-right px-4 py-2 font-semibold">Unpart. avg</th>
            <th class="text-right px-4 py-2 font-semibold">Part. avg</th>
            <th class="text-right px-4 py-2 font-semibold">Δ %</th>
            <th class="text-right px-4 py-2 font-semibold">Runs</th>
          </tr>
        </thead>
        <tbody>
          {#each response.scenarios as s}
            {@const isSelected = selectedScenario?.id === s.id}
            {@const gain = s.pctChange >= 0}
            <tr
              role="button"
              tabindex="0"
              onclick={() => selectScenario(s.id)}
              onkeydown={(e) => e.key === 'Enter' && selectScenario(s.id)}
              class={twMerge(
                'border-b border-[var(--color-border)] last:border-0 cursor-pointer transition-colors',
                isSelected ? 'bg-violet-50' : 'hover:bg-gray-50/80'
              )}
            >
              <td class="px-5 py-3">
                <div class="font-medium text-gray-800">{s.label}</div>
                <div class="text-xs text-gray-400">{s.description}</div>
              </td>
              <td class="px-4 py-3 text-right font-mono text-blue-600">{s.unpartitionedAvgMs.toFixed(1)} ms</td>
              <td class="px-4 py-3 text-right font-mono text-violet-600">{s.partitionedAvgMs.toFixed(1)} ms</td>
              <td class="px-4 py-3 text-right">
                <span class={twMerge(
                  'inline-block px-2 py-0.5 rounded-full text-xs font-bold',
                  gain ? 'bg-teal-100 text-teal-800' : 'bg-red-100 text-red-800'
                )}>
                  {gain ? '+' : ''}{s.pctChange.toFixed(1)}%
                </span>
              </td>
              <td class="px-4 py-3 text-right text-gray-500">{s.unpartitionedDurations.length}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </section>

    <!-- ── Drilldown panel ─────────────────────────────────────────────────── -->
    {#if selectedScenario}
      <section id="drilldown">
        <DrilldownPanel
          scenario={selectedScenario}
          onClose={() => (selectedScenario = null)}
        />
      </section>
    {/if}

    <!-- ── Footer metadata ────────────────────────────────────────────────────── -->
    <p class="text-xs text-center text-gray-400">
      Window: {new Date(response.request.fromTs).toLocaleDateString()} → {new Date(response.request.toTs).toLocaleDateString()}
      · Device {response.request.deviceId}
      · {response.request.runs} runs per scenario
    </p>
  {:else if !loading}
    <div class="text-center text-gray-400 py-16 text-sm">No data yet — click Run Benchmark.</div>
  {:else}
    <div class="text-center text-gray-400 py-16 text-sm animate-pulse">Running all 6 scenarios…</div>
  {/if}

</main>
