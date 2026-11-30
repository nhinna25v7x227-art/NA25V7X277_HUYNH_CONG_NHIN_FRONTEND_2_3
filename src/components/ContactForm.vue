<template>
  <Form @submit="submitContact" :validation-schema="contactFormSchema">
    <div class="form-group">
      <label for="name">Tên</label>
      <Field name="name" type="text" class="form-control" v-model="contactLocal.name" />
      <ErrorMessage name="name" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="email">E-mail</label>
      <Field name="email" type="email" class="form-control" v-model="contactLocal.email" />
      <ErrorMessage name="email" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="address">Địa chỉ</label>
      <Field name="address" type="text" class="form-control" v-model="contactLocal.address" />
      <ErrorMessage name="address" class="error-feedback" />
    </div>
    <div class="form-group">
      <label for="phone">Điện thoại</label>
      <Field name="phone" type="tel" class="form-control" v-model="contactLocal.phone" />
      <ErrorMessage name="phone" class="error-feedback" />
    </div>
    <div class="form-group form-check">
      <input name="favorite" type="checkbox" class="form-check-input" v-model="contactLocal.favorite" />
      <label for="favorite" class="form-check-label">
        <strong>Liên hệ yêu thích</strong>
      </label>
    </div>

    <!-- Sở thích: hiện khi tích "Liên hệ yêu thích" -->
    <div v-if="contactLocal.favorite" class="form-group pl-4">
      <label class="d-block"><strong>Sở thích</strong></label>
      <div v-for="(subs, h) in hobbyOptions" :key="h" class="mb-2">
        <div class="form-check">
          <input
            class="form-check-input"
            type="checkbox"
            :id="'hobby-' + h"
            :value="h"
            v-model="contactLocal.hobbies"
          />
          <label class="form-check-label" :for="'hobby-' + h">
            <strong>{{ h }}</strong>
          </label>
        </div>
        <!-- Sở thích chi tiết: hiện khi đã tích sở thích chính -->
        <div v-if="contactLocal.hobbies.includes(h)" class="pl-4">
          <div v-for="s in subs" :key="s" class="form-check form-check-inline">
            <input
              class="form-check-input"
              type="checkbox"
              :id="'sub-' + h + '-' + s"
              :checked="isSub(h, s)"
              @change="toggleSub(h, s)"
            />
            <label class="form-check-label" :for="'sub-' + h + '-' + s">{{ s }}</label>
          </div>
        </div>
      </div>
    </div>

    <div class="form-group">
      <button class="btn btn-primary">Lưu</button>
      <button v-if="contactLocal._id" type="button" class="ml-2 btn btn-danger" @click="deleteContact">
        Xóa
      </button>
      <button type="button" class="ml-2 btn btn-danger" @click="Cancel">
        Thoát
      </button>
    </div>
  </Form>
</template>
<script>
import * as yup from "yup";
import { Form, Field, ErrorMessage } from "vee-validate";
export default {
  components: {
    Form,
    Field,
    ErrorMessage,
  },
  emits: ["submit:contact", "delete:contact"],
  props: {
    contact: { type: Object, required: true }
  },
  data() {
    const contactFormSchema = yup.object().shape({
      name: yup
        .string()
        .required("Tên phải có giá trị.")
        .min(2, "Tên phải ít nhất 2 ký tự.")
        .max(50, "Tên có nhiều nhất 50 ký tự."),
      email: yup
        .string()
        .email("E-mail không đúng.")
        .max(50, "E-mail tối đa 50 ký tự."),
      address: yup.string().max(100, "Địa chỉ tối đa 100 ký tự."),
      phone: yup
        .string()
        .matches(
          /((09|03|07|08|05)+([0-9]{8})\b)/g,
          "Số điện thoại không hợp lệ."
        ),
    });
    return {
      hobbyOptions: {
        "Đọc sách": ["Tiểu thuyết", "Truyện tranh", "Sách kỹ năng", "Khoa học", "Lịch sử"],
        "Nghe nhạc": ["Pop", "Rock", "Jazz", "EDM", "Hip hop", "Nhạc trữ tình", "Nhạc cổ điển"],
        "Chơi game": ["Game di động", "Game PC", "Game console", "Game nhập vai", "Game bắn súng"],
        "Du lịch": ["Biển", "Núi", "Phượt", "Du lịch văn hóa", "Nước ngoài"],
        "Thể thao": ["Gym", "Cầu lông", "Đá bóng", "Bóng bàn", "Bơi lội", "Chạy bộ"],
        "Nấu ăn": ["Món Việt", "Món Âu", "Món Nhật", "Làm bánh", "Đồ uống"],
        "Xem phim": ["Hành động", "Hài", "Tình cảm", "Kinh dị", "Hoạt hình", "Phim Hàn"],
      },
      contactLocal: {
        ...this.contact,
        hobbies: this.contact.hobbies ?? [],
        hobbyDetails: this.contact.hobbyDetails ?? {},
      },
      contactFormSchema,
    };
  },
  watch: {
    // Bỏ tích "yêu thích" thì xóa hết sở thích
    "contactLocal.favorite"(value) {
      if (!value) {
        this.contactLocal.hobbies = [];
        this.contactLocal.hobbyDetails = {};
      }
    },
    // Bỏ tích một sở thích chính thì xóa các sở thích chi tiết của nó
    "contactLocal.hobbies"(list) {
      const details = { ...this.contactLocal.hobbyDetails };
      Object.keys(details).forEach((h) => {
        if (!list.includes(h)) delete details[h];
      });
      this.contactLocal.hobbyDetails = details;
    },
  },
  methods: {
    isSub(h, s) {
      return (this.contactLocal.hobbyDetails[h] || []).includes(s);
    },
    toggleSub(h, s) {
      const cur = this.contactLocal.hobbyDetails[h] || [];
      this.contactLocal.hobbyDetails = {
        ...this.contactLocal.hobbyDetails,
        [h]: cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s],
      };
    },
    submitContact() {
      this.$emit("submit:contact", this.contactLocal);
    },
    deleteContact() {
      this.$emit("delete:contact", this.contactLocal._id);
    },
    Cancel() {
      const reply = window.confirm('You have unsaved changes! Do you want to leave?');
      if (!reply) {
        return false;
      } else {
        this.$router.push({ name: "contactbook" });
      }
    }
  },
};
</script>
<style scoped>
@import "@/assets/form.css";
</style>