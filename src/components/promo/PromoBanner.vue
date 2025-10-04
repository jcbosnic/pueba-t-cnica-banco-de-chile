<script setup>
import SvgIcon from '../ui/SvgIcon.vue'

const props = defineProps({
  text: { type: String, required: true },
  icon: { type: String, default: 'truck' },
  size: { type: [Number, String], default: 32 },
})
</script>

<template>
  <section class="bg-primary/60 text-white h-[64px] w-full">
    <div class="max-w-content mx-auto h-full flex items-center justify-center gap-2 px-4">
      <SvgIcon :name="icon" :size="size" decorative class="shrink-0 text-[#00DBBC]" />
      <span class="truncate text-center">{{ text }}</span>
    </div>
  </section>
</template>
