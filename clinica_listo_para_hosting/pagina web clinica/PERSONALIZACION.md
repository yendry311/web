# ⚙️ GUÍA DE PERSONALIZACIÓN - CLÍNICA SALUD

## 🎨 CAMBIOS FÁCILES Y RÁPIDOS

Esta guía te ayudará a personalizar la página con cambios sencillos.

---

## 1️⃣ CAMBIAR TODA LA INFORMACIÓN DE LA CLÍNICA

### Opción A: Buscar y Reemplazar Global
1. Abre **VS Code** o tu editor
2. Presiona `Ctrl+H` (Buscar y Reemplazar)
3. Busca: `Clínica Salud`
4. Reemplaza por: `Tu Nombre de Clínica`
5. Haz clic en "Replace All"

### Información a cambiar:

```
BUSCA                          REEMPLAZA CON
─────────────────────────────────────────────
Clínica Salud         →    Tu nombre de clínica
+1 234 567 8900       →    Tu teléfono
+1 234 567 8911       →    Tu teléfono emergencias
info@clinicasalud.com →    Tu email
Calle Principal 123   →    Tu dirección
Ciudad, Estado        →    Tu ciudad, estado
```

---

## 2️⃣ PERSONALIZAR COLORES

### Colores principales en `css/estilos.css`:

| Uso | Color Actual | Dónde Cambiar |
|-----|-------------|---------------|
| Botones/Gradientes | `#667eea` | Línea 7, busca "navbar" |
| Botones Secundarios | `#764ba2` | Mismo lugar |
| Botones de Acción | `#ff6b6b` | Línea ~100 |
| Hover Acción | `#ff5252` | Línea ~100 |

### Cambiar colores:
1. Abre `css/estilos.css`
2. Presiona `Ctrl+H`
3. Busca el color (ej: `#667eea`)
4. Reemplaza con tu color

**Generador de colores:** https://colorhexa.com/

### Ejemplos de combinaciones:
```css
/* VERDE */
#667eea → #27ae60
#764ba2 → #229954

/* ROJO */
#667eea → #e74c3c
#764ba2 → #c0392b

/* AZUL */
#667eea → #3498db
#764ba2 → #2980b9

/* NARANJA */
#667eea → #e67e22
#764ba2 → #d35400
```

---

## 3️⃣ CAMBIAR SERVICIOS

### En `index.html` - Sección de Servicios Destacados:

```html
<div class="tarjeta-servicio">
    <div class="icono">💊</div>          ← CAMBIA EL EMOJI
    <h3>Medicina General</h3>            ← CAMBIA EL TÍTULO
    <p>Consultas médicas...</p>          ← CAMBIA LA DESCRIPCIÓN
</div>
```

**Emojis disponibles:**
- 💊 Medicina
- 🦷 Dentista
- 👀 Oftalmología
- 🫀 Cardiología
- 🏥 Hospital
- 💪 Fitness
- 🧬 Laboratorio
- 🚑 Ambulancia

Más emojis: https://emojipedia.org/

### En `servicios.html` - Servicios Completos:

```html
<div class="servicio-detalle">
    <div class="icono-grande">💊</div>
    <h2>Nombre del Servicio</h2>
    <p>Descripción detallada del servicio</p>
    <p><strong>Servicios:</strong> Lista de servicios específicos</p>
</div>
```

---

## 4️⃣ CAMBIAR PLANES DE PRECIOS

En `servicios.html`, busca la sección de precios:

```html
<div class="plan">
    <h3>Plan Básico</h3>           ← NOMBRE
    <p class="precio">$50/mes</p>  ← PRECIO
    <ul>
        <li>1 consulta médica al mes</li>  ← BENEFICIOS
        <li>Descuento 10% en servicios</li>
    </ul>
    <button class="btn-plan">Seleccionar Plan</button>
</div>
```

---

## 5️⃣ CAMBIAR INFORMACIÓN GENERAL

### En `sobre-nosotros.html`:
- Modifica historia, misión, visión y valores

### En `contacto.html`:
- Teléfonos
- Correos electrónicos
- Direcciones
- Horarios de atención

---

## 6️⃣ CAMBIAR FUENTES

### En `css/estilos.css`, línea ~5:
```css
font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
```

### Con Google Fonts:
1. Ve a https://fonts.google.com
2. Busca una fuente
3. Copia el código `<link>`
4. Pégalo en el `<head>` de **cada HTML**
5. Cambia el nombre en el CSS

Ejemplo:
```html
<!-- En el <head> -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
```

```css
/* En estilos.css */
font-family: 'Poppins', sans-serif;
```

---

## 7️⃣ MODIFICAR TEXTO EN JAVASCRIPT

En `js/script.js`, línea ~10:

```javascript
const CONFIG = {
    nombreClinica: 'Clínica Salud',      ← CAMBIA AQUÍ
    email: 'info@clinicasalud.com',      ← CAMBIA AQUÍ
    telefono: '+1 234 567 8900',         ← CAMBIA AQUÍ
    telefonoEmergencias: '+1 234 567 8911', ← CAMBIA AQUÍ
    ciudad: 'Ciudad',                    ← CAMBIA AQUÍ
    pais: 'País'                         ← CAMBIA AQUÍ
};
```

