# 📧 CONFIGURACIÓN DEL ENVÍO DE FORMULARIO POR EMAIL

## ¿Qué se ha hecho?

Se ha configurado tu formulario de contacto para que envíe los mensajes por correo electrónico usando PHP. Aquí está el resumen:

### 📁 Archivos creados/modificados:

1. **enviar-formulario.php** (NUEVO)
   - Script PHP que procesa el formulario
   - Valida los datos
   - Envía el email a la clínica
   - Envía email de confirmación al usuario

2. **contacto.html** (MODIFICADO)
   - Agregado `method="POST"` al formulario
   - Agregado `action="enviar-formulario.php"` al formulario

3. **js/script.js** (MODIFICADO)
   - Ahora envía el formulario por AJAX en lugar de simularlo
   - Mejor manejo de errores y estados de carga

---

## ⚙️ IMPORTANTE: CONFIGURACIÓN NECESARIA

### Paso 1: Configurar el email destino

Abre el archivo `enviar-formulario.php` y busca esta línea:

```php
$emailDestino = 'info@fundacosixxi.com';
```

**Reemplázala con el email donde quieres recibir los mensajes:**

```php
$emailDestino = 'tu-email@tudominio.com';
```

---

### Paso 2: Validar que tu servidor tenga PHP configurado

Para que funcione, necesitas:

✅ **PHP 7.0 o superior**
✅ **Función mail() habilitada en PHP**
✅ **Un servidor web (Apache, Nginx, etc.)**

---

### Paso 3: Prueba local (si usas XAMPP, WAMP, etc.)

1. Coloca esta carpeta en la carpeta `htdocs` (XAMPP) o `www` (WAMP)
2. Abre `http://localhost/pagina-web-clinica/contacto.html`
3. Completa el formulario y envía
4. Revisa tu email configurado

---

## 🔧 ¿Cómo funciona el sistema?

### Flujo del formulario:

```
1. Usuario llena el formulario en contacto.html
   ↓
2. Hace clic en "Enviar Mensaje"
   ↓
3. JavaScript valida los datos
   ↓
4. Se envía por AJAX a enviar-formulario.php
   ↓
5. PHP valida nuevamente los datos
   ↓
6. PHP envía 2 emails:
   - Email a tu clínica (con todos los detalles)
   - Email de confirmación al usuario
   ↓
7. Respuesta JSON al navegador
   ↓
8. Se muestra mensaje de éxito al usuario
```

---

## 📧 ¿Qué incluye cada email?

### Email para la clínica (info@fundacosixxi.com):
- Nombre del usuario
- Email del usuario
- Teléfono (si lo proporcionó)
- Tipo de consulta
- Asunto
- Mensaje completo
- Fecha y hora del envío

### Email de confirmación para el usuario:
- Confirmación de que recibimos su mensaje
- Resumen de su consulta
- Promesa de respuesta pronta

---

## 🚀 Para producción (en tu servidor web)

1. Sube todos los archivos a tu servidor web
2. Asegúrate de que PHP esté habilitado
3. Configura el email destino en `enviar-formulario.php`
4. Prueba enviando un mensaje desde el sitio

---

## ⚠️ Notas importantes:

- Los emails se envían desde el servidor web, no desde Gmail
- Si quieres usar Gmail u otro servicio de email profesional, necesitarás:
  - PHPMailer o similar
  - Credenciales SMTP
  - Configuración adicional

- Para envíos en producción, es recomendable usar un servicio como:
  - SendGrid
  - Mailgun
  - Amazon SES
  - Tu proveedor de hosting

---

## 🆘 ¿Problemas?

Si el email no se envía:

1. Verifica que PHP esté habilitado en tu servidor
2. Revisa que `mail()` esté configurado en php.ini
3. Contacta a tu proveedor de hosting
4. Revisa los logs de error del servidor

---

## 📝 Personalización adicional

Si quieres cambiar:

- **Asunto del email**: Modifica la línea en enviar-formulario.php
- **Diseño del email**: Edita el HTML en la variable `$cuerpoEmail`
- **Campos adicionales**: Agrega más campos en HTML y PHP
- **Validaciones**: Modifica las funciones de validación

---

¡Tu formulario de contacto ya está configurado para enviar emails! 🎉

