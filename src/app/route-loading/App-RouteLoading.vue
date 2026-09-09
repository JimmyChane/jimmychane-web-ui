<script setup lang="ts">
import { useLoadingAnimate } from '@chanzor/vue-use';
import { onUnmounted } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const { opacity, percentageOutput, animateStart, animateEnd } = useLoadingAnimate();

let startTimeout: ReturnType<typeof setTimeout> | null = null;
let isAnimating = false;

const THROTTLE_MS = 150;

function startLoading() {
  if (startTimeout) clearTimeout(startTimeout);

  startTimeout = setTimeout(() => {
    isAnimating = true;
    animateStart();
  }, THROTTLE_MS);
}

function stopLoading() {
  if (startTimeout) {
    clearTimeout(startTimeout);
    startTimeout = null;
  }

  if (isAnimating) {
    isAnimating = false;
    animateEnd();
  }
}

const removeBefore = router.beforeEach((to, from) => {
  if (to.path === from.path) return;

  startLoading();
});

const removeAfter = router.afterEach((to, from) => {
  if (to.path === from.path) return;

  stopLoading();
});

const removeError = router.onError(() => {
  stopLoading();
});

onUnmounted(() => {
  removeBefore();
  removeAfter();
  removeError();
  if (startTimeout) clearTimeout(startTimeout);
});
</script>

<template>
  <div class="app-route-loading" style="z-index: 99">
    <span :style="{ '--percentage': percentageOutput, opacity: opacity }"></span>
  </div>
</template>

<style lang="scss" scoped>
.app-route-loading {
  --height: 4px;

  min-width: 100%;
  min-height: var(--height);
  position: fixed;
  top: 0;

  pointer-events: none;
  user-select: none;

  & > span {
    display: block;
    width: calc(100% * var(--percentage));
    min-height: var(--height);

    background-color: var(--primary-text-color);

    transition: opacity 200ms ease;
  }
}
</style>
