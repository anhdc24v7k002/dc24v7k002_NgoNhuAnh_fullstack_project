<template>
  <div class="auth-page">
    <div class="auth-card">
      <h3 class="text-center mb-4">Đăng Ký</h3>

      <div class="form-group">
        <label>User name</label>
        <input
          v-model="username"
          type="text"
          class="form-control"
          placeholder="Nhập user name"
        />
      </div>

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

      <div class="form-group">
        <label>Xác nhận mật khẩu</label>
        <input
          v-model="confirmPassword"
          type="password"
          class="form-control"
          placeholder="Nhập lại mật khẩu"
        />
      </div>

      <button class="btn btn-primary btn-block mt-3" @click="register">
        Đăng Ký
      </button>

      <p class="text-danger text-center mt-3">{{ message }}</p>

      <p class="text-center mt-3">
        Đã có tài khoản?
        <router-link :to="{ name: 'login' }">Đăng nhập</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import AuthService from "@/services/auth.service";

export default {
  data() {
    return {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      message: "",
    };
  },

  methods: {
    async register() {
      try {
        await AuthService.register({
          username: this.username,
          email: this.email,
          password: this.password,
          confirmPassword: this.confirmPassword,
        });

        alert("Đăng ký thành công. Vui lòng đăng nhập.");
        this.$router.push({ name: "login" });
      } catch (error) {
        this.message = error.response?.data?.message || "Đăng ký thất bại.";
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
