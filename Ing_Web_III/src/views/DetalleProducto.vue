<template>
  <div class="pa-4">
    <h1>Detalle del producto</h1>

    <div v-if="producto">
      <v-card class="pa-4" outlined>
        <h2>{{ producto.nombre }}</h2>
        <p><b>Precio:</b> ${{ producto.precio }}</p>
        <p><b>Stock:</b> {{ producto.stock }}</p>
      </v-card>
    </div>

    <v-alert v-else type="error" class="mt-3">
      Producto no encontrado
    </v-alert>

    <v-btn color="primary" class="mt-3" @click="$router.push('/productos')">
      ← Volver a productos
    </v-btn>
  </div>
</template>

<script>
export default {
  name: "DetalleProducto",
  props: ["id"], // viene de la ruta
  data() {
    return {
      productos: [
        { id: 1, nombre: "Camisa", precio: 2500, stock: 3 },
        { id: 2, nombre: "Pantalón", precio: 4000, stock: 0 },
        { id: 3, nombre: "Zapatillas", precio: 8000, stock: 5 },
      ]
    }
  },
  computed: {
    producto() {
      return this.productos.find(p => p.id === parseInt(this.id))
    }
  }
}
</script>
