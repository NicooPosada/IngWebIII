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

  <!-- Footer -->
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
        { id: 1, nombre: 'Remera', precio: 15000, stock: 8, imagen: 'https://jc-moda.com/wp-content/uploads/2025/09/DSC3098-600x840.jpg' },
        { id: 2, nombre: 'Pantalón', precio: 25000, stock: 5, imagen: 'https://jc-moda.com/wp-content/uploads/2025/07/DSC5354-600x840.jpg' },
        { id: 3, nombre: 'Campera', precio: 40000, stock: 2, imagen: 'https://jc-moda.com/wp-content/uploads/2025/06/17.png' },
        { id: 4, nombre: 'Camisa', precio: 29000, stock: 10, imagen: 'https://jc-moda.com/wp-content/uploads/2025/09/DSC3190-600x840.jpg' },
        { id: 5, nombre: 'Cinturón', precio: 12000, stock: 0, imagen: 'https://jc-moda.com/wp-content/uploads/2025/06/1-600x849.png' },
        { id: 6, nombre: 'Bermuda', precio: 10000, stock: 6, imagen: 'https://jc-moda.com/wp-content/uploads/2025/08/DSC0101.jpg' },
        { id: 7, nombre: 'Zapatilla', precio: 60000, stock: 4, imagen: 'https://jc-moda.com/wp-content/uploads/2025/01/Art.-132219010-zapatillas-rio-base-alta-600x849.jpg' },
        { id: 8, nombre: 'Jean', precio: 39000, stock: 3, imagen: 'https://jc-moda.com/wp-content/uploads/2025/09/DSC5819-600x840.jpg' },
        { id: 9, nombre: 'Buzo', precio: 28000, stock: 7, imagen: 'https://jc-moda.com/wp-content/uploads/2025/06/31-1-600x849.png' }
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
  min-height: 100vh;
  padding-bottom: 50px;
}

footer {
  background-color: #000000;
  color: white;
  padding: 10px 0;
  width: 100%;
  text-align: center;
}
</style>
