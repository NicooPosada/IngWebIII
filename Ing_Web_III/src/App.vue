<template>
  <v-app>
    <v-app-bar app color="black" dark>
      <v-toolbar-title>Tienda Vue</v-toolbar-title>
      <v-spacer></v-spacer>

      <v-btn to="/productos" text>Productos</v-btn>
      <v-btn to="/clientes" text>Clientes</v-btn>

      <!-- Si hay usuario logueado -->
      <template v-if="usuario">
        <span class="mr-4">{{ usuario.email }}</span>
        <v-btn text @click="logout">Salir</v-btn>
      </template>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script>
export default {
  name: "App",
  data() {
    return {
      usuario: null
    }
  },
  mounted() {
    this.usuario = JSON.parse(localStorage.getItem("user"))
  },
  methods: {
    logout() {
      localStorage.removeItem("user")
      this.usuario = null
      this.$router.push("/")
    }
  }
}
</script>

<style scoped>
.v-btn--active {
  background-color: rgba(255, 255, 255, 0.2);
  font-weight: bold;
}
</style>
