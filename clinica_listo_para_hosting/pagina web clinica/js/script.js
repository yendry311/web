// ===============================================
// SCRIPT INTERACTIVO - CLÍNICA SALUD
// ===============================================

// Variables Globales
const CONFIG = {
    nombreClinica: 'Clínica Salud',
    email: 'info@clinicasalud.com',
    telefono: '+1 234 567 8900',
    telefonoEmergencias: '+1 234 567 8911',
    ciudad: 'Ciudad',
    pais: 'País'
};

// ===============================================
// 1. INICIALIZACIÓN
// ===============================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('🏥 Clínica Salud - Script Iniciado');
    
    inicializarFormulario();
    inicializarNavegacion();
    inicializarBotones();
    inicializarAnimaciones();
    inicializarValidaciones();
    actualizarAno();
    agregarEfectosParallax();
    inicializarCounters();
});

// ===============================================
// 2. NAVEGACIÓN INTELIGENTE
// ===============================================
function inicializarNavegacion() {
    const paginaActual = window.location.pathname.split('/').pop() || 'index.html';
    const enlaces = document.querySelectorAll('.menu a');
    
    enlaces.forEach(enlace => {
        const href = enlace.getAttribute('href');
        if (href === paginaActual || (paginaActual === '' && href === 'index.html')) {
            enlace.classList.add('activo');
        } else {
            enlace.classList.remove('activo');
        }
    });

    // Suavizar scroll al hacer clic en enlaces internos
    document.querySelectorAll('a[href*="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && !href.includes('http')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// ===============================================
// 3. FORMULARIO DE CONTACTO
// ===============================================
function inicializarFormulario() {
    const formContacto = document.getElementById('formContacto');
    
    if (formContacto) {
        formContacto.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener valores
            const nombre = document.getElementById('nombre').value.trim();
            const email = document.getElementById('email').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const asunto = document.getElementById('asunto').value.trim();
            const mensaje = document.getElementById('mensaje').value.trim();
            const tipo = document.getElementById('tipo').value;
            
            // Validar
            if (!validarFormulario(nombre, email, asunto, mensaje, tipo)) {
                return;
            }
            
            // Mostrar indicador de carga
            const botonEnviar = formContacto.querySelector('button[type="submit"]');
            const textoOriginal = botonEnviar.textContent;
            botonEnviar.disabled = true;
            botonEnviar.textContent = '⏳ Enviando...';
            
            // Preparar datos
            const formData = new FormData();
            formData.append('nombre', nombre);
            formData.append('email', email);
            formData.append('telefono', telefono);
            formData.append('asunto', asunto);
            formData.append('mensaje', mensaje);
            formData.append('tipo', tipo);
            
            // Enviar por AJAX
            fetch('enviar-formulario.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                botonEnviar.disabled = false;
                botonEnviar.textContent = textoOriginal;
                
                if (data.exito) {
                    console.log('📧 Formulario enviado correctamente:', {
                        nombre, email, telefono, asunto, mensaje, tipo, 
                        fecha: new Date().toLocaleString('es-ES')
                    });
                    
                    // Mostrar éxito
                    mostrarMensajeExito(formContacto);
                    
                    // Limpiar formulario
                    setTimeout(() => {
                        formContacto.reset();
                    }, 500);
                } else {
                    mostrarAlerta(data.mensaje, 'error');
                    console.error('Error al enviar formulario:', data.mensaje);
                }
            })
            .catch(error => {
                botonEnviar.disabled = false;
                botonEnviar.textContent = textoOriginal;
                mostrarAlerta('Error de conexión. Por favor, intenta más tarde.', 'error');
                console.error('Error en la solicitud:', error);
            });
        });
    }
}

function validarFormulario(nombre, email, asunto, mensaje, tipo) {
    if (!nombre || nombre.length < 3) {
        mostrarAlerta('El nombre debe tener al menos 3 caracteres', 'error');
        return false;
    }
    
    if (!validarEmail(email)) {
        mostrarAlerta('Por favor, ingresa un email válido', 'error');
        return false;
    }
    
    if (!asunto || asunto.length < 5) {
        mostrarAlerta('El asunto debe tener al menos 5 caracteres', 'error');
        return false;
    }
    
    if (!mensaje || mensaje.length < 10) {
        mostrarAlerta('El mensaje debe tener al menos 10 caracteres', 'error');
        return false;
    }
    
    if (!tipo) {
        mostrarAlerta('Por favor, selecciona un tipo de consulta', 'error');
        return false;
    }
    
    return true;
}

