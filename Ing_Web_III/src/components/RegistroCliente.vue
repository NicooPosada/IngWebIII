<template>
  <v-container class="mt-10" max-width="500px">
    <h1 class="mb-6">Bienvenido</h1>
    <p class="mb-6">Por favor registrate para continuar con tus compras.</p>

    <v-form @submit.prevent="registrar">
      <v-text-field
        v-model="nombre"
        label="Nombre del Cliente"
        required
      ></v-text-field>

      <v-btn type="submit" color="black" block>Registrar</v-btn>
    </v-form>
  </v-container>
</template>

<script>
export default {
  name: "RegistroCliente",
  data() {
    return {
      nombre: ''
    }
  },
  methods: {
    registrar() {
      if (this.nombre.trim() === '') {
        alert("Por favor, ingrese un nombre")
        return
      }
      alert(`Cliente registrado: ${this.nombre}`)
      this.$router.push('/productos') // redirige a productos después de registrarse
    }
  }
}
</script>
