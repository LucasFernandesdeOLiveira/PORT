document.addEventListener('DOMContentLoaded', () => {

    // =====================================================
    // 1. MOTOR DE TRADUÇÃO BILÍNGUE (PT/EN)
    // =====================================================

    const translations = {
        // NAVEGAÇÃO
        navHome: { pt: "Início", en: "Home" },
        navSkills: { pt: "Habilidades", en: "Skills" },
        navProjects: { pt: "Projetos", en: "Projects" },
        navContact: { pt: "Contato", en: "Contact" },

        // SEÇÃO HOME/HERO
        heroGreeting: { pt: "Olá, eu sou", en: "Hello, I am" },
        heroName: { pt: "[Seu Nome Completo]", en: "[Your Full Name]" }, 
        heroBio: { pt: "Apaixonado por criar soluções elegantes e eficientes. Com foco em Python e React.", en: "Passionate about creating elegant and efficient solutions. Focusing on Python and React." },
        heroButton: { pt: "Ver Projetos", en: "View Projects" },

        // SEÇÃO HABILIDADES
        skillsTitle: { pt: "Minhas Habilidades", en: "My Skills" },

        // SEÇÃO PROJETOS
        projectsTitle: { pt: "Meus Projetos de Destaque", en: "Featured Projects" },
        
        // Projeto 1
        project1Title: { pt: "App de Tarefas (To-Do)", en: "To-Do App" },
        project1Desc: { pt: "App Front-End feito com React. Foco em UX/UI e componentes reutilizáveis.", en: "Front-End App built with React. Focus on UX/UI and reusable components." },
        
        // Projeto 2
        project2Title: { pt: "API de Cotações", en: "Quotation API" },
        project2Desc: { pt: "API RESTful desenvolvida em Node.js para fornecer cotações em tempo real.", en: "RESTful API developed in Node.js to provide real-time quotations." },
        
        // Projeto 3
        project3Title: { pt: "Landing Page Moderna", en: "Modern Landing Page" },
        project3Desc: { pt: "Design responsivo e otimizado para conversão, utilizando HTML e CSS puro.", en: "Responsive design optimized for conversion, using pure HTML and CSS." },

        // Botões
        btnDemo: { pt: "Demo", en: "Demo" },
        btnCode: { pt: "Código", en: "Code" },


        // SEÇÃO CONTATO
        contactTitle: { pt: "Vamos Trabalhar Juntos?", en: "Shall We Work Together?" },
        contactSubtitle: { pt: "Entre em contato para orçamentos, parcerias ou apenas para tomar um café virtual.", en: "Get in touch for quotes, partnerships, or just to grab a virtual coffee." },
        
        // Formulário (placeholders)
        formName: { pt: "Seu Nome", en: "Your Name" },
        formEmail: { pt: "Seu Email", en: "Your Email" },
        formMessage: { pt: "Sua Mensagem", en: "Your Message" },
        formSend: { pt: "Enviar Mensagem", en: "Send Message" },
        
        // Feedback do formulário
        formSuccess: { pt: "Mensagem enviada com sucesso! Em breve entrarei em contato.", en: "Message sent successfully! I will get back to you shortly." },

        // RODAPÉ
        footerText: { pt: "© 2025 [Seu Nome]. Feito com paixão e código.", en: "© 2025 [Your Name]. Made with passion and code." }
    };

    const langButtons = document.querySelectorAll('.lang-btn');
    let currentLang = localStorage.getItem('lang') || 'pt'; // Padrão: Português

    function translatePage(lang) {
        // 1. Tradução de Texto Fixo e Links
        for (const key in translations) {
            const element = document.querySelector(`[data-key="${key}"]`);
            if (element) {
                const translation = translations[key][lang];
                
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    // Traduzir Placeholders
                    element.placeholder = translation;
                } else if (element.tagName === 'BUTTON' && element.type === 'submit') {
                    // Traduzir o texto de botões de envio
                    element.textContent = translation;
                } else {
                    // Traduzir texto normal
                    element.textContent = translation;
                }
            }
        }
        
        // 2. Atualiza a classe de botão ativo
        langButtons.forEach(btn => {
            btn.classList.remove('active-lang');
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active-lang');
            }
        });

        currentLang = lang;
        localStorage.setItem('lang', lang);
    }
    
    // Eventos de clique para trocar o idioma
    langButtons.forEach(button => {
        button.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            translatePage(lang);
        });
    });

    // Inicializa a tradução com o idioma salvo ou padrão
    translatePage(currentLang);


    // =====================================================
    // 2. ALTERNAR MODO ESCURO/CLARO
    // =====================================================

    const modeToggle = document.getElementById('mode-toggle');
    const body = document.body;

    modeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        body.classList.toggle('light-mode');

        const isDarkMode = body.classList.contains('dark-mode');
        modeToggle.querySelector('i').className = isDarkMode ? 'fas fa-sun' : 'fas fa-moon';
        
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    });

    // Checa a preferência do usuário ao carregar a página
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        modeToggle.querySelector('i').className = 'fas fa-moon';
    } else {
        body.classList.add('dark-mode');
        modeToggle.querySelector('i').className = 'fas fa-sun';
    }


    // =====================================================
    // 3. ANIMAÇÃO DE DIGITAÇÃO (Typing Effect)
    // =====================================================
    const typingElement = document.querySelector('.typing');
    if (typingElement) {
        const textArray = JSON.parse(typingElement.getAttribute('data-text'));
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentText = textArray[textIndex];
            if (!isDeleting) {
                typingElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;

                if (charIndex === currentText.length) {
                    isDeleting = true;
                    setTimeout(type, 1500); 
                } else {
                    setTimeout(type, 100);
                }
            } else {
                typingElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;

                if (charIndex === 0) {
                    isDeleting = false;
                    textIndex = (textIndex + 1) % textArray.length; 
                    setTimeout(type, 500); 
                } else {
                    setTimeout(type, 50);
                }
            }
        }
        type();
    }


    // =====================================================
    // 4. ANIMAÇÃO DE BARRAS DE HABILIDADE (Skills)
    // =====================================================
    const skillsSection = document.getElementById('habilidades');
    const skillBars = document.querySelectorAll('.bar');
    let hasAnimated = false;

    function animateSkills() {
        if (!skillsSection) return;
        
        const sectionTop = skillsSection.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (sectionTop < screenHeight - 100 && !hasAnimated) {
            skillBars.forEach(bar => {
                const percent = bar.getAttribute('data-percent');
                bar.style.width = percent + '%'; 
            });
            hasAnimated = true; 
            window.removeEventListener('scroll', animateSkills);
        }
    }

    window.addEventListener('scroll', animateSkills);
    animateSkills(); 


    // =====================================================
    // 5. SCROLL SUAVE
    // =====================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            const headerHeight = document.querySelector('header').offsetHeight;

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - headerHeight,
                    behavior: 'smooth'
                });
            }
        });
    });


    // =====================================================
    // 6. SIMULAÇÃO DE ENVIO DE FORMULÁRIO
    // =====================================================
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Traduz a mensagem de sucesso antes de exibir
        const successMessage = translations.formSuccess[currentLang];
        
        formMessage.style.color = 'var(--primary-color)';
        formMessage.textContent = successMessage;
        
        contactForm.reset();
    });

});