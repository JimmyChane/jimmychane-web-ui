<script setup lang="ts">
import { PROFILE_JIMMYCHANE } from '@/config/jimmychane.profile.meta';

import HomeSectionTitle from './components/Home-SectionTitle.vue';
import HomeSocial from './components/Home-Social.vue';
</script>

<template>
  <div class="home-social-section">
    <HomeSectionTitle>Connect with me</HomeSectionTitle>
    <div class="home-socials">
      <HomeSocial v-for="social of PROFILE_JIMMYCHANE.socials" :key="social.socialPlatform.title" :item="social" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.home-social-section {
  gap: 1.2rem;
  display: flex;
  flex-direction: column;

  .home-socials {
    gap: 0.5em;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
