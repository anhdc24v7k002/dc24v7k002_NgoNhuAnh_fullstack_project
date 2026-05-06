<template>
  <nav class="navbar navbar-expand navbar-dark bg-dark">
    <router-link :to="{ name: 'contactbook' }" class="navbar-brand">
      Ứng dụng Quản lý danh bạ
    </router-link>

    <div class="mr-auto navbar-nav">
      <li class="nav-item">
        <router-link :to="{ name: 'contactbook' }" class="nav-link">
          Danh bạ <i class="fas fa-address-book"></i>
        </router-link>
      </li>
    </div>

    <button
      v-if="isLoggedIn"
      class="btn btn-sm btn-outline-light"
      @click="logout"
    >
      Đăng xuất
    </button>
  </nav>
</template>

<script>
import AuthService from "@/services/auth.service";

export default {
  computed: {
    isLoggedIn() {
      return AuthService.isLoggedIn();
    },
  },

  methods: {
    logout() {
      AuthService.logout();
      this.$router.push({ name: "login" });
    },
  },
};
</script>
