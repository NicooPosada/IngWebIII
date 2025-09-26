<template>
  <v-container>
    <!-- Buscador -->
    <v-text-field
      v-model="busqueda"
      label="Buscar producto"
      outlined
      clearable
      class="mb-4"
    ></v-text-field>

    <!-- Alert si no hay resultados -->
    <v-alert
      v-if="productosFiltrados.length === 0"
      type="warning"
      class="mb-4"
    >
      No se encontraron productos.
    </v-alert>

    <!-- Grilla de productos -->
    <v-row>
      <v-col
        v-for="p in productosFiltrados"
        :key="p.id"
        cols="12" sm="6" md="4"
      >
        <v-card outlined class="pa-3 producto-card">
          <v-img
            :src="p.imagen"
            height="180"
            class="mb-3"
            cover
          ></v-img>

          <h3>{{ p.nombre }}</h3>
          <p><b>Precio:</b> {{ formatPrice(p.precio) }}</p>
          <p>
            <b>Stock:</b>
            <span :class="{ 'text-red': p.stock === 0 }">
              {{ p.stock }}
            </span>
          </p>

          <v-btn
            :to="`/productos/${p.id}`"
            color="primary"
            class="mr-2"
          >
            Ver
          </v-btn>

          <v-btn
            color="success"
            :disabled="p.stock === 0"
            @click="$emit('add-to-cart', p)"
          >
            Agregar
          </v-btn>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: "ListaProductos",
  props: {
    productos: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      busqueda: ""
    }
  },
  computed: {
    productosFiltrados() {
      return this.productos.filter(p =>
        p.nombre.toLowerCase().includes(this.busqueda.toLowerCase())
      )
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
.producto-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.producto-card:hover {
  transform: scale(1.02);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}
</style>
