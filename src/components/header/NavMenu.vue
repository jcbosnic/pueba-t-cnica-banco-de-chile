<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import SvgIcon from '@/components/ui/SvgIcon.vue'


const props = defineProps({
  variant: { type: String, default: 'auto' },
})

const open = ref(false)
const toggle = () => (open.value = !open.value)
const close  = () => (open.value = false)
const onEsc  = (e) => { if (e.key === 'Escape') close() }

onMounted(() => document.addEventListener('keydown', onEsc))
onBeforeUnmount(() => document.removeEventListener('keydown', onEsc))

const items = [
  { label: 'PRODUCTOS Y TARIFAS', href: '#' },
  { label: 'CÓMO CONTRATAR', href: '#' },
  { label: 'BENEFICIOS', href: '#' },
]

const isDesktopOnly = computed(() => props.variant === 'desktop')
const isMobileOnly  = computed(() => props.variant === 'mobile')
</script>

<template>
  <div class="relative">
    <ul
      v-if="isDesktopOnly"
      class="flex items-center gap-6 text-[12px]"
    >
      <li v-for="i in items" :key="i.label">
        <a :href="i.href" class="hover:opacity-80">{{ i.label }}</a>
      </li>
    </ul>

    <!-- MOBILE: botón hamburguesa + panel -->
    <template v-if="isMobileOnly">
     <button
  type="button"
  class="inline-flex items-center gap-2 p-2 rounded hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/60"
  :aria-expanded="open ? 'true' : 'false'"
  aria-controls="mobile-menu"
  :aria-label="open ? 'Cerrar menú' : 'Abrir menú'"
  @click="toggle"
>
  <SvgIcon v-if="!open" name="menu" :size="22" decorative class="text-current" />

  <svg v-else xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" viewBox="0 0 24 24">
    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  </svg>

  <span class="sr-only">Menú</span>
</button>

      <transition name="fade">
        <div
          v-if="open"
          class="fixed inset-0 bg-black/40 z-40"
          @click="close"
        />
      </transition>

      <transition name="slide-down">
        <div
          v-if="open"
          id="mobile-menu"
          class="fixed top-[72px] inset-x-4 z-50
                 bg-primary text-white rounded-xl shadow-lg ring-1 ring-white/10 p-4"
        >
          <ul class="flex flex-col gap-2 text-[14px]">
            <li v-for="i in items" :key="'m-'+i.label">
              <a
                :href="i.href"
                class="block px-3 py-2 rounded hover:bg-white/10"
                @click="close"
              >{{ i.label }}</a>
            </li>
          </ul>
        </div>
      </transition>
    </template>
  </div>
</template>

<style scoped>
.fade-enter-from, .fade-leave-to { opacity: 0; }
.fade-enter-active, .fade-leave-active { transition: opacity .18s ease; }

.slide-down-enter-from { opacity: 0; transform: translateY(-8px); }
.slide-down-leave-to   { opacity: 0; transform: translateY(-8px); }
.slide-down-enter-active,
.slide-down-leave-active { transition: all .2s ease; }
</style>
