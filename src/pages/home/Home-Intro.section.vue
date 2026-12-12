<script setup lang="ts">
import { PROFILE_JIMMYCHANE } from '@/config/jimmychane.profile.meta';

import HomeLabel from './components/Home-Label.vue';
import HomePfp from './components/Home-Pfp.vue';
</script>

<template>
  <div class="home-intro-section">
    <HomePfp />
    <h1 class="home-title">{{ PROFILE_JIMMYCHANE.name }}</h1>
    <div v-if="PROFILE_JIMMYCHANE.labels?.length" class="home-labels">
      <HomeLabel
        v-for="(label, index) in PROFILE_JIMMYCHANE.labels"
        :key="index"
        :model="label"
        :index="index"
        :length="PROFILE_JIMMYCHANE.labels.length"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.home-intro-section {
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  .home-title {
    font-weight: 600;
    font-size: 3rem;
    text-align: start;
    margin-bottom: 0.2em;
  }

  .home-labels {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
  }

  .home-page-description {
    font-size: 1.2rem;
    text-wrap: balance;
  }
}
</style>
