/*
 * Oferta de fim de ano - Spolaor Tecnologia
 * Contagem e perguntas adaptadas de product-sales-template (blinds123), licença MIT.
 * Ver ../AVISOS-DE-TERCEIROS.md
 *
 * Tudo que muda por página fica nos atributos data- do <body> e dos botões.
 */
(function () {
    var corpo = document.body;
    var FIM = new Date(corpo.dataset.fim || '2027-01-31T23:59:59-03:00').getTime();
    var REVELAR_EM = parseFloat(corpo.dataset.revelar || '62'); // segundos do vídeo
    var CHAVE = 'spolaor-oferta-viu-' + (corpo.dataset.servico || 'pagina');

    /* ---------- Contagem real até a data de data-fim (igual para todo mundo, não reinicia) ---------- */
    var faixa = document.getElementById('faixa');
    var campos = {
        d: document.getElementById('cd-dias'),
        h: document.getElementById('cd-horas'),
        m: document.getElementById('cd-min'),
        s: document.getElementById('cd-seg')
    };
    function dois(n) { return String(n).padStart(2, '0'); }
    function encerrar() {
        faixa.classList.add('encerrada');
        document.getElementById('faixa-texto').textContent = 'A oferta terminou em ' + new Date(FIM).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', timeZone: 'America/Sao_Paulo' }) + '.';
        document.getElementById('faixa-contagem').hidden = true;
        document.querySelectorAll('[data-compra]').forEach(function (el) { el.hidden = true; });
        var fim = document.getElementById('oferta-encerrada');
        if (fim) fim.hidden = false;
    }
    function atualizar() {
        var falta = FIM - Date.now();
        if (falta <= 0) { encerrar(); return false; }
        campos.d.textContent = dois(Math.floor(falta / 86400000));
        campos.h.textContent = dois(Math.floor((falta % 86400000) / 3600000));
        campos.m.textContent = dois(Math.floor((falta % 3600000) / 60000));
        campos.s.textContent = dois(Math.floor((falta % 60000) / 1000));
        return true;
    }
    if (atualizar()) {
        var t = setInterval(function () { if (!atualizar()) clearInterval(t); }, 1000);
    }

    /* ---------- Botão de compra aparece no final do vídeo ---------- */
    var cta = document.getElementById('cta');
    var espera = document.getElementById('espera');
    function mostrarCompra() {
        if (!cta.hidden) return;
        cta.hidden = false;
        if (espera) espera.hidden = true;
        try { localStorage.setItem(CHAVE, '1'); } catch (e) {}
    }

    var caixa = document.getElementById('video');
    var video = caixa.querySelector('video');
    var origem = corpo.dataset.video || '';
    var temVideo = origem && origem.indexOf('COLE_') !== 0;
    var jaViu = false;
    try { jaViu = localStorage.getItem(CHAVE) === '1'; } catch (e) {}

    if (!temVideo) {
        // Enquanto o vídeo não foi gravado, a página funciona sem ele.
        caixa.querySelector('.tocar').hidden = true;
        caixa.querySelector('.aviso-sem-video').hidden = false;
        mostrarCompra();
    } else {
        video.src = origem;
        if (jaViu) mostrarCompra();
        var tocar = caixa.querySelector('.tocar');
        var barra = caixa.querySelector('.barra i');
        tocar.addEventListener('click', function () {
            video.play();
            tocar.hidden = true;
        });
        // Pausar/continuar tocando no vídeo; sem barra de avançar.
        video.addEventListener('click', function () {
            if (video.paused) { video.play(); } else { video.pause(); tocar.hidden = false; }
        });
        var ultimo = 0;
        video.addEventListener('timeupdate', function () {
            // Impede pular para frente, mas deixa voltar.
            if (!jaViu && video.currentTime > ultimo + 1.5) { video.currentTime = ultimo; return; }
            ultimo = Math.max(ultimo, video.currentTime);
            if (video.duration) barra.style.width = (100 * video.currentTime / video.duration) + '%';
            if (video.currentTime >= REVELAR_EM) mostrarCompra();
        });
        video.addEventListener('ended', mostrarCompra);
    }

    /* ---------- Aceite das regras antes de pagar ----------
       O botão fica sempre clicável. Sem a caixinha marcada, o clique não segue:
       a caixinha treme, ganha borda vermelha, a tela vai até ela e aparece o aviso. */
    var aceite = document.getElementById('aceite');
    var rotulo = aceite.closest('.aceite');
    var aviso = document.createElement('p');
    aviso.className = 'aviso-aceite';
    aviso.textContent = 'Marque aqui para continuar';
    aviso.hidden = true;
    aviso.setAttribute('role', 'alert');
    rotulo.insertAdjacentElement('afterend', aviso);

    function alertar() {
        rotulo.classList.remove('alerta');
        void rotulo.offsetWidth; // reinicia o tremor a cada clique
        rotulo.classList.add('alerta');
        aviso.hidden = false;
        rotulo.scrollIntoView({ behavior: 'smooth', block: 'center' });
        try { aceite.focus({ preventScroll: true }); } catch (e) {}
    }
    aceite.addEventListener('change', function () {
        if (aceite.checked) { rotulo.classList.remove('alerta'); aviso.hidden = true; }
    });

    document.querySelectorAll('[data-link]').forEach(function (el) {
        var link = el.dataset.link || '';
        var semLink = link.indexOf('COLE_') === 0;
        el.href = semLink ? '#' : link;
        if (semLink && el.classList.contains('link-vista')) {
            // Sem link à vista ainda: leva para o contato em vez de ficar sem ação.
            el.href = '/contato';
            el.textContent = 'Prefere pagar à vista? Fale com a gente';
            semLink = false;
        } else if (semLink) { el.title = 'Link de pagamento ainda não colado'; }
        else { el.target = '_blank'; el.rel = 'noopener'; }
        el.addEventListener('click', function (ev) {
            if (!aceite.checked) { ev.preventDefault(); alertar(); return; }
            if (semLink) ev.preventDefault();
        });
    });

    /* ---------- Perguntas frequentes (acordeão do modelo original) ---------- */
    document.querySelectorAll('.faq-item').forEach(function (item) {
        var q = item.querySelector('.faq-question');
        q.addEventListener('click', function () {
            item.classList.toggle('active');
            var aberto = item.classList.contains('active');
            q.setAttribute('aria-expanded', aberto ? 'true' : 'false');
            item.querySelector('.faq-toggle').textContent = aberto ? '−' : '+';
        });
    });
    /* ---------- Botão de contato flutuante: só depois do topo, para não cobrir o botão de comprar ---------- */
    var flutuante = document.querySelector('.whatsapp');
    var topo = document.querySelector('.hero');
    if (flutuante && topo) {
        var ver = function () { flutuante.classList.toggle('visivel', topo.getBoundingClientRect().bottom < 0); };
        window.addEventListener('scroll', ver, { passive: true });
        ver();
    }
})();
