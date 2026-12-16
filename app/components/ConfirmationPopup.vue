<script setup lang="ts">
defineProps<{
  itemName: string
}>()

const emit = defineEmits<{
    confirm: []
    cancel: []
}>()

</script>



<template>
    <div class="backdrop" @click.self="emit('cancel')">
        <section class="popup" role="dialog" aria-modal="true">
            <h2>ยืนยันการลบสินค้า</h2>
            <p>คุณแน่ใจหรือไม่ว่าต้องการลบ {{ itemName }} ออกจากตะกร้า?</p>
            <div class="popup-actions">
                <button class="confirm-button" type="button" @click="emit('confirm')">ยืนยัน</button>
                <button class="cancel-button" type="button" @click="emit('cancel')">ยกเลิก</button>
            </div>
        </section>
    </div>
</template>


<style scoped>

.backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  padding: 20px;
  background: #0008;
  place-items: center;
}

.popup {
  padding: 24px;
  border-radius: 8px;
  background: white;
}

.popup-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 16px;
}

.popup-actions button {
  padding: 10px 16px;
  border: 0;
  border-radius: 6px;
  font: inherit;
  cursor: pointer;
}

.confirm-button:hover {
  background: #b91c1c;
}

.cancel-button:hover {
  background: #bbb;
}

.buttons {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 16px;
}

.confirm-button {
  background: #dc2626;
  color: white;
}

.cancel-button {
  background: #ddd;
  color: #222;
}

</style>
