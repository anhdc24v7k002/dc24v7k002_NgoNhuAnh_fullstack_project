<template>
  <div class="auth-page">
    <div class="auth-card">
      <h3 class="text-center mb-4">Đăng Nhập</h3>

      <div class="form-group">
        <label>Email</label>
        <input
          v-model="email"
          type="email"
          class="form-control"
          placeholder="Nhập email"
        />
      </div>

      <div class="form-group">
        <label>Mật khẩu</label>
        <input
          v-model="password"
          type="password"
          class="form-control"
          placeholder="Nhập mật khẩu"
        />
      </div>

      <button class="btn btn-primary btn-block mt-3" @click="login">
        Đăng Nhập
      </button>

      <p class="text-danger text-center mt-3">{{ message }}</p>

      <p class="text-center mt-3">
        Chưa có tài khoản?
        <router-link :to="{ name: 'register' }">Đăng ký</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import AuthService from "@/services/auth.service";

export default {
  data() {
    return {
      email: "",
      password: "",
      message: "",
    };
  },

  methods: {
    async login() {
      try {
        const data = await AuthService.login({
          email: this.email,
          password: this.password,
        });

        AuthService.saveLogin(data);
        this.$router.push({ name: "contactbook" });
      } catch (error) {
        this.message = error.response?.data?.message || "Đăng nhập thất bại.";
      }
    },
  },
};
</script>

<style scoped>
.auth-page {
  min-height: 80vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.auth-card {
  width: 380px;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 0 20px #ddd;
}
</style>
