<template>
  <v-container class="main-container">
    <v-row>
      <!-- Columna productos -->
      <v-col cols="12" md="8">
        <h1 class="mb-4">Productos</h1>
        <ListaProductos :productos="productos" @add-to-cart="agregarCarrito" />
      </v-col>

      <!-- Columna carrito -->
      <v-col cols="12" md="4">
        <Carrito :productos="productos" ref="carrito" />
      </v-col>
    </v-row>
  </v-container>

  <!-- Footer fuera de v-container para asegurarse de que ocupe todo el ancho -->
  <v-footer class="footer">
    <v-row class="justify-center" style="width: 100%; margin: 0;">
      <v-col class="text-center" cols="12">
        <span>© 2025 Tienda Vue - Todos los derechos reservados</span>
      </v-col>
    </v-row>
  </v-footer>
</template>

<script>
import ListaProductos from '../components/ListaProductos.vue'
import Carrito from '../components/Carrito.vue'

export default {
  name: 'Productos',
  components: { ListaProductos, Carrito },
  data() {
    return {
      productos: [
        { id: 1, nombre: 'Remera', precio: 15000 },
        { id: 2, nombre: 'Pantalón', precio: 25000 },
        { id: 3, nombre: 'Campera', precio: 40000 },
        { id: 4, nombre: 'Camisa', precio: 29000 },
        { id: 5, nombre: 'Gorra', precio: 12000 },
        { id: 6, nombre: 'Short', precio: 10000 },
        { id: 7, nombre: 'Zapatilla', precio: 60000 },
        { id: 8, nombre: 'Jean', precio: 39000 },
        { id: 9, nombre: 'Buzo', precio: 28000 }
      ]
    }
  },
  methods: {
    agregarCarrito(producto) {
      this.$refs.carrito.agregar(producto)
    }
  }
}
</script>

<style scoped>
.main-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh; /* Hace que la página ocupe toda la altura de la ventana */
  padding-bottom: 50px; /* Agrega un poco de espacio en la parte inferior */
}

footer {
  background-color: #000000;
  color: white;
  padding: 10px 0;
  width: 100%; /* Asegura que ocupe todo el ancho */
  position: relative;
  bottom: 0;
  text-align: center;
}
</style>
