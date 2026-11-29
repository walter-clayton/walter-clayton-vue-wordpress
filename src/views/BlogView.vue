<template>
  <main>
    <TheJumbotron />
    <WaveDivider from="band" to="shell" size="lg" />
    <ThePostsList />
    <BackToTop />
    <FooterComponent />
  </main>
</template>

<script setup>
import TheJumbotron from '../components/TheJumbotron.vue';
import ThePostsList from '../components/ThePostsList.vue';
import FooterComponent from '../components/FooterComponent.vue';
import WaveDivider from '../components/ui/WaveDivider.vue';
import BackToTop from '../components/ui/BackToTop.vue';
</script>
