import { createRouter, createWebHistory } from 'vue-router'

import Productos from '../views/Productos.vue'
import Clientes from '../views/Clientes.vue'
import DetalleProducto from '../views/DetalleProducto.vue'
import Login from '../components/Login.vue'

const routes = [
  {
    path: '/',
    name: 'login',
    component: Login
  },
  {
    path: '/productos',
    name: 'productos',
    component: Productos
  },
  {
    path: '/clientes',
    name: 'clientes',
    component: Clientes
  },
  {
    path: '/productos/:id',
    name: 'detalle-producto',
    component: DetalleProducto
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router




