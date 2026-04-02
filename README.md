# Fiorani Nissan - CRM de Ventas

**Dashboard de ventas automotriz con asistente de IA y pipeline conectado a n8n**

---

## Que es

CRM de ventas para la concesionaria Fiorani Nissan. Gestiona el pipeline de leads desde el primer contacto hasta la venta, con un asistente de IA que genera mensajes de seguimiento personalizados y un calendario de eventos (test drives, entregas, reuniones).

## Funcionalidades

### Dashboard
- 4 KPIs: ventas mensuales, leads activos, tasa de cierre, revenue estimado
- Lista de tareas urgentes con deadlines

### Asistente de IA
- Cola de mensajes con leads que necesitan seguimiento
- IA genera borradores de mensajes personalizados por lead
- El vendedor puede editar, enviar o descartar cada borrador
- Conexion via webhook a n8n para envio

### Pipeline Kanban
- 5 etapas: Nuevo Prospecto > Contactado > Test Drive > Negociacion > Vendido
- Datos en vivo desde n8n (`/webhook-test/leads`)
- Filtro automatico: ultimos 90 dias o etapas avanzadas

### Calendario
- Vista mensual completa con navegacion
- Panel lateral de eventos por dia
- Tipos: test drives, entregas de vehiculos, reuniones de equipo

## Stack Tecnologico

| Capa | Tecnologia |
|------|-----------|
| Frontend | React 19, Vite, JavaScript |
| Styling | Tailwind CSS 3 |
| Routing | React Router DOM 7 |
| Icons | Lucide React |
| Fechas | date-fns (locale ES) |
| Backend | n8n (webhooks) |

## Arquitectura

```
[n8n Workflows] --> [Webhooks] --> [React Frontend]
                                   (Dashboard / IA Assistant / Pipeline / Calendar)
```

---

Desarrollado por [Marcos Acosta](https://www.loomia.ar) | LOOM.IA
