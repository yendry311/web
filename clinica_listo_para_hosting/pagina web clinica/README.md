# Clínica Salud - Página Web

Una página web profesional y completamente funcional para una clínica médica. Diseño limpio, moderno y fácil de personalizar.

## 📋 Estructura del Proyecto

```
pagina web clinica/
├── index.html              # Página principal
├── sobre-nosotros.html     # Información sobre la clínica
├── servicios.html          # Servicios ofrecidos
├── contacto.html           # Formulario de contacto
├── css/
│   └── estilos.css        # Estilos CSS
├── js/
│   └── script.js          # JavaScript interactivo
└── README.md              # Este archivo
```

## 🎨 Características

✅ **Diseño Responsivo** - Se adapta a todos los dispositivos (móvil, tablet, desktop)
✅ **Interfaz Moderna** - Colores atractivos y gradientes profesionales
✅ **Completamente Funcional** - Formularios interactivos con validación
✅ **Fácil Personalización** - Código limpio y bien organizado
✅ **SEO Friendly** - Estructura HTML semántica
✅ **Rápido** - Optimizado para velocidad de carga
✅ **Navegación Clara** - Menú intuitivo y accesible

## 📄 Páginas Incluidas

### 1. **index.html** - Página Principal
- Hero section llamativo
- Servicios destacados
- Razones para elegirnos
- Llamada a la acción
- Footer con información de contacto

### 2. **sobre-nosotros.html** - Sobre la Clínica
- Historia de la clínica
- Misión y visión
- Información del equipo
- Valores institucionales

### 3. **servicios.html** - Servicios
- 8 servicios médicos detallados
- Planes y precios
- Descripción de cada servicio

### 4. **contacto.html** - Contacto
- Información de contacto completa
- Formulario de contacto funcional
- Horarios de atención
- Mapa interactivo

## 🛠️ Cómo Personalizar

### Cambiar Información de la Clínica

1. **Nombre de la Clínica:** Busca "Clínica Salud" en todos los archivos y reemplázalo
2. **Teléfono:** Cambia "+1 234 567 8900" por tu número
3. **Email:** Reemplaza "info@clinicasalud.com"
4. **Dirección:** Actualiza la dirección en footer y contacto

### Colores Personalizados

Los colores principales están en `css/estilos.css`:
- **Color Primario:** `#667eea` (Morado/Azul)
- **Color Secundario:** `#764ba2` (Morado oscuro)
- **Color de Acción:** `#ff6b6b` (Rojo)

Para cambiar los colores:
1. Abre `css/estilos.css`
2. Usa Ctrl+H (Buscar y Reemplazar)
3. Reemplaza los códigos de color por los que desees

### Agregar/Modificar Servicios

En `servicios.html`, copia este bloque para agregar más servicios:

```html
<div class="servicio-detalle">
    <div class="icono-grande">EMOJI</div>
    <h2>Nombre del Servicio</h2>
    <p>Descripción del servicio</p>
    <p><strong>Servicios:</strong> Lista de servicios incluidos</p>
</div>
```

### Cambiar Planes de Precios

En `servicios.html`, modifica la sección de precios:

```html
<div class="plan">
    <h3>Nombre del Plan</h3>
    <p class="precio">$XXX/mes</p>
    <ul>
        <li>Beneficio 1</li>
        <li>Beneficio 2</li>
    </ul>
    <button class="btn-plan">Seleccionar Plan</button>
</div>
```

### Agregar Nuevas Páginas

1. Crea un nuevo archivo `.html` 
2. Copia la estructura de otra página
3. Modifica el contenido
4. Agrega un enlace en el menú de todas las páginas

## 📱 Dispositivos Soportados

- ✅ Smartphones (320px y superior)
- ✅ Tablets (768px)
- ✅ Computadoras de escritorio (1200px+)

## 🚀 Cómo Usar

### Opción 1: Abrir Directamente en el Navegador
1. Haz clic derecho en `index.html`
2. Selecciona "Abrir con" → tu navegador favorito
3. ¡Listo! La página está lista para explorar

### Opción 2: Usar un Servidor Local (Recomendado)
Si tienes Python instalado:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```
Luego abre: `http://localhost:8000`

Si tienes Node.js:
```bash
npx http-server
```

## 🔧 Personalización Avanzada

### Cambiar Fuentes

En `css/estilos.css`, línea 5:
```css
font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
```

Puedes usar Google Fonts: https://fonts.google.com

### Agregar Google Analytics

Agrega esto antes de `</body>` en cada página:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Conectar Formulario a Email

Para que el formulario funcione completamente, necesitarás un backend. Opciones:

1. **Formspree** (Fácil)
   - Cambiar `<form>` por `<form method="POST" action="https://formspree.io/f/TU_ID">`

2. **EmailJS** (JavaScript)
   - Servicios de terceros gratuitos

3. **PHP Backend** (Avanzado)
   - Servidor propio

## 📝 Notas Importantes

- **Seguridad:** No incluyas información sensible en el código
- **Backups:** Guarda copias de seguridad antes de hacer cambios
- **Pruebas:** Prueba en diferentes navegadores y dispositivos
- **Mobile First:** Diseñado pensando en dispositivos móviles

## 🌐 Publicar Online

Opciones gratuitas:
- **GitHub Pages** - Perfecto para proyectos estáticos
- **Netlify** - Fácil de usar, con features avanzadas
- **Vercel** - Rápido y con buena documentación

## 📞 Soporte

Para actualizar información:
1. Edita los archivos HTML directamente
2. Abre en tu navegador para ver cambios en tiempo real
3. Guarda los cambios (Ctrl+S)
4. Recarga la página (F5)

## 📄 Licencia

Este proyecto es de uso libre para propósitos comerciales y personales.

## ✨ Mejoras Futuras Sugeridas

- [ ] Agregar blog de noticias médicas
- [ ] Sistema de citas en línea
- [ ] Chat en vivo con soporte
- [ ] Integración con redes sociales
- [ ] Galería de doctores
- [ ] Testimonios de pacientes
- [ ] Versión multiidioma
- [ ] App móvil

---

**¡Tu clínica merece una página web profesional!**

Creado: Enero 2026
Última actualización: Enero 2026
