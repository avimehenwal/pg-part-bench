<script lang="ts">
  import { twMerge } from 'tailwind-merge';
  import type { WindowAnalysis } from '$lib/api';

  interface Props {
    analysis: WindowAnalysis;
    windowLabel?: string;
    compact?: boolean;
  }

  let { analysis, windowLabel, compact = false }: Props = $props();

  const VERDICT_STYLES = {
    partitioned_faster: {
      border: 'border-emerald-200',
      bg: 'bg-emerald-50',
      badge: 'bg-emerald-100 text-emerald-800',
      icon: '🚀',
      dot: 'bg-emerald-500',
    },
    similar: {
      border: 'border-amber-200',
      bg: 'bg-amber-50',
      badge: 'bg-amber-100 text-amber-800',
      icon: '⚖️',
      dot: 'bg-amber-400',
    },
    partitioned_slower: {
      border: 'border-rose-200',
      bg: 'bg-rose-50',
      badge: 'bg-rose-100 text-rose-800',
      icon: '⚠️',
      dot: 'bg-rose-500',
    },
  };

  const style = $derived(VERDICT_STYLES[analysis.verdict]);
</script>

<div class={twMerge(
  'rounded-xl border px-4 py-3 space-y-2',
  style.border, style.bg,
  compact ? 'text-xs' : 'text-sm'
)}>
  <!-- Header row -->
  <div class="flex items-center gap-2 flex-wrap">
    <span class="text-base">{style.icon}</span>
    {#if windowLabel}
      <span class="font-semibold text-gray-700">{windowLabel}</span>
      <span class="text-gray-400">·</span>
    {/if}
    <span class={twMerge('font-bold px-2 py-0.5 rounded-full text-xs', style.badge)}>
      {analysis.verdictLabel}
    </span>
  </div>

  <!-- Explanation -->
  <p class="text-gray-700 leading-relaxed">{analysis.explanation}</p>

  <!-- Metrics row -->
  {#if !compact}
    <div class="flex flex-wrap gap-3 pt-1">
      {#if analysis.partitionsScanned !== null && analysis.totalPartitions !== null}
        <div class="flex items-center gap-1.5">
          <span class={twMerge('w-2 h-2 rounded-full shrink-0', style.dot)}></span>
          <span class="text-gray-600">
            <strong>{analysis.partitionsScanned}</strong>/{analysis.totalPartitions} partitions scanned
            {#if analysis.pruningPct !== null && analysis.pruningPct > 0}
              <span class="text-emerald-600 font-medium">({analysis.pruningPct}% pruned)</span>
            {/if}
          </span>
        </div>
      {/if}
      {#if analysis.planningTimeMs !== null}
        <div class="flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full shrink-0 bg-violet-400"></span>
          <span class="text-gray-600">
            Planning: <strong>{analysis.planningTimeMs.toFixed(2)} ms</strong>
            {#if analysis.planningRatioPct !== null}
              <span class="text-gray-400">({analysis.planningRatioPct}% of total)</span>
            {/if}
          </span>
        </div>
      {/if}
      {#if analysis.execTimeMs !== null}
        <div class="flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full shrink-0 bg-blue-400"></span>
          <span class="text-gray-600">
            Execution: <strong>{analysis.execTimeMs.toFixed(2)} ms</strong>
          </span>
        </div>
      {/if}
    </div>
  {/if}
</div>
