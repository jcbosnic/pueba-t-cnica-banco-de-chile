<script setup>
import PromoBanner from '../promo/PromoBanner.vue'
import Carousel from '../carousel/Carousel.vue' // 👈 importa el carrusel
</script>

<template>
  <section class="hero md:min-h-[1500px] sm:min-h-[1000px]">
    <!-- Contenido por encima del fondo (::before/::after) -->
    <div class="relative z-[1] max-w-content mx-auto space-y-6 ">
      <PromoBanner
        text="¡Contrata hoy y obtén los mejores beneficios"
        icon="truck"
      />

      <Carousel />
    </div>
  </section>
</template>

<style scoped src="./Hero.css"></style>