function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function mostrarMensajeExito(form) {
    let mensajeExito = document.getElementById('mensajeExito');
    
    if (!mensajeExito) {
        mensajeExito = document.createElement('div');
        mensajeExito.id = 'mensajeExito';
        mensajeExito.style.cssText = `
            margin-top: 20px;
            padding: 15px 20px;
            background-color: #d4edda;
            color: #155724;
            border: 1px solid #c3e6cb;
            border-radius: 8px;
            text-align: center;
            font-weight: 600;
            animation: slideInUp 0.4s ease;
        `;
        form.parentElement.insertBefore(mensajeExito, form.nextSibling);
    }
    
    mensajeExito.textContent = '✅ Mensaje enviado correctamente. Te responderemos pronto.';
    mensajeExito.style.display = 'block';
    
    setTimeout(() => {
        mensajeExito.style.display = 'none';
    }, 5000);
}

function mostrarAlerta(mensaje, tipo = 'info') {
    // Crear alerta flotante
    const alerta = document.createElement('div');
    alerta.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        padding: 15px 25px;
        background-color: ${tipo === 'error' ? '#f8d7da' : '#d1ecf1'};
        color: ${tipo === 'error' ? '#721c24' : '#0c5460'};
        border: 1px solid ${tipo === 'error' ? '#f5c6cb' : '#bee5eb'};
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideInRight 0.4s ease;
        max-width: 400px;
    `;
    alerta.textContent = mensaje;
    document.body.appendChild(alerta);
    
    setTimeout(() => {
        alerta.style.animation = 'slideOutRight 0.4s ease';
        setTimeout(() => alerta.remove(), 400);
    }, 4000);
}

// ===============================================
// 4. BOTONES INTERACTIVOS
// ===============================================
function inicializarBotones() {
    const botonesAgendar = document.querySelectorAll('.btn-principal');
    
    botonesAgendar.forEach(boton => {
        boton.addEventListener('click', function(e) {
            // Efecto ripple
            crearEfectoRipple(e, this);
            
            if (this.textContent.includes('Agendar') || this.textContent.includes('Contactar')) {
                setTimeout(() => {
                    abrirDialogoContacto();
                }, 200);
            }
        });
    });
    
    const botonesPlan = document.querySelectorAll('.btn-plan');
    botonesPlan.forEach(boton => {
        boton.addEventListener('click', function() {
            const nombrePlan = this.closest('.plan').querySelector('h3').textContent;
            mostrarAlerta(`¡Seleccionaste el plan: ${nombrePlan}!`, 'success');
        });
    });
}

function crearEfectoRipple(e, elemento) {
    const ripple = document.createElement('span');
    const rect = elemento.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(255, 255, 255, 0.6);
        border-radius: 50%;
        left: ${x}px;
        top: ${y}px;
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    `;
    
    if (!elemento.style.position) elemento.style.position = 'relative';
    elemento.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

function abrirDialogoContacto() {
    const seccionContacto = document.getElementById('formContacto') || 
                           document.querySelector('.formulario-contacto');
    
    if (seccionContacto) {
        seccionContacto.scrollIntoView({ behavior: 'smooth', block: 'start' });
        document.getElementById('nombre')?.focus();
    } else {
        // Si no estamos en página de contacto, redirigir
        window.location.href = 'contacto.html';
    }
}

// ===============================================
// 5. VALIDACIÓN EN TIEMPO REAL
// ===============================================
function inicializarValidaciones() {
    const inputEmail = document.getElementById('email');
    const inputTelefono = document.getElementById('telefono');
    const inputNombre = document.getElementById('nombre');
    const inputAsunto = document.getElementById('asunto');
    const inputMensaje = document.getElementById('mensaje');
    
    if (inputEmail) {
        inputEmail.addEventListener('blur', function() {
            if (this.value && !validarEmail(this.value)) {
                this.style.borderColor = '#ff6b6b';
            } else {
                this.style.borderColor = '#ddd';
            }
        });
    }
    
    if (inputTelefono) {
        inputTelefono.addEventListener('blur', function() {
            if (this.value && !validarTelefono(this.value)) {
                this.style.borderColor = '#ff6b6b';
            } else {
                this.style.borderColor = '#ddd';
            }
        });
    }
    
    // Mostrar contador de caracteres
    if (inputMensaje) {
        const contador = document.createElement('small');
        contador.id = 'contadorMensaje';
        contador.style.display = 'block';
        contador.style.marginTop = '5px';
        contador.style.color = '#999';
        inputMensaje.parentElement.appendChild(contador);
        
        inputMensaje.addEventListener('input', function() {
            contador.textContent = `${this.value.length} caracteres`;
        });
    }
}

function validarTelefono(telefono) {
    const regex = /^[\d\s\-\+\(\)]{7,}$/;
    return regex.test(telefono);
}

// ===============================================
// 6. ANIMACIONES AL DESPLAZARSE
// ===============================================
function inicializarAnimaciones() {
    // Agregar estilos de animación si no existen
    if (!document.querySelector('style[data-animations]')) {
        const style = document.createElement('style');
        style.setAttribute('data-animations', 'true');
        style.textContent = `
            @keyframes slideInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @keyframes slideInRight {
                from {
                    opacity: 0;
                    transform: translateX(100px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            @keyframes slideOutRight {
                from {
                    opacity: 1;
                    transform: translateX(0);
                }
                to {
                    opacity: 0;
                    transform: translateX(100px);
                }
            }
            
            @keyframes fadeInScale {
                from {
                    opacity: 0;
                    transform: scale(0.9);
                }
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }
            
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // Observador de intersección para animar elementos al entrar en vista
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    const elementos = document.querySelectorAll(
        '.tarjeta-servicio, .razon, .plan, .servicio-detalle, .valor'
    );
    
    elementos.forEach(elemento => {
        elemento.style.opacity = '0';
        elemento.style.transform = 'translateY(20px)';
        elemento.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(elemento);
    });
}

// ===============================================
// 7. EFECTO PARALLAX
// ===============================================
function agregarEfectosParallax() {
    const heroSection = document.querySelector('.hero');
    
    if (heroSection) {
        window.addEventListener('scroll', () => {
            const scrollPosition = window.scrollY;
            heroSection.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
        });
    }
}

// ===============================================
// 8. CONTADORES ANIMADOS
// ===============================================
function inicializarCounters() {
    // Si hay elementos con clase "counter", animar números
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        let current = 0;
        
        const increment = target / 30;
        
        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.textContent = target;
                        clearInterval(timer);
                    } else {
                        counter.textContent = Math.floor(current);
                    }
                }, 30);
                observer.disconnect();
            }
        });
        
        observer.observe(counter);
    });
}

// ===============================================
// 9. ACTUALIZAR AÑO
// ===============================================
function actualizarAno() {
    const year = new Date().getFullYear();
    const footerElements = document.querySelectorAll('.footer-bottom p');
    
    footerElements.forEach(footer => {
        footer.textContent = footer.textContent.replace(/\d{4}/, year);
    });
}

// ===============================================
// 10. TEMAS Y PERSONALIZACIÓN
// ===============================================
function cambiarTema(nombreTema) {
    document.documentElement.setAttribute('data-tema', nombreTema);
    localStorage.setItem('tema', nombreTema);
    console.log(`🎨 Tema cambiado a: ${nombreTema}`);
}

function cargarTemaGuardado() {
    const temaGuardado = localStorage.getItem('tema') || 'claro';
    cambiarTema(temaGuardado);
}

// ===============================================
// 11. UTILIDADES
// ===============================================

// Copiar al portapapeles
function copiarAlPortapapeles(texto) {
    navigator.clipboard.writeText(texto).then(() => {
        mostrarAlerta('Copiado al portapapeles', 'success');
    }).catch(() => {
        mostrarAlerta('Error al copiar', 'error');
    });
}

// Abrir en nueva pestaña
function abrirEnNuevaPestana(url) {
    window.open(url, '_blank');
}

// Compartir en redes sociales
function compartirEnRedes(titulo, url = window.location.href) {
    const redes = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
        twitter: `https://twitter.com/intent/tweet?text=${titulo}&url=${url}`,
        whatsapp: `https://wa.me/?text=${titulo} ${url}`
    };
    return redes;
}

// ===============================================
// 12. LOG Y DIAGNÓSTICO
// ===============================================
console.log(`
╔══════════════════════════════════════╗
║   🏥 CLÍNICA SALUD - SCRIPT ACTIVO   ║
║                                      ║
║ Nombre: ${CONFIG.nombreClinica}              ║
║ Email: ${CONFIG.email}        ║
║ Teléfono: ${CONFIG.telefono}        ║
║                                      ║
║ ✅ Navegación                       ║
║ ✅ Formularios                      ║
║ ✅ Validaciones                     ║
║ ✅ Animaciones                      ║
║ ✅ Efectos interactivos             ║
║                                      ║
╚══════════════════════════════════════╝
`);

// Cambiar información fácilmente
window.ActualizarConfiguracion = function(config) {
    Object.assign(CONFIG, config);
    console.log('⚙️ Configuración actualizada:', CONFIG);
};

// ===============================================
// FIN DEL SCRIPT
// ===============================================
