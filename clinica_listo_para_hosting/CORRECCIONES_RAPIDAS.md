# 🔧 GUÍA DE CORRECCIONES RÁPIDAS

## Problema 1: Formulario retorna error aunque se envíe
**Archivo:** `enviar-formulario.php`

### Solución:
Cambiar la respuesta de texto a JSON para que coincida con lo que espera JavaScript.

Reemplaza esto:
```php
if ($mail->send()) {
    echo 'ok';
} else {
    echo 'error';
}
```

Por esto:
```php
if ($mail->send()) {
    header('Content-Type: application/json');
    echo json_encode(['exito' => true, 'mensaje' => 'Mensaje enviado correctamente']);
} else {
    header('Content-Type: application/json');
    echo json_encode(['exito' => false, 'mensaje' => 'Error al enviar el mensaje']);
}
```

Y en el catch:
```php
} catch (Exception $e) {
    header('Content-Type: application/json');
    echo json_encode(['exito' => false, 'mensaje' => 'Error: ' . $e->getMessage()]);
}
```

---

## Problema 2: Datos de configuración desactualizados
**Archivo:** `js/script.js`

### Ubicación: Líneas 11-17

Actualiza esto:
```javascript
const CONFIG = {
    nombreClinica: 'Clínica Salud',
    email: 'info@clinicasalud.com',
    telefono: '+1 234 567 8900',
    telefonoEmergencias: '+1 234 567 8911',
    ciudad: 'Ciudad',
    pais: 'País'
};
```

Con los datos reales de FUNDACOSIXXI:
```javascript
const CONFIG = {
    nombreClinica: 'FUNDACOSIXXI',
    email: 'info@fundacosixxi.com',
    telefono: '(809) 701-4000',
    telefonoEmergencias: '(809) 701-4000',
    ciudad: 'Santo Domingo Norte',
    pais: 'República Dominicana'
};
```

---

## Problema 3: Configuración de email SMTP
**Archivo:** `enviar-formulario.php`

### Ubicación: Líneas 19-28

Cuando subas a hosting, descomentar y llenar con datos del hosting:

```php
// === DATOS DEL HOSTING (RELLENAR AL SUBIR) ===
$mail->isSMTP();
$mail->Host       = 'mail.tudominio.com';  // Pedir al hosting
$mail->SMTPAuth   = true;
$mail->Username   = 'citas@tudominio.com'; // Email del servidor
$mail->Password   = 'CONTRASEÑA';          // Contraseña del email
$mail->SMTPSecure = 'tls';                 // O 'ssl' según el hosting
$mail->Port       = 587;                   // O 465 para ssl
```

**¿Dónde obtener estos datos?**
- Panel de control del hosting (CPanel, Plesk)
- Soporte del hosting
- Documentación del dominio

---

## Problema 4: Mapa de Google con coordenadas incorrectas
**Archivo:** `contacto.html`

### Ubicación: Línea ~200

El mapa actual muestra coordenadas ficticias. Para actualizar:

1. Ir a https://maps.google.com
2. Buscar: "Calle Principal (Los Viajes) #4, Los Guaricanos, Santo Domingo Norte"
3. Hacer clic derecho → "¿Qué hay aquí?" 
4. Copiar las coordenadas
5. Ir a https://maps.google.com/maps?q=LATITUD,LONGITUD&output=embed
6. Copiar el código embed

Luego reemplaza en contacto.html (alrededor de línea 195-199) el iframe:

```html
<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3760.8899999999!2d-69.9999!3d18.4999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8eb1d0d0d0d0d0d1%3A0x0!2sFUNDACOSIXXI!5e0!3m2!1ses!2sdo!4v1234567890" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
```

---

## Verificación Final: Lista de Chequeo

✅ Después de hacer cambios, verifica:

- [ ] Archivo `enviar-formulario.php` retorna JSON válido
- [ ] Variables CONFIG en `js/script.js` tienen datos correctos
- [ ] Mapa en `contacto.html` muestra ubicación correcta
- [ ] HTTPS está habilitado en el hosting
- [ ] Credenciales SMTP están configuradas
- [ ] Prueba de envío de formulario funciona

---

## Resumen de Cambios Necesarios

| Archivo | Cambio | Prioridad |
|---------|--------|-----------|
| enviar-formulario.php | Cambiar echo por json_encode | 🔴 CRÍTICA |
| enviar-formulario.php | Descomentar y configurar SMTP | 🔴 CRÍTICA |
| js/script.js | Actualizar CONFIG | 🟡 IMPORTANTE |
| contacto.html | Actualizar URL de mapa | 🟡 IMPORTANTE |

¡Con estos cambios tu página estará 100% lista! ✅
