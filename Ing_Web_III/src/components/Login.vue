<template>
  <v-parallax
    src="https://www.elfinancierocr.com/resizer/v2/OPQDRM7RLRBNDFRT5CKOHJR5R4.jpg?smart=true&auth=c3a3d8d00f53cc2b8a5625b98c6a7cd8c4dd788182e0a411eaa7a89a1ef14f26&width=1440&height=960"
    height="100vh"
  >
    <v-container class="fill-height d-flex justify-center align-center">
      <v-card elevation="10" class="pa-6" max-width="400">
        <v-card-title class="text-h5 text-center">Bienvenido</v-card-title>
        <v-card-subtitle class="text-center mb-4">
          Inicia sesión para continuar
        </v-card-subtitle>

        <v-form @submit.prevent="login">
          <v-text-field
            v-model="usuario"
            label="Usuario (email)"
            prepend-inner-icon="mdi-account"
            outlined
            dense
            required
          ></v-text-field>

          <v-text-field
            v-model="password"
            label="Contraseña"
            type="password"
            prepend-inner-icon="mdi-lock"
            outlined
            dense
            required
          ></v-text-field>

          <v-btn :disabled="!formValido" type="submit" color="black" block class="mt-4">
            Ingresar
          </v-btn>
        </v-form>
      </v-card>
    </v-container>
  </v-parallax>
</template>

<script>
export default {
  name: "Login",
  data() {
    return {
      usuario: "",
      password: ""
    };
  },
  computed: {
    formValido() {
      return (
        this.usuario.includes("@") &&
        this.password.trim().length >= 6
      );
    }
  },
  methods: {
    login() {
      if (!this.formValido) {
        alert("Complete los campos correctamente");
        return;
      }

      const user = {
        email: this.usuario,
        nombre: this.usuario.split("@")[0]
      };

      // Persistencia de sesión
      localStorage.setItem("user", JSON.stringify(user));

      alert(`Bienvenido, ${this.usuario}`);
      this.$router.push("/productos");
    }
  }
};
</script>
