<script setup lang="ts">
import { FAVOURITE_ROUTE, FURSONA_ROUTE, PROJECT_ROUTE } from '@/stores/navigation.store';

import HomeSectionTitle from './components/Home-SectionTitle.vue';
import HomeRouteButton from './components/HomeRouteButton.vue';
</script>

<template>
  <div class="home-routes-section">
    <HomeSectionTitle>Quick Navigation</HomeSectionTitle>
    <div class="home-page-routes">
      <HomeRouteButton :route="FURSONA_ROUTE" type="fursona">
        <template #description>My character design</template>
      </HomeRouteButton>
      <HomeRouteButton :route="PROJECT_ROUTE" type="project">
        <template #description>Latest work</template>
      </HomeRouteButton>
      <HomeRouteButton :route="FAVOURITE_ROUTE" type="favorite">
        <template #description>Things I love</template>
      </HomeRouteButton>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.home-routes-section {
  gap: 1.2rem;
  display: flex;
  flex-direction: column;

  .home-page-routes {
    width: 100%;

    gap: 0.5rem;

    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
  }
}
</style>
