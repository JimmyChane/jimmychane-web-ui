<script setup lang="ts">
import AppPage from '@/layout/navigation/components/page/AppPage.vue';

import HomeIntroSection from './Home-Intro.section.vue';
import HomeRoutesSection from './Home-Routes.section.vue';
import HomeSocialSection from './Home-Social.section.vue';
</script>

<template>
  <AppPage>
    <div class="home-page">
      <HomeIntroSection />
      <HomeSocialSection />
      <HomeRoutesSection />
    </div>
  </AppPage>
</template>

<style lang="scss" scoped>
.home-page {
  width: 100%;
  gap: 5rem;
  padding-bottom: 10rem;

  display: flex;
  flex-direction: column;
}
</style>
