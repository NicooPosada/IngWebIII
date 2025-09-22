<template>
  <div class="pa-4">
    <h1>Inicio</h1>
    <!-- Acá usamos el componente de clientes -->
    <RegistroCliente />
  </div>
</template>

<script>
import RegistroCliente from '@/components/RegistroCliente.vue'
export default {
  components: { RegistroCliente }
}
</script>
