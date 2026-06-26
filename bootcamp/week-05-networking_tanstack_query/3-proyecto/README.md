# Mudanzas Express - App de Servicios API

> **Semana 05 — Networking y TanStack Query v5** | Dominio: Mudanzas | Entidad: Servicios

## Qué es

Aplicación móvil que consume una API REST con Axios y TanStack Query v5 para gestionar servicios de mudanza. Lista servicios desde la API, permite ver el detalle completo y crear nuevos servicios mediante un formulario. Incluye manejo de estados loading, error, empty y pull-to-refresh.

## Para qué sirve

Para que el equipo operativo pueda consultar el catálogo de servicios disponibles desde una fuente de datos remota, ver detalles específicos (tipo, precio, duración) y crear nuevos servicios de forma dinámica sin necesidad de recargar la app.

## Impacto

Digitaliza la gestión del catálogo de servicios al centralizar los datos en una API, elimina la necesidad de datos mock estáticos, mejora la experiencia con estados de carga/error controlados y permite la actualización en tiempo real mediante invalidación de caché.

---

# Proyecto Semana 05 — Networking y TanStack Query v5

## 🎯 Objetivo

Construir una app que consume una **API REST real** usando Axios y TanStack Query v5. La app mostrará una lista de ítems de tu dominio, navegará al detalle, permitirá crear nuevos ítems con un formulario básico y manejará todos los estados de la red (loading, error, vacío, pull-to-refresh).

---

## 📋 Tu Dominio Asignado

**Dominio**: Mudanzas — Servicios

Todos los aprendices implementan la misma arquitectura (Axios + TanStack Query) aplicada a su contexto único.

---

## 💡 Adaptación por Dominio

| Dominio | Endpoint sugerido | Modelo |
|---------|------------------|--------|
| Biblioteca | `/books` | `{ id, title, author, year }` |
| Farmacia | `/products` | `{ id, name, price, stock }` |
| Gimnasio | `/members` | `{ id, name, plan, joinDate }` |
| Restaurante | `/dishes` | `{ id, name, price, category }` |
| Cine | `/movies` | `{ id, title, director, duration }` |
| Hotel | `/rooms` | `{ id, number, type, pricePerNight }` |

> **API de práctica**: Usa [JSONPlaceholder](https://jsonplaceholder.typicode.com/) (`/posts` como proxy) o [MockAPI](https://mockapi.io/) para crear tu propio endpoint del dominio.

---

## ✅ Requisitos Funcionales

1. **Lista**: Pantalla `HomeScreen` con `FlatList` cargada desde la API con `useQuery`
2. **Detalle**: Navegar a `DetailScreen` mostrando todos los campos del ítem
3. **Crear**: Formulario en `CreateScreen` que envía un POST con `useMutation`
4. **Pull-to-refresh**: `FlatList` con `onRefresh={refetch}` y `refreshing={isFetching}`
5. **Loading state**: `ActivityIndicator` mientras `isLoading === true`
6. **Error state**: Mensaje + botón "Reintentar" cuando `isError === true`
7. **Empty state**: `ListEmptyComponent` cuando `data.length === 0`

---

## 🏗️ Arquitectura del Proyecto

```
starter/
├── App.tsx                       # QueryClientProvider + NavigationContainer
├── app.json
├── package.json
├── tsconfig.json
└── src/
    ├── services/
    │   └── api.ts                # Instancia Axios con baseURL
    ├── hooks/
    │   ├── useItems.ts           # useQuery para listar ítems
    │   └── useCreateItem.ts      # useMutation para crear ítems
    ├── navigation/
    │   ├── types.ts              # Tipos de navegación
    │   └── RootNavigator.tsx     # Stack con 3 pantallas
    ├── screens/
    │   ├── HomeScreen.tsx        # Lista con useQuery
    │   ├── DetailScreen.tsx      # Detalle del ítem
    │   └── CreateScreen.tsx      # Formulario de creación
    ├── types/
    │   └── index.ts              # Interfaces del dominio
    └── theme/
        └── index.ts              # COLORS, TYPOGRAPHY, SPACING
```

---

## 🛠️ Entregables

1. App funcional en simulador iOS y/o Android
2. `useQuery` consumiendo al menos un endpoint real de tu dominio
3. `useMutation` con `invalidateQueries` en `onSuccess`
4. Manejo de loading, error y empty states en `HomeScreen`
5. Pull-to-refresh funcional
6. README con descripción de tu dominio, API usada y capturas de pantalla

---

## 📊 Criterios de Evaluación

Ver [rubrica-evaluacion.md](../../rubrica-evaluacion.md)

## 🚀 Cómo ejecutar

```bash
cd starter
pnpm install
pnpm start
```
