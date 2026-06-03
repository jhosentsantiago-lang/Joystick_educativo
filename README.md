# 🎮 CONTROL EDUCATIVO INTERACTIVO

## 📌 Descripción General

Sistema educativo interactivo con control estilo Xbox que permite a los usuarios navegar por 4 temas principales y jugar juegos educativos basados en contenido multimedia.

**Versión:** 1.0  
**Personas:** 4  
**Temas:** 4 principales  
**Juegos:** 8 por tema (1 general + 4 específicos × 2 = 8 totales)

---

## 🎯 Características Principales

### Control Estilo Xbox
- **Cruceta izquierda** - Navegación
- **Botones A, B, X, Y** - Selección y respuestas
- **Botones L1/L2/R1/R2** - Funciones especiales
- **START** - Iniciar/Parar sistema
- **MENU** - Volver a lectura

### Máquina de Estados
1. **BLOQUEADO** - Solo START responde
2. **LECTURA** - Ver contenido del tema
3. **JUEGO GENERAL** - Juego del tema completo
4. **JUEGO ESPECÍFICO** - Juego de categoría (A/B/X/Y)

### Temas
1. **Trilogía Funcional** - Fundamentos de programación
2. **Navegación** - Técnicas de navegación web
3. **Administración de Medios** - Gestión de recursos
4. **Interactividad** - Experiencias interactivas

---

## 📁 Estructura de Carpetas

```
Control/
├── index.html                 # Página principal
├── script.js                  # Lógica del sistema
├── style.css                  # Estilos del control
├── README.md                  # Este archivo
├── PLANTILLA_PERSONA_2.md    # Instrucciones P2
├── PLANTILLA_PERSONA_3.md    # Instrucciones P3
├── PLANTILLA_PERSONA_4.md    # Instrucciones P4
└── temas/                     # Carpeta de temas (estructura futura)
    ├── trilogia_funcional/
    │   ├── caracteristicas/
    │   ├── definiciones/
    │   ├── tipos/
    │   └── protocolos/
    ├── navegacion/
    ├── administracion_medios/
    └── interactividad/
```

---

## 🎮 INSTRUCCIONES DE USO

### Paso 1: Inicio
1. Abre `index.html` en tu navegador
2. Verás la pantalla principal con el control abajo

### Paso 2: Presiona START
- Desbloquea el sistema
- Ingresa al estado LECTURA
- Ves los 4 temas disponibles

### Paso 3: Navega Temas (L1)
- **L1** - Cambia al siguiente tema
- Los temas rotan: Trilogía → Navegación → Admin → Interactividad → Trilogía

### Paso 4: Selecciona Tipo (R1)
- **R1** - Cambia entre A/B/X/Y
  - **A** - Características
  - **B** - Definiciones
  - **X** - Tipos
  - **Y** - Protocolos

### Paso 5: Juega
- **L2** - Inicia juego GENERAL del tema
- **R2** - Inicia juego ESPECÍFICO del tipo seleccionado
- **A/B/X/Y** - Responde preguntas
- **MENU** - Vuelve a lectura

---

## 📝 PARA CADA PERSONA

### Persona 1 (Sistema Principal) ✅ COMPLETADO
- ✅ Control Xbox diseñado
- ✅ Pantalla y visualización
- ✅ Máquina de estados
- ✅ Navegación L1/R1/L2/R2
- ✅ Plantillas listas

### Persona 2 (Trilogía Funcional + Navegación)
📄 Ver: `PLANTILLA_PERSONA_2.md`

**Tareas:**
1. Trilogía Funcional → Definiciones (Botón B)
   - Agregar 3+ preguntas
2. Navegación (Tema completo)
   - Juego general: 3+ preguntas
   - Características: 3+ preguntas
   - Definiciones: 3+ preguntas
   - Tipos: 3+ preguntas
   - Protocolos: 3+ preguntas
   - **Total: 15+ preguntas**

### Persona 3 (Trilogía Funcional + Administración)
📄 Ver: `PLANTILLA_PERSONA_3.md`

**Tareas:**
1. Trilogía Funcional → Características (Botón A)
   - Agregar 3+ preguntas
2. Administración de Medios (Tema completo)
   - Juego general: 3+ preguntas
   - Características: 3+ preguntas
   - Definiciones: 3+ preguntas
   - Tipos: 3+ preguntas
   - Protocolos: 3+ preguntas
   - **Total: 15+ preguntas**

