<template>
  <div class="app-container">
    <titleBar></titleBar>
    <div class="app-content-wrapper">
      <div class="app-content">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import titleBar from '@renderer/layout/components/common/titlebar.vue'
</script>

<style scoped lang="scss">
.app-container {
  width: 100%;
  height: 100%;
  display: grid;
  grid-template-rows: var(--title-bar-height) calc(100vh - var(--title-bar-height));
}
.app-content-wrapper {
  width: 100%;
  height: 100%;
  padding: 0 var(--base-padding) var(--base-padding);
}
.app-content {
  width: 100%;
  height: 100%;
  border-radius: var(--base-border-radius);
  background-color: var(--base-content-bg-color);
}
</style>
