document.addEventListener('DOMContentLoaded', () => {
    // Configuração das partículas
    createParticles();
    
    // Configuração do áudio ambiente
    setupAmbientAudio();
    
    // Configuração do botão de entrada
    setupEnterButton();
    
    // Efeitos adicionais
    addHoverEffects();
});

function createParticles() {
    const container = document.querySelector('.particles-container');
    const particleCount = 15;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Posição inicial aleatória
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        
        // Tamanho variável
        const size = Math.random() * 3 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Cor variável (tons de roxo/rosa)
        const opacity = Math.random() * 0.5 + 0.2;
        particle.style.background = `rgba(147, 112, 219, ${opacity})`;
        
        container.appendChild(particle);
    }
    
    // Criar partículas continuamente
    setInterval(() => {
        if (document.querySelector('.particles-container')) {
            createParticle();
        }
    }, 2000);
}

function createParticle() {
    const container = document.querySelector('.particles-container');
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = '0s';
    particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
    
    const size = Math.random() * 3 + 1;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    
    const opacity = Math.random() * 0.5 + 0.2;
    particle.style.background = `rgba(147, 112, 219, ${opacity})`;
    
    container.appendChild(particle);
    
    // Remove a partícula após a animação
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, 20000);
}

function setupAmbientAudio() {
    const audio = document.getElementById('ambient-sound');
    
    // Tentativa de reproduzir áudio automaticamente (pode ser bloqueado pelo navegador)
    const playPromise = audio.play();
    
    if (playPromise !== undefined) {
        playPromise.catch(() => {
            // Se falhar, we'll just continue sem áudio
            console.log('Autoplay foi bloqueado pelo navegador');
        });
    }
    
    // Controle manual do áudio se necessário
    const enterButton = document.getElementById('enterButton');
    enterButton.addEventListener('click', () => {
        if (audio.paused) {
            audio.play().catch(() => {});
        }
    });
}

function setupEnterButton() {
    const enterButton = document.getElementById('enterButton');
    const openingContainer = document.querySelector('.opening-container');
    const loadingIndicator = document.querySelector('.loading-indicator');
    
    enterButton.addEventListener('click', () => {
        // Efeito de loading
        enterButton.style.opacity = '0.5';
        enterButton.style.pointerEvents = 'none';
        loadingIndicator.classList.add('active');
        
        // Animação de saída
        setTimeout(() => {
            openingContainer.classList.add('fade-out');
            
            // Transição para a carta após a animação
            setTimeout(() => {
                // Redirecionar para a carta principal
                window.location.href = 'letter.html';
            }, 1000);
        }, 500);
        
        // Feedback visual adicional
        const buttonText = enterButton.querySelector('.button-text');
        const originalText = buttonText.textContent;
        buttonText.textContent = 'Abrindo...';
        
        setTimeout(() => {
            buttonText.textContent = 'Entrei!';
        }, 800);
        
        setTimeout(() => {
            buttonText.textContent = originalText;
            enterButton.style.opacity = '1';
            enterButton.style.pointerEvents = 'auto';
            loadingIndicator.classList.remove('active');
        }, 2500);
    });
}

function addHoverEffects() {
    // Efeito de paralaxe suave no mouse
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        // Mover elementos de luz sutilmente
        const lights = document.querySelectorAll('.light-effect');
        lights.forEach((light, index) => {
            const speed = (index + 1) * 0.02;
            const x = (mouseX - 0.5) * 20 * speed;
            const y = (mouseY - 0.5) * 20 * speed;
            light.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
    
    // Efeito de respiração no envelope
    const envelope = document.querySelector('.envelope');
    let breathing = true;
    
    setInterval(() => {
        if (breathing) {
            envelope.style.transform = 'scale(1.02)';
            setTimeout(() => {
                envelope.style.transform = 'scale(1)';
            }, 1000);
        }
    }, 3000);
    
    // Adicionar som de clique suave (se suportado)
    const addClickSound = (element) => {
        element.addEventListener('click', () => {
            // Criar efeito visual de clique
            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.3)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.left = '50%';
            ripple.style.top = '50%';
            ripple.style.width = '20px';
            ripple.style.height = '20px';
            ripple.style.marginLeft = '-10px';
            ripple.style.marginTop = '-10px';
            
            element.style.position = 'relative';
            element.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    };
    
    addClickSound(enterButton);
}

// Adicionar CSS para a animação ripple
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Easter egg: Konami Code
let konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'KeyB', 'KeyA'
];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.code);
    konamiCode = konamiCode.slice(-konamiSequence.length);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Easter egg ativado!
        document.body.style.animation = 'rainbow 2s linear infinite';
        
        // Adicionar CSS para rainbow
        const rainbowStyle = document.createElement('style');
        rainbowStyle.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(rainbowStyle);
        
        // Mostrar mensagem especial
        setTimeout(() => {
            alert('🌈 Você descobriu um easter egg especial! Agora pode entrar na sua carta! 💜');
        }, 1000);
        
        // Remover o efeito após 5 segundos
        setTimeout(() => {
            document.body.style.animation = '';
            rainbowStyle.remove();
        }, 5000);
        
        konamiCode = [];
    }
});

// Performance: Otimizar animações para dispositivos com hardware acceleration
if (window.devicePixelRatio > 1) {
    document.body.style.transform = 'translateZ(0)';
}
