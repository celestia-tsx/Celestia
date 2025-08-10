document.addEventListener('DOMContentLoaded', () => {
    function criarEstrelas() {
        const containerEstrelas = document.getElementById('container-estrelas');
        if (!containerEstrelas) return;
        
        const numEstrelas = 50;
        for (let i = 0; i < numEstrelas; i++) {
            const estrela = document.createElement('div');
            estrela.className = 'estrela';
            estrela.style.left = Math.random() * 100 + '%';
            estrela.style.top = Math.random() * 100 + '%';
            estrela.style.width = Math.random() * 3 + 1 + 'px';
            estrela.style.height = estrela.style.width;
            estrela.style.animationDelay = Math.random() * 3 + 's';
            containerEstrelas.appendChild(estrela);
        }
    }

    function rastrearSecaoAtiva() {
        const tituloSecaoEl = document.getElementById('titulo-secao-atual');
        if (!tituloSecaoEl) return;
    
        const titulos = {};
        document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
            const id = link.getAttribute('href').substring(1);
            titulos[id] = link.textContent;
        });
    
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    tituloSecaoEl.textContent = titulos[id] || '';
                }
            });
        }, {
            rootMargin: '0px 0px -85% 0px'
        });
    
        document.querySelectorAll('section[id]').forEach(secao => {
            observer.observe(secao);
        });
    }
    

    function criarNuvens() {
        const containerNuvens = document.getElementById('container-nuvens');
        if (!containerNuvens) return;
        
        const numNuvens = 5;
        for (let i = 0; i < numNuvens; i++) {
            const nuvem = document.createElement('div');
            nuvem.className = 'nuvem';
            nuvem.style.width = Math.random() * 100 + 50 + 'px';
            nuvem.style.height = Math.random() * 50 + 25 + 'px';
            nuvem.style.top = Math.random() * 80 + '%';
            nuvem.style.animationDuration = (Math.random() * 20 + 15) + 's';
            nuvem.style.animationDelay = Math.random() * 20 + 's';
            containerNuvens.appendChild(nuvem);
        }
    }

    function controlarVisibilidadeNavbar() {
        const cabecalho = document.getElementById('cabecalho');
        const secaoServicos = document.getElementById('services');
        if (!cabecalho || !secaoServicos) return;
        
        const pontoDeAparicao = secaoServicos.offsetTop;
        
        window.addEventListener('scroll', () => {
            if (window.scrollY >= pontoDeAparicao) {
                cabecalho.classList.add('visible');
            } else {
                cabecalho.classList.remove('visible');
            }
        });
    }

    function animarSecoesAoRolar() {
        const secoes = document.querySelectorAll('.section');
        if (secoes.length === 0) return;
        
        const opcoesObservador = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observador = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.classList.add('visible');
                }
            });
        }, opcoesObservador);
        
        secoes.forEach(secao => {
            observador.observe(secao);
        });
    }

    function inicializarAbasPrecos() {
        const tabs = document.querySelectorAll('.pricing-tab');
        const content = document.getElementById('pricing-content');
        
        if (!content || tabs.length === 0) return;
        
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                
                tab.classList.add('active');
                
                const tabType = tab.getAttribute('data-tab');
                console.log('Tab selecionada:', tabType);
            });
        });
    }

    function inicializarAbasMissao() {
        const tabs = document.querySelectorAll('.mission-tab');
        const items = document.querySelectorAll('.mission-item');
        
        if (tabs.length === 0 || items.length === 0) return;
        
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const targetId = tab.getAttribute('data-tab');
                
                tabs.forEach(t => t.classList.remove('active'));
                items.forEach(item => item.classList.remove('active'));
                
                tab.classList.add('active');
                
                const targetItem = document.getElementById(targetId);
                if (targetItem) {
                    targetItem.classList.add('active');
                }
            });
        });
    }

    function inicializarFAQ() {
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            if (!question) return;
            
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                faqItems.forEach(faqItem => {
                    faqItem.classList.remove('active');
                });
                
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    }

    function inicializarScrollSuave() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    function criarIndicadorScroll() {
        const indicator = document.createElement('div');
        indicator.className = 'scroll-indicator';
        document.body.appendChild(indicator);
        
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height);
            indicator.style.transform = `scaleX(${scrolled})`;
        });
    }

    function inicializarBotoesAcao() {
        const botoesOrcamento = document.querySelectorAll('.pricing-btn, .orcamento-btn');
        const whatsappNumber = '5511937043911';
        
        botoesOrcamento.forEach(botao => {
            if (botao.textContent.includes('Solicitar Orçamento') || botao.classList.contains('orcamento-btn')) {
                botao.addEventListener('click', (e) => {
                    e.preventDefault();
                    const message = encodeURIComponent('Olá! Gostaria de solicitar um orçamento para meu projeto.');
                    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
                });
            }
            
            if (botao.textContent.includes('Saiba mais')) {
                botao.addEventListener('click', (e) => {
                    e.preventDefault();
                    const message = encodeURIComponent('Olá! Gostaria de saber mais sobre os serviços da Celestia.');
                    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
                });
            }
        });
    }

    function inicializarEfeitosCards() {
        const cards = document.querySelectorAll('.service-card, .tech-card, .pricing-card, .team-member');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = card.style.transform || '';
                card.style.transition = 'all 0.3s ease';
            });
            
            card.addEventListener('mouseleave', () => {
                if (!card.classList.contains('tech-card')) {
                    card.style.transform = 'translateY(0) scale(1)';
                }
            });
        });
    }

    function inicializarLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }

    function isMobile() {
        return window.innerWidth <= 768;
    }

    function otimizacoesMobile() {
        if (isMobile()) {
            const estrelas = document.querySelectorAll('.estrela');
            estrelas.forEach((estrela, index) => {
                if (index > 25) {
                    estrela.remove();
                }
            });
            
            const techCards = document.querySelectorAll('.tech-card');
            techCards.forEach(card => {
                card.style.animation = 'none';
            });
        }
    }

    function monitorPerformance() {
        let ticking = false;
        
        function updateOnScroll() {
            ticking = false;
        }
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateOnScroll);
                ticking = true;
            }
        });
    }

    function tratarErros() {
        window.addEventListener('error', (e) => {
            console.warn('Erro capturado:', e.error);
        });
        
        setTimeout(() => {
            if (!document.querySelector('.estrela')) {
                console.warn('Estrelas não foram criadas, tentando novamente...');
                criarEstrelas();
            }
        }, 2000);
    }

    function controlarTemaHeader() {
        const cabecalho = document.getElementById('cabecalho');
        const secoesEscuras = document.querySelectorAll('.dark-section-wrapper');
        
        if (!cabecalho || secoesEscuras.length === 0) return;

        const secoesEscurasVisiveis = new Set();

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const targetId = entry.target.id;
                if (entry.isIntersecting) {
                    secoesEscurasVisiveis.add(targetId);
                } else {
                    secoesEscurasVisiveis.delete(targetId);
                }
            });

            if (secoesEscurasVisiveis.size > 0) {
                cabecalho.classList.add('header-dark-theme');
            } else {
                cabecalho.classList.remove('header-dark-theme');
            }
        }, {
            rootMargin: '-20% 0px -50% 0px',
            threshold: 0
        });

        secoesEscuras.forEach(secao => observer.observe(secao));
    }

    // --- LÓGICA DO CHATBOT ESTRELO ---
    function inicializarChatbot() {
        const chatbotBubble = document.getElementById('chatbot-bubble');
        const chatbotWindow = document.getElementById('chatbot-window');
        const closeChatbotBtn = document.getElementById('close-chatbot');
        const messagesContainer = document.getElementById('chatbot-messages');
        const input = document.getElementById('chatbot-input');
        const sendBtn = document.getElementById('chatbot-send');
        const quickRepliesContainer = document.getElementById('quick-replies');
        
        if (!chatbotBubble) return;

        let conversationStep = 0;
        let userData = {};

        const conversationFlow = [
            {
                id: 'start',
                message: "Olá! Eu sou o Estrelo, seu assistente virtual. Como posso te ajudar hoje? 😊",
                replies: ["Criar um Site", "Criar um App", "Criar um Chatbot", "Outro"],
                next: (reply) => {
                    userData.service = reply;
                    switch (reply) {
                        case 'Criar um Site': return 'site_details';
                        case 'Criar um App': return 'app_details';
                        case 'Criar um Chatbot': return 'chatbot_details';
                        default: return 'other_details';
                    }
                }
            },
            {
                id: 'site_details',
                message: "Ótima escolha! Que tipo de site você precisa? (Ex: Loja Virtual, Landing Page, Institucional)",
                input: true,
                next: (reply) => { userData.service_details = reply; return 'segment'; }
            },
            {
                id: 'app_details',
                message: "Excelente! Para qual plataforma? (Ex: iOS, Android, Ambos)",
                input: true,
                next: (reply) => { userData.service_details = reply; return 'segment'; }
            },
            {
                id: 'chatbot_details',
                message: "Perfeito! Onde você gostaria de integrá-lo? (Ex: WhatsApp, Site, Instagram)",
                input: true,
                next: (reply) => { userData.service_details = reply; return 'segment'; }
            },
            {
                id: 'other_details',
                message: "Interessante! Por favor, descreva o que você precisa.",
                input: true,
                next: (reply) => { userData.service_details = reply; return 'segment'; }
            },
            {
                id: 'segment',
                message: "Entendido. Para qual segmento é o seu negócio?",
                input: true,
                next: (reply) => { userData.segment = reply; return 'name'; }
            },
            {
                id: 'name',
                message: "Obrigado! Para agilizar, qual o seu nome?",
                input: true,
                next: (reply) => { userData.name = reply; return 'contact'; }
            },
            {
                id: 'contact',
                message: () => `Prazer, ${userData.name}! Por favor, me informe seu melhor e-mail ou telefone para contato.`,
                input: true,
                next: (reply) => { userData.contact = reply; return 'end'; }
            },
            {
                id: 'end',
                message: "Tudo certo! Um rascunho de e-mail será aberto para você enviar para nossa equipe. Obrigado!",
                replies: ["Sim, começar de novo", "Não, obrigado!"],
                action: () => generateMailto(),
                next: (reply) => (reply === 'Sim, começar de novo' ? 'start' : 'final_thanks')
            },
            {
                id: 'final_thanks',
                message: "Ok! Tenha um ótimo dia! ✨",
                action: () => setTimeout(() => toggleChatbot(false), 2000)
            }
        ];

        const toggleChatbot = (show) => {
            if (show) {
                chatbotWindow.classList.remove('hidden');
            } else {
                chatbotWindow.classList.add('hidden');
            }
        };
        
        const addMessage = (text, sender) => {
            const messageEl = document.createElement('div');
            messageEl.className = `chat-message ${sender}`;
            messageEl.textContent = text;
            messagesContainer.appendChild(messageEl);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        };

        const showQuickReplies = (replies) => {
            quickRepliesContainer.innerHTML = '';
            if (replies && replies.length > 0) {
                replies.forEach(replyText => {
                    const button = document.createElement('button');
                    button.className = 'quick-reply-btn';
                    button.textContent = replyText;
                    button.addEventListener('click', () => {
                        handleUserInput(replyText);
                    });
                    quickRepliesContainer.appendChild(button);
                });
                quickRepliesContainer.classList.remove('hidden');
                document.getElementById('chatbot-input-area').classList.add('hidden');
            } else {
                quickRepliesContainer.classList.add('hidden');
                document.getElementById('chatbot-input-area').classList.remove('hidden');
                input.focus();
            }
        };

        const processStep = (stepId) => {
            const step = conversationFlow.find(s => s.id === stepId);
            if (!step) return;

            conversationStep = step;
            
            const message = typeof step.message === 'function' ? step.message() : step.message;
            addMessage(message, 'bot');

            if (step.action) {
                step.action();
            }

            if (step.replies) {
                showQuickReplies(step.replies);
            } else if (step.input) {
                showQuickReplies([]);
            } else {
                 quickRepliesContainer.classList.add('hidden');
                 document.getElementById('chatbot-input-area').classList.add('hidden');
            }
        };

        const handleUserInput = (text) => {
            if (!text.trim()) return;
            
            addMessage(text, 'user');
            input.value = '';

            if (conversationStep && conversationStep.next) {
                const nextStepId = conversationStep.next(text);
                if (nextStepId) {
                    setTimeout(() => processStep(nextStepId), 500);
                }
            }
        };
        
        const generateMailto = () => {
            const subject = `Novo Lead: ${userData.service || 'Interesse Geral'}`;
            const body = `Olá, equipe Celestia!

Meu nome é ${userData.name} e estou interessado no serviço de vocês.

Aqui estão os detalhes:
- Nome: ${userData.name || 'Não informado'}
- Contato: ${userData.contact || 'Não informado'}
- Interesse Principal: ${userData.service || 'Não informado'}
- Detalhes do Interesse: ${userData.service_details || 'Não informado'}
- Segmento do Negócio: ${userData.segment || 'Não informado'}

Por favor, peço retorno para continuidade.

Atenciosamente,
${userData.name}`;
            
            const mailtoLink = `mailto:contato.celestia@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            
            console.log("Tentando abrir o link mailto:", mailtoLink);
            window.location.href = mailtoLink;
        };

        const startChat = () => {
            messagesContainer.innerHTML = '';
            userData = {};
            toggleChatbot(true);
            processStep('start');
        };

        chatbotBubble.addEventListener('click', () => {
            if (chatbotWindow.classList.contains('hidden')) {
                startChat();
            } else {
                toggleChatbot(false);
            }
        });

        closeChatbotBtn.addEventListener('click', () => toggleChatbot(false));
        
        sendBtn.addEventListener('click', () => handleUserInput(input.value));
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleUserInput(input.value);
            }
        });
    }


    function inicializar() {
        try {
            criarEstrelas();
            criarNuvens();
            controlarVisibilidadeNavbar();
            animarSecoesAoRolar();
            inicializarAbasPrecos();
            inicializarAbasMissao();
            inicializarFAQ();
            inicializarScrollSuave();
            criarIndicadorScroll();
            inicializarBotoesAcao();
            inicializarEfeitosCards();
            inicializarLazyLoading();
            otimizacoesMobile();
            monitorPerformance();
            tratarErros();
            rastrearSecaoAtiva(); 
            controlarTemaHeader();
            inicializarChatbot(); 
            
            console.log('celestia carregado com sucesso!');
        } catch (error) {
            console.error('Erro ao inicializar:', error);
        }
    }

    setTimeout(inicializar, 100);
    
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            otimizacoesMobile();
        }, 250);
    });
});

window.CelestiaUtils = {
    animateElement: (element, animation) => {
        element.style.animation = animation;
        return new Promise(resolve => {
            element.addEventListener('animationend', resolve, { once: true });
        });
    },
    
    scrollToElement: (selector) => {
        const element = document.querySelector(selector);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    },
    
    toggleLoading: (element, loading = true) => {
        if (loading) {
            element.classList.add('loading');
        } else {
            element.classList.remove('loading');
        }
    },
    
    showNotification: (message, type = 'info') => {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
            color: white;
            padding: 1rem 2rem;
            border-radius: 25px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.2);
            z-index: 10000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 5000);
    }
};
