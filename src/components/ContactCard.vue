<script>
export default {
  props: {
    contact: { type: Object, required: true },
  },
};
</script>
<template>
  <div>
    <div class="p-1">
      <strong>Tên:</strong>
      {{ contact.name }}
    </div>
    <div class="p-1">
      <strong>E-mail:</strong>
      {{ contact.email }}
    </div>
    <div class="p-1">
      <strong>Địa chỉ:</strong>
      {{ contact.address }}
    </div>
    <div class="p-1">
      <strong>Điện thoại:</strong>
      {{ contact.phone }}
    </div>
    <div class="p-1">
      <strong>Liên hệ yêu thích:&nbsp;</strong>
      <i v-if="contact.favorite" class="fas fa-check"></i>
      <i v-else class="fas fa-times"></i>
    </div>
    <div v-if="contact.hobbies && contact.hobbies.length" class="p-1">
      <strong>Sở thích:</strong>
      <div v-for="h in contact.hobbies" :key="h" class="mt-1">
        <span class="badge badge-info">{{ h }}</span>
        <span
          v-for="s in (contact.hobbyDetails && contact.hobbyDetails[h]) || []"
          :key="s"
          class="badge badge-light border ml-1"
        >
          {{ s }}
        </span>
      </div>
    </div>
  </div>
</template>