<script setup lang="ts">
const { currentToast, clear } = useToast()
</script>

<template>
  <Transition name="toast">
    <div
      v-if="currentToast"
      class="toast"
      :class="`toast--${currentToast.color ?? 'success'}`"
      role="status"
      aria-live="polite"
    >
      <div>
        <strong>{{ currentToast.title }}</strong>
        <p v-if="currentToast.description">{{ currentToast.description }}</p>
      </div>
      <button type="button" aria-label="ปิดการแจ้งเตือน" @click="clear">
        ×
      </button>
    </div>
  </Transition>
</template>

<style scoped>
.toast {
  position: fixed;
  z-index: 1000;
  top: 100px;
  right: 20px;
  display: flex;
  width: min(360px, calc(100vw - 40px));
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 16px;
  border: 1px solid #ddd;
  border-left: 4px solid #16a34a;
  border-radius: 8px;
  background: white;
  box-shadow: 0 8px 24px #0002;
  color: #222;
}

.toast--error {
  border-left-color: #dc2626;
}

.toast--info {
  border-left-color: #2563eb;
}

.toast p {
  margin: 4px 0 0;
}

.toast button {
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
}

.toast-enter-active,
.toast-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
