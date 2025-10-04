<script setup>
import Logo from './Logo.vue'
import NavMenu from './NavMenu.vue'
import ActionButton from '../ui/ActionButton.vue'
</script>

<template>
  <header class="w-full bg-primary text-white">
    <div
      class="max-w-content mx-auto h-[72px]
             flex items-center justify-between
             md:grid md:items-center md:grid-cols-[1fr_auto_1fr]
             pl-4 pr-0 md:px-5 lg:px-12 "
    >
      <div class="justify-self-start">
        <Logo class="[--logo-size:24px] md:[--logo-size:18px] lg:[--logo-size:24px]" />
      </div>

      <nav class="hidden md:block justify-self-center">
        <NavMenu variant="desktop" />
      </nav>

      <div class="flex items-center gap-2 md:gap-2 md:justify-self-end">
        <ActionButton variant="btn-primary" aria-label="Contratar" style="--bch-btn-w:auto;">
          <span class="inline lg:hidden">CONTRATAR</span>
          <span class="hidden lg:inline">QUIERO CONTRATAR</span>
        </ActionButton>

        <div class="md:hidden">
          <NavMenu variant="mobile" />
        </div>
      </div>
    </div>
  </header>
</template>