### Persona 4 (Trilogía Funcional + Interactividad)
📄 Ver: `PLANTILLA_PERSONA_4.md`

**Tareas:**
1. Trilogía Funcional → Tipos y Protocolos (Botones X, Y)
   - Agregar 3+ preguntas cada uno (6+ total)
2. Interactividad (Tema completo)
   - Juego general: 3+ preguntas
   - Características: 3+ preguntas
   - Definiciones: 3+ preguntas
   - Tipos: 3+ preguntas
   - Protocolos: 3+ preguntas
   - **Total: 15+ preguntas**

---

## 🔧 CÓMO EDITAR CONTENIDO

Todos los contenidos están en **`script.js`** en el objeto `TEMAS`.

### Estructura de una Pregunta

```javascript
{
    pregunta: "¿Cuál es la pregunta?",
    opciones: {
        a: "Primera opción",
        b: "Segunda opción",
        x: "Tercera opción",
        y: "Cuarta opción"
    },
    respuesta_correcta: "a"  // Debe ser 'a', 'b', 'x' o 'y'
}
```

### Dónde Agregar Preguntas

**Juego General:**
```javascript
TEMAS.navegacion.juego_general.preguntas = [...]
```

**Juego Específico:**
```javascript
TEMAS.navegacion.juegos_especificos.a.preguntas = [...]  // Características
TEMAS.navegacion.juegos_especificos.b.preguntas = [...]  // Definiciones
TEMAS.navegacion.juegos_especificos.x.preguntas = [...]  // Tipos
TEMAS.navegacion.juegos_especificos.y.preguntas = [...]  // Protocolos
```

---

## 🎨 PERSONALIZACIÓN

### Cambiar Colores del Control

Edita en `style.css`:

```css
/* Botón A (Verde) */
.boton.a { background: #00a651; }

/* Botón B (Rojo) */
.boton.b { background: #e71c3c; }

/* Botón X (Azul) */
.boton.x { background: #3457dc; }

/* Botón Y (Amarillo) */
.boton.y { background: #ffc220; }
```

### Cambiar Tema del Fondo

```css
body {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    /* Cambia estos colores */
}
```

---

## ✅ LISTA DE VERIFICACIÓN

- [ ] Persona 1: Sistema y control funcionando
- [ ] Persona 2: Contenido Trilogía (B) y Navegación (4 cat + general)
- [ ] Persona 3: Contenido Trilogía (A) y Administración (4 cat + general)
- [ ] Persona 4: Contenido Trilogía (X, Y) e Interactividad (4 cat + general)
- [ ] Todas las preguntas tienen respuesta correcta
- [ ] El control responde a todos los botones
- [ ] Los juegos general y específicos funcionan
- [ ] Probado en navegador

---

## 🚀 CÓMO PROBAR

1. Abre `index.html` en navegador (Chrome, Firefox, Edge, Safari)
2. Presiona **START** en el control
3. Usa **L1** para cambiar temas
4. Usa **R1** para cambiar tipos
5. Presiona **L2** para juego general
6. Presiona **R2** para juego específico
7. Responde con **A/B/X/Y**

---

## 📞 SOPORTE TÉCNICO

### El control no funciona
- Verifica que el navegador tenga JavaScript habilitado
- Abre la consola del navegador (F12) para ver errores
- Recarga la página (Ctrl+R)

### Las preguntas no aparecen
- Verifica el formato de la pregunta en `script.js`
- Asegúrate de que `respuesta_correcta` sea 'a', 'b', 'x' o 'y'
- Recarga la página

### Quiero agregar más temas
- Copia la estructura de un tema existente en `TEMAS`
- Asegúrate de que esté en minúsculas sin espacios
- Actualiza los botones L1 para incluir el nuevo tema

---

## 📋 RESUMEN FINAL

| Elemento | Cantidad |
|----------|----------|
| Temas | 4 |
| Juegos por tema | 5 (1 general + 4 específicos) |
| Total juegos | 20 |
| Botones de control | 11 |
| Estados del sistema | 4 |
| Máx preguntas esperadas | 60+ |

---

## 👥 CRÉDITOS

- **Persona 1:** Sistema y Control
- **Persona 2:** Trilogía Funcional (B) + Navegación
- **Persona 3:** Trilogía Funcional (A) + Administración
- **Persona 4:** Trilogía Funcional (X,Y) + Interactividad

---

**Última actualización:** Mayo 29, 2026  
**Estado:** En producción ✅
