// src/stores/clientes.js
import { defineStore } from 'pinia'

const STORAGE_CLIENTES = 'tp_clientes'
const STORAGE_USER = 'tp_usuario_activo'

function loadClientes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_CLIENTES) || '[]')
  } catch {
    return []
  }
}
function saveClientes(arr) {
  localStorage.setItem(STORAGE_CLIENTES, JSON.stringify(arr))
}
function loadUsuario() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_USER) || 'null')
  } catch {
    return null
  }
}

export const useClientesStore = defineStore('clientes', {
  state: () => ({
    clientes: loadClientes(),        // array { name, email, password }
    usuarioActivo: loadUsuario()    // objeto { name, email } o null
  }),
  getters: {
    isAuthenticated: (state) => !!state.usuarioActivo,
    clientesCount: (state) => state.clientes.length,
    findByEmail: (state) => (email) => state.clientes.find(c => c.email === email)
  },
  actions: {
    registrarCliente({ name, email, password }) {
      // validaciones básicas
      if (!name || !email || !password) {
        throw new Error('Todos los campos son requeridos.')
      }
      if (!/^\S+@\S+\.\S+$/.test(email)) {
        throw new Error('Formato de email inválido.')
      }
      if (password.length < 6) {
        throw new Error('La contraseña debe tener al menos 6 caracteres.')
      }
      const exists = this.clientes.find(c => c.email === email)
      if (exists) {
        throw new Error('Ya existe un cliente con ese email.')
      }
      const nuevo = { name, email, password } // mock: contraseña en claro (NO EN PRODUCCIÓN)
      this.clientes.push(nuevo)
      saveClientes(this.clientes)
      return nuevo
    },

    login(email, password) {
      if (!email || !password) {
        throw new Error('Email y contraseña son requeridos.')
      }
      const cliente = this.clientes.find(c => c.email === email && c.password === password)
      if (!cliente) {
        throw new Error('Credenciales inválidas.')
      }
      // guardar usuario activo sin contraseña
      this.usuarioActivo = { name: cliente.name, email: cliente.email }
      localStorage.setItem(STORAGE_USER, JSON.stringify(this.usuarioActivo))
      return this.usuarioActivo
    },

    logout() {
      this.usuarioActivo = null
      localStorage.removeItem(STORAGE_USER)
    },

    obtenerClientes() {
      // devuelve copia (no exponer referencias directas)
      return this.clientes.map(({ name, email }) => ({ name, email }))
    },

    eliminarCliente(email) {
      this.clientes = this.clientes.filter(c => c.email !== email)
      saveClientes(this.clientes)
      // si se eliminó al usuario activo, logout
      if (this.usuarioActivo && this.usuarioActivo.email === email) {
        this.logout()
      }
    }
  }
})
