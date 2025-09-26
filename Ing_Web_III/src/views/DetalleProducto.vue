<template>
  <div class="pa-4">
    <h1>Detalle del producto</h1>

    <div v-if="producto">
      <v-card class="pa-4 producto-detalle" outlined>
        <v-img
          :src="producto.imagen"
          height="300"
          class="mb-3"
          cover
        ></v-img>

        <h2>{{ producto.nombre }}</h2>
        <p><b>Precio:</b> {{ formatPrice(producto.precio) }}</p>
        <p><b>Stock:</b> {{ producto.stock }}</p>

        <v-btn
          color="success"
          class="mr-2"
          :disabled="producto.stock === 0"
          @click="$emit('add-to-cart', producto)"
        >
          Agregar al carrito
        </v-btn>
      </v-card>
    </div>

    <v-alert v-else type="error" class="mt-3">
      Producto no encontrado
    </v-alert>

    <v-btn color="primary" class="mt-3" @click="$router.push('/productos')">
      <v-icon left>mdi-arrow-left</v-icon>
      Volver a productos
    </v-btn>
  </div>
</template>

<script>
export default {
  name: "DetalleProducto",
  props: ["id"],
  data() {
    return {
      productos: [
        { id: 1, nombre: "Remera", precio: 15000, stock: 8, imagen: "https://via.placeholder.com/400x400?text=Remera" },
        { id: 2, nombre: "Pantalón", precio: 25000, stock: 5, imagen: "https://via.placeholder.com/400x400?text=Pantalon" },
        { id: 3, nombre: "Campera", precio: 40000, stock: 2, imagen: "https://via.placeholder.com/400x400?text=Campera" }
      ]
    }
  },
  computed: {
    producto() {
      return this.productos.find(p => p.id === parseInt(this.id))
    }
  },
  methods: {
    formatPrice(value) {
      return new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS"
      }).format(value)
    }
  }
}
</script>

<style scoped>
.producto-detalle {
  max-width: 500px;
  margin: auto;
}
</style>
