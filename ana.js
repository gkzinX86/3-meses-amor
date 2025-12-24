document.addEventListener('DOMContentLoaded', () => {
    // Partículas
    for (let i = 0; i < 25; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (Math.random() * 15 + 15) + 's';
        document.body.appendChild(particle);
    }

    // Controle de música
    const music = document.getElementById('bg-music');
    const musicBtn = document.querySelector('.music-control');
    let isPlaying = !!(music && !music.paused);

    if (musicBtn) {
        musicBtn.setAttribute('aria-pressed', String(isPlaying));
        musicBtn.setAttribute('aria-label', isPlaying ? 'Pausar música' : 'Tocar música');

        musicBtn.addEventListener('click', () => {
            if (!music) return;
            if (isPlaying) {
                music.pause();
                musicBtn.textContent = '▶️';
                musicBtn.setAttribute('aria-label', 'Tocar música');
                musicBtn.setAttribute('aria-pressed', 'false');
            } else {
                music.play().catch(() => {});
                musicBtn.textContent = '⏸️';
                musicBtn.setAttribute('aria-label', 'Pausar música');
                musicBtn.setAttribute('aria-pressed', 'true');
            }
            isPlaying = !isPlaying;
        });
    }

    // Sistema de mensagem
    const form = document.querySelector('.message-form');
    if (form) {
        const textarea = form.querySelector('textarea');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const message = textarea ? textarea.value : '';
            if (message.trim()) {
                let messages = JSON.parse(localStorage.getItem('userMessages')) || [];
                messages.push({ text: message, date: new Date().toLocaleString() });
                localStorage.setItem('userMessages', JSON.stringify(messages));
                alert('brigado meu bem, enviou a msg ja, jaja eu olho (eu te amo) 💜');
                if (textarea) textarea.value = '';
            } else {
                alert('escreve qualquer coisa pra mim ai (c vc gostou lgc).');
            }
        });
    }

    // Visualizar mensagens
    const viewBtn = document.querySelector('.view-messages-btn');
    const messagesList = document.querySelector('.messages-list');
    const password = '36561628Jo@'; // Ajuste conforme necessário

    if (viewBtn) {
        viewBtn.addEventListener('click', () => {
            const enteredPassword = prompt('tem senha bobona:');
            if (enteredPassword === password) {
                const messages = JSON.parse(localStorage.getItem('userMessages')) || [];
                const ul = messagesList ? messagesList.querySelector('ul') : null;
                if (!ul) return;
                ul.innerHTML = '';
                if (messages.length === 0) {
                    ul.innerHTML = '<li>Nenhuma mensagem ainda.</li>';
                } else {
                    messages.forEach(msg => {
                        const li = document.createElement('li');
                        li.textContent = `${msg.date}: ${msg.text}`;
                        ul.appendChild(li);
                    });
                }
                messagesList.style.display = 'block';
            } else {
                alert('ERROR 403: senha errada (mas eu te amo mesmo assim 💜)');
            }
        });
    }
});
