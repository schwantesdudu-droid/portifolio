// ============================================
// MENU MOBILE - HAMBURGER
// ============================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// Abrir/Fechar menu mobile
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fechar menu ao clicar em um link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ============================================
// SCROLL SUAVE
// ============================================

// Detectar quando os elementos entram na viewport e aplicar animações
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar cards de projetos
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    observer.observe(card);
});

// Observar cards de skills
const skillItems = document.querySelectorAll('.skill-item');
skillItems.forEach(item => {
    observer.observe(item);
});

// ============================================
// VALIDAÇÃO E ENVIO DO FORMULÁRIO
// ============================================

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

// Validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Limpar mensagens de erro
function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(msg => {
        msg.classList.remove('show');
        msg.textContent = '';
    });
}

// Mostrar erro em um campo
function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
        field.style.borderColor = '#f44336';
    }
}

// Limpar erro de um campo
function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');
    
    if (errorElement) {
        errorElement.classList.remove('show');
        errorElement.textContent = '';
        field.style.borderColor = '';
    }
}

// Validar formulário
function validateForm() {
    clearErrors();
    let isValid = true;

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Validar nome
    if (name === '') {
        showError('name', 'Por favor, insira seu nome');
        isValid = false;
    } else if (name.length < 3) {
        showError('name', 'O nome deve ter pelo menos 3 caracteres');
        isValid = false;
    }

    // Validar email
    if (email === '') {
        showError('email', 'Por favor, insira seu email');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('email', 'Por favor, insira um email válido');
        isValid = false;
    }

    // Validar assunto
    if (subject === '') {
        showError('subject', 'Por favor, insira um assunto');
        isValid = false;
    } else if (subject.length < 3) {
        showError('subject', 'O assunto deve ter pelo menos 3 caracteres');
        isValid = false;
    }

    // Validar mensagem
    if (message === '') {
        showError('message', 'Por favor, insira uma mensagem');
        isValid = false;
    } else if (message.length < 10) {
        showError('message', 'A mensagem deve ter pelo menos 10 caracteres');
        isValid = false;
    }

    return isValid;
}

// Enviar formulário
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (validateForm()) {
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        submitButton.textContent = 'Enviando...';
        submitButton.disabled = true;

        // Usar FormData para coletar os dados do formulário
        const formData = new FormData(contactForm);
        const formAction = contactForm.getAttribute('action');

        try {
            // Envio assíncrono para o Formspree
            const response = await fetch(formAction, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json' // Importante para Formspree não redirecionar
                }
            });

            if (response.ok) {
                // Sucesso
                formMessage.textContent = 'Mensagem enviada com sucesso! Obrigado por entrar em contato.';
                formMessage.classList.add('success');
                formMessage.classList.remove('error');
                contactForm.reset(); // Limpar formulário
            } else {
                // Erro (pode ser erro de validação do Formspree ou outro)
                const data = await response.json();
                if (data.error) {
                    formMessage.textContent = `Erro ao enviar: ${data.error}`;
                } else {
                    formMessage.textContent = 'Ocorreu um erro ao enviar a mensagem. Tente novamente mais tarde.';
                }
                formMessage.classList.add('error');
                formMessage.classList.remove('success');
            }
        } catch (error) {
            // Erro de rede
            formMessage.textContent = 'Erro de conexão. Verifique sua internet e tente novamente.';
            formMessage.classList.add('error');
            formMessage.classList.remove('success');
        } finally {
            // Restaurar botão
            submitButton.textContent = originalText;
            submitButton.disabled = false;

            // Remover mensagem após 5 segundos
            setTimeout(() => {
                formMessage.classList.remove('success');
                formMessage.classList.remove('error');
                formMessage.textContent = '';
            }, 5000);
        }
    }
});

// Limpar erro ao focar no campo
const formInputs = contactForm.querySelectorAll('input, textarea');
formInputs.forEach(input => {
    input.addEventListener('focus', () => {
        clearFieldError(input.id);
    });
});

// ============================================
// ANIMAÇÃO AO SCROLL
// ============================================

// Animar elementos ao entrar na viewport
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.about-img, .contact-info, .contact-form');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Inicializar elementos com opacidade 0
window.addEventListener('load', () => {
    const elements = document.querySelectorAll('.about-img, .contact-info, .contact-form');
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    animateOnScroll();
});

window.addEventListener('scroll', animateOnScroll);

// ============================================
// ATIVAR LINK ATIVO NO MENU
// ============================================

const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ============================================
// EFEITO DE PARALLAX (OPCIONAL)
// ============================================

window.addEventListener('scroll', () => {
    const scrollPosition = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    
    if (heroContent) {
        heroContent.style.transform = `translateY(${scrollPosition * 0.5}px)`;
    }
});

// ============================================
// INICIALIZAÇÃO
// ============================================

console.log('Portfolio de Eduardo Schwantes carregado com sucesso!');
