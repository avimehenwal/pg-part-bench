<script lang="ts">
  import { onMount } from 'svelte';
  import { twMerge } from 'tailwind-merge';
  import { fetchGranular, type GranularityData } from '$lib/api';

  const CARDS = [
    {
      id: 'hourly',
      emoji: '⏱',
      label: 'Hourly Samples',
      description: 'date_trunc(\'hour\'). Intraday monitoring, 6 windows from 2h → 1 week.',
      color: 'border-blue-200 hover:border-blue-400',
      badge: 'bg-blue-100 text-blue-800',
    },
    {
      id: 'daily',
      emoji: '📅',
      label: 'Daily Samples',
      description: 'date_trunc(\'day\'). Day-over-day trends, 6 windows from 1d → 90d.',
      color: 'border-indigo-200 hover:border-indigo-400',
      badge: 'bg-indigo-100 text-indigo-800',
    },
    {
      id: 'weekly',
      emoji: '📆',
      label: 'Weekly Samples',
      description: 'date_trunc(\'week\', ISO Monday-start). 6 windows from 1w → 180d.',
      color: 'border-violet-200 hover:border-violet-400',
      badge: 'bg-violet-100 text-violet-800',
    },
    {
      id: 'monthly',
      emoji: '🗓',
      label: 'Monthly Samples',
      description: 'date_trunc(\'month\'). Calendar-month buckets, 4 windows from 30d → 180d.',
      color: 'border-purple-200 hover:border-purple-400',
      badge: 'bg-purple-100 text-purple-800',
    },
    {
      id: 'yearly',
      emoji: '📊',
      label: 'Yearly Samples',
      description: 'date_trunc(\'year\'). Widest scan, 3 windows exposing per-partition planning cost.',
      color: 'border-pink-200 hover:border-pink-400',
      badge: 'bg-pink-100 text-pink-800',
    },
  ] as const;

  let loading = $state(false);
  let previews: Record<string, GranularityData> = $state({});
  let error = $state('');

  onMount(async () => {
    loading = true;
    try {
      const resp = await fetchGranular({ runs: 1 });
      for (const g of resp.granularities) previews[g.id] = g;
    } catch (e) {
      error = (e as Error).message;
    } finally {
      loading = false;
    }
  });
</script>

<svelte:head>
  <title>Granular Benchmarks · PG Benchmark</title>
</svelte:head>

<main class="max-w-6xl mx-auto px-4 py-8 space-y-8">

  <!-- Breadcrumb -->
  <nav class="flex items-center gap-2 text-sm text-gray-500">
    <a href="/" class="hover:text-violet-600 transition-colors">Dashboard</a>
    <span>›</span>
    <span class="text-gray-800 font-medium">Granular Benchmarks</span>
  </nav>

  <!-- Header -->
  <div>
    <h1 class="text-2xl font-bold text-gray-900">Granular Aggregation Benchmarks</h1>
    <p class="mt-1 text-sm text-gray-500 max-w-3xl">
      Each granularity groups 1 million time-series rows into progressively larger time buckets —
      from fine-grained <strong>hourly</strong> up to coarse <strong>yearly</strong> samples —
      across multiple time windows. Compare how <span class="text-blue-600 font-medium">unpartitioned</span>
      and <span class="text-violet-600 font-medium">partitioned</span> tables scale as the scan range grows.
    </p>
  </div>

  {#if error}
    <p class="text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>
  {/if}

  <!-- How to read guide -->
  <div class="rounded-2xl border border-sky-200 bg-sky-50/60 px-5 py-4 space-y-2">
    <h2 class="text-sm font-bold text-sky-800">How to read these benchmarks</h2>
    <ul class="text-sm text-sky-900 space-y-1 list-none">
      <li>📌 <strong>% change</strong> = (unpart_avg − part_avg) / unpart_avg × 100. Positive = partitioned is <em>faster</em>.</li>
      <li>📌 <strong>Partition pruning</strong> eliminates irrelevant child tables before scanning — most effective for narrow windows.</li>
      <li>📌 <strong>Planning overhead</strong> grows with wider windows because the planner must evaluate more child-table constraints.</li>
      <li>📌 Each granularity runs the same query shape; only <code class="bg-sky-100 px-1 rounded">date_trunc(unit)</code> changes.</li>
    </ul>
  </div>

  <!-- Granularity cards -->
  <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
    {#each CARDS as card}
      {@const preview = previews[card.id]}
      <a
        href="/granular/{card.id}"
        class={twMerge(
          'group rounded-2xl border-2 bg-white/90 p-5 flex flex-col gap-3 transition-all hover:shadow-md hover:-translate-y-0.5',
          card.color
        )}
      >
        <div class="flex items-start justify-between">
          <span class="text-3xl">{card.emoji}</span>
          {#if preview}
            {@const pct = preview.summary.avgPctChange}
            <span class={twMerge('text-xs font-bold px-2 py-0.5 rounded-full', card.badge)}>
              avg {pct >= 0 ? '+' : ''}{pct.toFixed(1)}%
            </span>
          {:else if loading}
            <span class="text-xs text-gray-400 animate-pulse">loading…</span>
          {/if}
        </div>

        <div>
          <h3 class="font-bold text-gray-900 group-hover:text-violet-700 transition-colors">{card.label}</h3>
          <p class="text-xs text-gray-500 mt-1">{card.description}</p>
        </div>

        {#if preview}
          <div class="grid grid-cols-3 gap-1 mt-auto pt-2 border-t border-gray-100">
            {#each [
              { label: 'Windows', value: String(preview.windows.length) },
              { label: 'Best Δ', value: `+${preview.summary.bestPctChange.toFixed(1)}%` },
              { label: 'Worst Δ', value: `${preview.summary.worstPctChange.toFixed(1)}%` },
            ] as stat}
              <div class="text-center">
                <div class="text-xs text-gray-400">{stat.label}</div>
                <div class="text-sm font-bold text-gray-800">{stat.value}</div>
              </div>
            {/each}
          </div>
        {:else}
          <div class="mt-auto pt-2 border-t border-gray-100 h-10 bg-gray-50 rounded-lg animate-pulse"></div>
        {/if}

        <span class="text-xs text-violet-500 group-hover:text-violet-700 font-medium transition-colors">
          View details →
        </span>
      </a>
    {/each}
  </section>

</main>