---

## 8️⃣ CAMBIAR HORARIOS

### En `contacto.html` y `index.html`:

Busca:
```html
<p><strong>Lunes a Viernes:</strong> 8:00 AM - 6:00 PM</p>
<p><strong>Sábado:</strong> 8:00 AM - 2:00 PM</p>
<p><strong>Domingo:</strong> Cerrado</p>
```

Reemplaza con tus horarios.

---

## 9️⃣ CAMBIAR EL MAPA

En `contacto.html`:

```html
<iframe src="https://www.google.com/maps/embed?pb=..."></iframe>
```

1. Ve a https://www.google.com/maps
2. Busca tu clínica
3. Haz clic en "Compartir"
4. Selecciona "Incrustar un mapa"
5. Copia el código `<iframe>`
6. Reemplaza el anterior

---

## 🔟 AGREGAR NUEVAS PÁGINAS

1. Crea un nuevo archivo (ejemplo: `equipo.html`)
2. Copia el contenido de cualquier página existente
3. Cambia el contenido
4. Agrega el enlace en el menú de todas las páginas

En el `<ul class="menu">`:
```html
<li><a href="equipo.html">Equipo</a></li>
```

---

## 🔧 CONECTAR FORMULARIO A EMAIL

El formulario está funcional **localmente**, pero para enviar emails necesitas:

### Opción 1: Formspree (Fácil)
1. Ve a https://formspree.io
2. Regístrate
3. Crea un formulario y obtén un ID
4. En `contacto.html`, cambia:

```html
<!-- DE: -->
<form id="formContacto">

<!-- A: -->
<form id="formContacto" method="POST" action="https://formspree.io/f/TU_ID">
```

### Opción 2: EmailJS (Sin backend)
1. Ve a https://www.emailjs.com
2. Sigue su documentación

### Opción 3: PHP Backend (Avanzado)
Necesitarás un servidor con PHP

---

## 📱 VERIFICAR EN MÓVIL

1. Abre `index.html` en tu navegador
2. Presiona `F12` (Herramientas de Desarrollador)
3. Presiona `Ctrl+Shift+M` (Modo responsivo)
4. Prueba en diferentes tamaños

---

## 🚀 PUBLICAR ONLINE (GRATIS)

### Opción 1: GitHub Pages ⭐ (Recomendado)
1. Ve a https://github.com/new
2. Crea un repositorio: `clinica-salud`
3. Sube tus archivos
4. Ve a Settings → Pages
5. Selecciona "Deploy from a branch"
6. Tu sitio estará en: `https://tuusuario.github.io/clinica-salud`

### Opción 2: Netlify
1. Ve a https://www.netlify.com
2. Arrastra y suelta tu carpeta
3. ¡Listo! Te da un URL público

### Opción 3: Vercel
1. Ve a https://vercel.com
2. Conecta tu GitHub
3. Selecciona tu repositorio
4. ¡Automático!

---

## ✅ CHECKLIST FINAL

Antes de publicar:

- [ ] Cambié nombre de la clínica
- [ ] Actualicé teléfonos
- [ ] Actualicé email
- [ ] Cambié dirección
- [ ] Actualicé servicios
- [ ] Cambié precios
- [ ] Actualicé horarios
- [ ] Cambié colores
- [ ] Probé en móvil
- [ ] Los enlaces funcionan
- [ ] El formulario funciona
- [ ] Cambié "Sobre Nosotros"
- [ ] Cambié información de contacto

---

## 🆘 PROBLEMAS COMUNES

### P: Los cambios no aparecen
**R:** 
1. Guarda el archivo (Ctrl+S)
2. Recarga la página (F5)
3. Limpia caché (Ctrl+Shift+Supr)

### P: Se ve mal en móvil
**R:** Presiona F12 en Chrome, ve a "Toggle device toolbar" (Ctrl+Shift+M)

### P: El formulario no envía
**R:** Usa Formspree.io (ver paso anterior)

### P: Emojis no aparecen
**R:** Algunos navegadores antiguos no los soportan, reemplaza con iconos Font Awesome

---

## 💡 TIPS

1. **Backup:** Antes de cambios grandes, copia toda la carpeta
2. **Test:** Prueba en Chrome, Firefox, Safari y Edge
3. **Mobile First:** Siempre prueba en móvil
4. **SEO:** Cambia el `<title>` en cada página
5. **Copyright:** Actualiza el año en el footer

---

## 📞 CAMBIOS AVANZADOS

Para cambios más complejos, edita:
- `css/variables.css` - Variables globales
- `js/script.js` - Funcionalidad

Cada sección está comentada para facilitar edición.

---

**¡Tu clínica ya tiene una página profesional!**

Ahora solo personaliza y ¡lánzala! 🚀

Última actualización: Enero 2026
