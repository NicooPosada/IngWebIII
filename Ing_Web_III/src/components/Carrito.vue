<template>
  <v-container>
    <h2>Carrito</h2>

    <v-alert v-if="items.length === 0" type="info">
      El carrito está vacío.
    </v-alert>

    <v-list v-else>
      <v-list-item
        v-for="item in items"
        :key="item.id"
      >
        <v-list-item-content>
          <v-list-item-title>
            {{ item.nombre }} (x{{ item.cantidad }})
          </v-list-item-title>
          <v-list-item-subtitle>
            {{ formatPrice(item.precio) }} c/u → 
            Subtotal: {{ formatPrice(item.subtotal) }}
          </v-list-item-subtitle>
        </v-list-item-content>

        <v-list-item-action>
          <v-btn icon color="red" @click="quitar(item.id)">
            <v-icon>mdi-minus</v-icon>
          </v-btn>
          <v-btn icon color="green" @click="agregar(item)">
            <v-icon>mdi-plus</v-icon>
          </v-btn>
        </v-list-item-action>
      </v-list-item>
    </v-list>

    <v-divider class="my-4"></v-divider>

    <h3>Total: {{ formatPrice(total) }}</h3>
  </v-container>
</template>

<script>
export default {
  name: "Carrito",
  data() {
    return {
      items: []
    }
  },
  computed: {
    total() {
      return this.items.reduce((sum, i) => sum + i.subtotal, 0)
    }
  },
  methods: {
    addToCart(producto) {
      if (!producto) return

      const item = this.items.find(i => i.id === producto.id)
      if (item) {
        item.cantidad++
        item.subtotal = item.cantidad * item.precio
      } else {
        this.items.push({
          id: producto.id,
          nombre: producto.nombre,
          precio: producto.precio,
          cantidad: 1,
          subtotal: producto.precio
        })
      }
    },
    quitar(id) {
      const item = this.items.find(i => i.id === id)
      if (item) {
        item.cantidad--
        if (item.cantidad <= 0) {
          this.items = this.items.filter(i => i.id !== id)
        } else {
          item.subtotal = item.cantidad * item.precio
        }
      }
    },
    agregar(producto) {
      this.addToCart(producto)
    },
    formatPrice(value) {
      return new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS"
      }).format(value)
    }
  }
}
</script>
