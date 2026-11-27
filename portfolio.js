/* ─── PORTFÓLIO: monta projetos, certificados e habilidades a partir do dados.js ─── */

(function () {
    if (typeof PROJETOS === 'undefined') return;

    const h = (tag, cls, txt) => {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (txt !== undefined && txt !== '') e.textContent = txt;
        return e;
    };

    function botaoLink(href, cls, icone, texto) {
        const a = h('a', cls);
        a.href = href;
        a.target = '_blank';
        a.rel = 'noopener';
        a.appendChild(h('i', 'ti ' + icone));
        a.appendChild(document.createTextNode(' ' + texto));
        a.addEventListener('click', e => e.stopPropagation());
        return a;
    }

    /* ── PROJETOS ── */
    const listaP = document.getElementById('lista-projetos');
    PROJETOS.forEach(p => {
        const card = h('article', 'proj-card card-entry');
        card.addEventListener('click', () => openProject({
            name: p.nome,
            img: p.imagemModal || p.imagem,
            description: p.descricao,
            techs: p.techs,
            demo: p.demo,
            repo: p.repo
        }));

        const wrap = h('div', 'proj-img-wrap');
        const img = h('img', 'proj-img');
        img.src = p.imagem;
        img.alt = 'Imagem do projeto ' + p.nome;
        img.loading = 'lazy';
        wrap.appendChild(img);

        const body = h('div', 'proj-body');

        const meta = h('div', 'proj-meta');
        meta.appendChild(h('span', 'proj-cat', (p.categoria || '').toUpperCase()));
        const dir = h('div', 'proj-meta-dir');
        if (p.tipo) dir.appendChild(h('span', 'proj-badge', p.tipo));
        if (p.data) {
            const d = h('span', 'proj-data');
            d.appendChild(h('i', 'ti ti-calendar'));
            d.appendChild(document.createTextNode(' ' + p.data));
            dir.appendChild(d);
        }
        meta.appendChild(dir);

        const tags = h('div', 'proj-tags');
        (p.techs || []).forEach(t => tags.appendChild(h('span', 'tag', t)));

        const acoes = h('div', 'proj-actions');
        if (p.demo) acoes.appendChild(botaoLink(p.demo, 'modal-link-btn modal-link-btn--primary', 'ti-external-link', 'Demo ao vivo'));
        if (p.repo) acoes.appendChild(botaoLink(p.repo, 'modal-link-btn', 'ti-brand-github', 'GitHub'));

        body.append(meta, h('h3', 'proj-titulo', p.nome), h('p', 'proj-desc', p.resumo || p.descricao), tags, acoes);
        card.append(wrap, body);
        listaP.appendChild(card);
    });

    /* ── CERTIFICADOS (só informações; imagem abre ao clicar) ── */
    const listaC = document.getElementById('lista-certificados');
    CERTIFICADOS.forEach(c => {
        const card = h('article', 'cert-card card-entry');

        const ic = h('div', 'cert-icone');
        ic.appendChild(h('i', 'ti ' + (c.icone || 'ti-award')));

        card.append(ic, h('h3', 'cert-titulo', c.titulo));
        if (c.instituicao) card.appendChild(h('p', 'cert-inst', c.instituicao));
        if (c.data) card.appendChild(h('p', 'cert-data', c.data));

        if (c.link || c.imagem) {
            const btn = h('button', 'cert-link', 'Ver certificado');
            btn.type = 'button';
            btn.addEventListener('click', () => {
                if (c.link) window.open(c.link, '_blank', 'noopener');
                else openCert({ name: c.titulo, img: c.imagem });
            });
            card.appendChild(btn);
        }
        listaC.appendChild(card);
    });

    /* ── HABILIDADES ── */
    const listaH = document.getElementById('lista-habilidades');
    HABILIDADES.forEach(s => {
        const card = h('div', 'skill-card card-entry');
        card.append(h('i', 'ti ' + s.icone), h('span', '', s.nome));
        listaH.appendChild(card);
    });
})();