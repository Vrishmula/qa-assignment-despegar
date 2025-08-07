# Casos de Prueba para la Funcionalidad de Búsqueda de Vuelos en Despegar

## Lista Optimizada de Casos de Prueba

1. Búsqueda básica ida/vuelta - Fechas válidas
2. Búsqueda solo ida - Aeropuertos principales
3. Multidestino - 3 ciudades diferentes
4. Límites de pasajeros - Máximo (8 pasajeros máximo, mínimo 1 adulto)
5. Clases combinadas - Económica + Ejecutiva en diferentes tramos
6. Filtro crítico "0 escalas" - Validar exclusividad  
7. Ordenamiento por duración total - Resultados consistentes
8. Búsqueda flexible ±2 días - Comparación de precios
9. Aeropuertos secundarios - EZE vs AEP en Buenos Aires
10. Responsive en móvil - Selectores de fecha en pantallas pequeñas
11. Visualización de precios - Inclusión de tasas e impuestos
12. Busqueda por nombre de aeropuerto - Validar resultados


## Caso de Prueba Detallado: CP-001

### Búsqueda ida/vuelta con aeropuertos secundarios

Descripción:  
Validar resultados al usar aeropuertos secundarios en búsqueda básica

Precondiciones:

Entorno y Acceso:
- URL: Producción (www.despegar.com.ar)
- Acceso: Usuario no autenticado (sin iniciar sesión)

Configuración del Navegador:
- Navegador: Chrome 138.0.7204.184
- Cookies: Aceptadas
- Cache: Limpia (primera ejecución)

Sistema y Hardware:
- Sistema Operativo: Windows 11 Pro 
- Resolución: 1920x1080 px
- Conexión: WiFI 5 GHz

Geolocalización:
- Ubicación: Argentina
- Permisos: Aceptados



Datos de Prueba:

| Parámetro | Valor | Observaciones |

| Origen | Buenos Aires (BUE) | Todos los aeropuertos (incluye EZE y AEP) |
| Destino | Madrid (MAD) | Todos los aeropuertos |
| Fecha Ida | Día 15 del próximo mes | Fecha futura válida |
| Fecha Regreso | Día 22 del próximo mes | 7 días después de ida |
| Pasajeros | 1 adulto, 1 niño | Niño: 5 años |
| Clase | Económica | Estándar para todos los tramos |

Pasos:

1. Acceder al sitio: Navegar a www.despegar.com.ar
2. Seleccionar tipo de búsqueda: Clic en "Vuelos" → "Ida y vuelta"
3. Configurar origen: 
   • Escribir "Buenos Aires"
   • Seleccionar "Todos los aeropuertos"
4. Configurar destino: 
   • Escribir "Madrid"
   • Seleccionar "Todos los aeropuertos"
5. Seleccionar fechas: 
   • Ida: día 15 del próximo mes
   • Vuelta: día 22 del próximo mes
6. Configurar pasajeros: 
   • Abrir selector de pasajeros
   • Configurar: 1 adulto + 1 niño (5 años)
7. Iniciar búsqueda: Clic en botón "Buscar"

Criterios de Aceptación:

1. Rendimiento: Página de resultados 
2. Precisión de resultados: Todos los vuelos corresponden a ruta BUE-MAD (incluye aeropuertos secundarios) (Obligatorio)
3. Completitud de información: Cada resultado debe mostrar: (Obligatorio)
   • Aerolínea (nombre/logo visible)
   • Horarios (formato 24h)
   • Duración y escalas (si aplica)
   • Precio final (ARS, impuestos incluidos)
4. Funcionalidad de filtros: Panel de filtros laterales visible y funcional (Obligatorio)
5. Opciones de ordenamiento: Selector de ordenamiento disponible y funcional (Obligatorio)
6. Aeropuertos secundarios: Resultados incluyen vuelos desde/hacia EZE y AEP (Obligatorio)
7. Información de equipaje: Cada resultado muestra política de equipaje aplicable (Deseable)

Clasificación:
- Prioridad: Alta
- Complejidad: Media
- Tipo: Funcional / Usabilidad

## Reporte de Bug: Filtro "0 escalas"

### Información General

ID: BUG-001  
Producto: Despegar.com  
Módulo: Búsqueda de Vuelos - Filtros  
Severidad:  Media (Funcionalidad afectada pero no bloqueante)  
Prioridad:  Alta (Impacta experiencia de usuario)  
Frecuencia: 30% de búsquedas (consistente en rutas internacionales)

### Ambiente

- URL: `https://www.despegar.com.ar/vuelos/`
- Navegador: Chrome 120.0.6099.130
- Sistema Operativo: Windows 11
- Dispositivo: Desktop
- Conexión: Banda ancha
- Usuario: No logueado

### Pasos para Reproducir

1. Realizar búsqueda: Buenos Aires (BUE) → Madrid (MAD)
2. Fechas: 30 días desde hoy (ida) / 37 días desde hoy (vuelta)
3. Pasajeros: 1 adulto, clase económica
4. En resultados, aplicar filtro "Sin escalas"
5. Observar resultados mostrados

### Comportamiento Actual

- Vuelos con 1 escala aparecen en resultados  
- Ejemplo: Vuelo IB6125 de Iberia muestra "1 escala en París"  
- Contador incluye vuelos con escalas

### Comportamiento Esperado

- Exclusivamente vuelos directos (0 escalas)  
- Contador preciso de vuelos disponibles  
- Mensaje claro si no hay opciones directas

### Evidencia
// adjuntar captura del filtro activado y del resultado que aparece aun con filtro activado 

### Información Adicional

- Reproducible en diferentes navegadores

## Validación de Campo Fecha de Nacimiento

### Estrategia de Validación

Estrategias de validación para campo fecha de nacimiento:

1. Validaciones de formato:
   - Formato DD/MM/YYYY
   - Separadores correctos (/, -)
   - Solo números en día, mes, año

2. Validaciones de rango:
   - Edad mínima (ej: 0 años)
   - Edad máxima (ej: 100 años)
   - Fecha no futura
   - Años válidos (ej: 1925-2025)

3. Validaciones de coherencia:
   - Días válidos por mes (28/29/30/31)
   - Años bisiestos para febrero
   - Meses válidos (1-12)

4. Casos de prueba específicos:
   - 29/02/2024 (año bisiesto) 
   - 29/02/2023 (año no bisiesto) 
   - 31/04/1990 (abril no tiene 31 días) 
   - 01/01/2030 (fecha futura) 
   - abc/def/ghij (caracteres inválidos) 

5. Validaciones de usabilidad:
   - Mensajes de error claros
   - Autocompletar con ceros (ej: 1/1/90 → 01/01/1990)

### Recomendaciones

- Considerar contexto local (formato de fecha regional)
- Añadir tooltip con ejemplo válido


