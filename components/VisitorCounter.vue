<script setup lang="ts">
// Rendered on the client only, so a missing or failing count never blocks the page.
const { data } = useLazyFetch<{ visitors: number }>('/api/visitors', { server: false })

const label = computed(() => {
  const n = data.value?.visitors
  if (!n) return null
  return new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n)
})
</script>

<template>
  <div
    v-if="label"
    class="fixed bottom-5 right-5 z-10 w-16 h-16 rounded-full bg-primary text-on-primary shadow-lg flex flex-col items-center justify-center leading-none print:hidden"
    :title="`${data?.visitors.toLocaleString('en')} visitors`"
    role="status"
  >
    <span class="text-base font-bold">{{ label }}</span>
    <span class="text-[10px] mt-1 opacity-90">visitors</span>
  </div>
</template>
