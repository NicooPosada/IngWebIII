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

      <v-text-field
        v-model="email"
        label="Email"
        type="email"
        required
      ></v-text-field>

      <v-text-field
        v-model="password"
        type="password"
        label="Contraseña (mínimo 6 caracteres)"
        required
      ></v-text-field>

      <v-btn :disabled="!formValido" type="submit" color="black" block>
        Registrar
      </v-btn>
    </v-form>
  </v-container>
</template>

<script>
export default {
  name: "RegistroCliente",
  data() {
    return {
      nombre: '',
      email: '',
      password: ''
    }
  },
  computed: {
    formValido() {
      return (
        this.nombre.trim() !== '' &&
        this.email.includes("@") &&
        this.password.trim().length >= 6
      )
    }
  },
  methods: {
    registrar() {
      // Traer lista actual de clientes del localStorage (si existe)
      let clientes = JSON.parse(localStorage.getItem("clientes")) || []

      // Verificar si ya existe un cliente con ese email
      if (clientes.some(c => c.email === this.email)) {
        alert("El email ya está registrado")
        return
      }

      // Crear nuevo cliente
      const nuevoCliente = {
        nombre: this.nombre,
        email: this.email,
        password: this.password
      }

      // Guardar en array de clientes
      clientes.push(nuevoCliente)
      localStorage.setItem("clientes", JSON.stringify(clientes))

      // Guardar en sesión activa
      localStorage.setItem("user", JSON.stringify(nuevoCliente))

      alert(`Cliente registrado: ${this.nombre}`)
      this.$router.push('/productos')
    }
  }
}
</script>
