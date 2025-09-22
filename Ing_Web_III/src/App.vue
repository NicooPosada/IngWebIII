<template>
  <v-app>
    <v-app-bar app color= "black" dark>
      <v-toolbar-title>Tienda Vue</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn to="/" text>Inicio</v-btn>
      <v-btn to="/productos" text>Productos</v-btn>
      <v-btn to="/clientes" text>Clientes</v-btn>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>


<script>
export default {
  name: "App"
}
</script>


<style scoped>
.v-btn--active {
  background-color: rgba(255, 255, 255, 0.2);
  font-weight: bold;
}
</style>


