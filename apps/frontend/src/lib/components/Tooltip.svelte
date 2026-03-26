<script lang="ts">
  import { twMerge } from 'tailwind-merge';

  let {
    text,
    class: cls = '',
    position = 'top',
  }: {
    text: string;
    class?: string;
    position?: 'top' | 'bottom' | 'left' | 'right';
  } = $props();

  let visible = $state(false);

  const posClass: Record<string, string> = {
    top:    'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left:   'right-full top-1/2 -translate-y-1/2 mr-2',
    right:  'left-full top-1/2 -translate-y-1/2 ml-2',
  };
</script>

<span
  class={twMerge('relative inline-flex items-center', cls)}
  onmouseenter={() => (visible = true)}
  onmouseleave={() => (visible = false)}
  onfocus={() => (visible = true)}
  onblur={() => (visible = false)}
>
  <!-- Info trigger -->
  <button
    type="button"
    aria-label="More info"
    class="inline-flex items-center justify-center w-4 h-4 rounded-full bg-gray-200 hover:bg-violet-200 text-gray-500 hover:text-violet-700 text-[10px] font-bold leading-none transition-colors focus:outline-none focus:ring-2 focus:ring-violet-400"
  >?</button>

  <!-- Tooltip bubble -->
  {#if visible}
    <span
      role="tooltip"
      class={twMerge(
        'absolute z-50 w-64 rounded-xl border border-gray-200 bg-white shadow-xl px-3 py-2.5 text-xs text-gray-700 leading-relaxed pointer-events-none',
        posClass[position],
      )}
    >
      {text}
    </span>
  {/if}
</span>
