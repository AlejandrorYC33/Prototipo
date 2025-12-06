// Navegación y funcionalidad principal

// Elementos del DOM
const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

// Función para cambiar de página
function showPage(pageId) {
    // Ocultar todas las páginas
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Mostrar la página seleccionada
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Actualizar enlaces activos
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${pageId}`) {
            link.classList.add('active');
        }
    });

    // Cerrar menú móvil si está abierto
    if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
    }

    // Scroll suave al inicio de la página
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Manejar clics en enlaces de navegación
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        showPage(targetId);
    });
});

// Manejar menú hamburguesa
if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        
        // Animar hamburguesa
        const spans = hamburger.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Cerrar menú móvil al hacer clic fuera
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Manejar hash en URL (para navegación directa)
window.addEventListener('load', () => {
    const hash = window.location.hash.substring(1);
    if (hash) {
        showPage(hash);
    } else {
        showPage('inicio');
    }
});

// Manejar cambios en el hash
window.addEventListener('hashchange', () => {
    const hash = window.location.hash.substring(1);
    if (hash) {
        showPage(hash);
    }
});

// Manejar formulario de contacto
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Obtener valores del formulario
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };

        // Validar formulario
        if (!formData.name || !formData.email || !formData.subject || !formData.message) {
            showFormMessage('Por favor, completa todos los campos requeridos.', 'error');
            return;
        }

        // Validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showFormMessage('Por favor, ingresa un email válido.', 'error');
            return;
        }

        // Construir el cuerpo del mensaje para el correo
        let emailBody = `Nuevo mensaje de contacto desde la página web\n\n`;
        emailBody += `Nombre: ${formData.name}\n`;
        emailBody += `Email: ${formData.email}\n`;
        if (formData.phone) {
            emailBody += `Teléfono: ${formData.phone}\n`;
        }
        emailBody += `Asunto: ${formData.subject}\n\n`;
        emailBody += `Mensaje:\n${formData.message}`;

        // Codificar el asunto y el cuerpo del mensaje para URL
        const encodedSubject = encodeURIComponent(`Contacto Web - ${formData.subject}`);
        const encodedBody = encodeURIComponent(emailBody);
        
        // Email de destino
        const emailTo = 'alison0533w@gmail.com';
        
        // Crear URL de Gmail Compose
        const gmailUrl = `https://mail.google.com/mail/?view=cm&to=${emailTo}&su=${encodedSubject}&body=${encodedBody}`;
        
        // Abrir Gmail en una nueva ventana
        window.open(gmailUrl, '_blank');
        
        // Mostrar mensaje de confirmación
        showFormMessage('¡Abriendo Gmail! El mensaje se abrirá con todos los datos prellenados. Si no estás logueado, inicia sesión en Gmail.', 'success');
        
        // Limpiar formulario después de un breve delay
        setTimeout(() => {
            contactForm.reset();
        }, 1000);
        
        // Ocultar mensaje después de 5 segundos
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    });
}

// Función para mostrar mensajes del formulario
function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
    
    // Scroll al mensaje
    formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Animación de scroll suave para todos los enlaces
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const targetId = href.substring(1);
            showPage(targetId);
        }
    });
});

// Efecto de scroll en navbar (opcional - agregar sombra al hacer scroll)
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    const navbar = document.querySelector('.navbar');
    
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Animación de entrada para las tarjetas (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar todas las tarjetas
document.querySelectorAll('.feature-card, .product-card, .production-card, .event-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Inicializar página al cargar
document.addEventListener('DOMContentLoaded', () => {
    // Asegurar que la página de inicio esté visible
    if (!window.location.hash || window.location.hash === '#') {
        showPage('inicio');
    }
});

