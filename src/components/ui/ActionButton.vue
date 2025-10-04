<script setup>
import { computed } from 'vue'

const props = defineProps({
  as:      { type: String, default: 'button' },
  href:    { type: String, default: '' },
  block:   { type: Boolean, default: false },
  variant: { type: String, default: 'btn-primary' },
  label:   { type: String, default: '' },         
})

const Tag = computed(() => (props.href ? 'a' : props.as))
</script>

<template>
  <component
    :is="Tag"
    :href="Tag === 'a' ? href || undefined : undefined"
    :type="Tag === 'button' ? 'button' : undefined"
    class="btn"
    :class="[variant, { 'btn-block': block }]"
    v-bind="$attrs"
  >
    <template v-if="label && label.length">{{ label }}</template>
    <slot v-else />
  </component>
</template>
