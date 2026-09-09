<script setup lang="ts">
import dayjs from 'dayjs';

import { APP_DATE, APP_VERSION } from '@/config/env';
</script>

<template>
  <div class="app-statusbar">
    <span>v{{ APP_VERSION }}</span>
    <span>{{ dayjs(APP_DATE).format('YYYYMMDD') }}</span>
  </div>
</template>

<style lang="scss" scoped>
.app-statusbar {
  --height: 2rem;

  width: 100%;
  height: var(--height);
  min-height: var(--height);
  max-height: var(--height);

  gap: 0.5rem;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;

  padding: 0.5rem 1rem;
  font-size: 0.6rem;

  background-color: var(--background-color-opacity50);
  color: var(--text-color-opacity50);

  transition: background-color 200ms ease;

  @supports (-webkit-backdrop-filter: none) or (backdrop-filter: none) {
    --blur: 1rem;
    -webkit-backdrop-filter: blur(var(--blur));
    backdrop-filter: blur(var(--blur));
  }
}
</style>
