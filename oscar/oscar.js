/* =========================================================================
   Oscar ATOS ONE 2026 — núcleo compartilhado (votação, painel e telão)
   -------------------------------------------------------------------------
   - Firebase próprio do Oscar: config.js desta pasta (window.OSCAR_FIREBASE).
     Não usa nada da gincana (nem o config.js, nem o projeto do Firebase).
   - Sem Firebase configurado, roda em MODO DEMONSTRAÇÃO: os dados ficam
     só neste navegador (bom para testar o visual).
   - Dados no Firebase:  oscar/<evento>/config  e  oscar/<evento>/votos
     O evento padrão é "2026". Para testar sem mexer na votação real,
     use ?evento=teste no fim do link (votação, painel e telão).
   ========================================================================= */
(function () {
  "use strict";

  const FB_VERSAO = "10.12.2";
  const EVENTO_PADRAO = "2026";

  /* ---------------------------------------------------------------------
     Categorias (texto exatamente como na lista do Oscar ATOS ONE 2026).
     O número de cada categoria é a chave do voto: não renumere depois
     que a votação abrir. Para tirar categorias, use o painel (Categorias).
     --------------------------------------------------------------------- */
  const SECOES = [
    { id: "resenha", titulo: "Personalidade e resenha", icone: "mascara", cor: "#ff7a2f", itens: [
      [1, "Quem mais fica na cozinha?"],
      [2, "Quem mais come nos eventos?"],
      [3, "Quem mais canta alto sem saber a letra?"],
      [4, "Quem mais sabe os avisos antes de todo mundo?"],
      [5, "Quem mais manda mensagem no grupo?"],
      [6, "Quem mais manda áudio gigante?"],
      [7, "Quem mais fala “já estou chegando”, mas ainda está em casa?"],
      [8, "Quem mais faz amizade com os visitantes?"],
      [9, "Quem mais é competitivo nas brincadeiras?"],
      [10, "Quem mais leva tudo a sério?"],
      [11, "Quem mais faz todo mundo rir?"],
      [12, "Quem mais tem cara de líder?"],
      [13, "Quem mais provavelmente vai ser pastor?"],
      [14, "Quem mais provavelmente vai ser missionário?"],
      [15, "Quem mais vai continuar na igreja daqui a 50 anos?"],
      [16, "Quem mais tem potencial para virar famoso?"],
      [17, "Quem mais é o conselheiro de todo mundo?"],
      [18, "Quem mais dá os melhores conselhos?"],
      [19, "Quem mais tem um versículo para qualquer situação?"],
      [20, "Quem mais anima qualquer programação?"],
      [21, "Quem mais foi aos cultos?"],
      [22, "Quem mais participou das dinâmicas?"],
      [23, "Quem mais animou no momento da celebração?"],
      [24, "Quem foi o mais quieto do ano?"],
      [25, "Quem mais fica falando que vai embora, mas nunca vai?"],
      [26, "Quem mais chega atrasado?"],
      [27, "Quem mais ri nas horas erradas?"],
      [28, "Quem mais faz bagunça e depois fica quietinho?"],
      [29, "Quem mais vive com fome na igreja?"],
      [30, "Quem mais tem uma risada impossível de ignorar?"],
      [31, "Quem mais transforma qualquer assunto em piada?"],
      [32, "Quem mais vive olhando o celular?"],
      [33, "Quem mais visualiza e não responde?"],
      [34, "Quem mais tira foto de tudo?"],
      [35, "Quem mais aparece nos stories?"],
      [36, "Quem mais manda figurinha no grupo?"],
      [37, "Quem mais grava vídeos sem avisar?"],
      [38, "Quem mais sabe de tudo que acontece nos bastidores?"]
    ] },
    { id: "marcante", titulo: "Personalidade marcante", icone: "oculos", cor: "#ff5a76", itens: [
      [39, "Quem mais parece bravo, mas é gente boa?"],
      [40, "Quem mais fala pelos cotovelos?"],
      [41, "Quem mais é difícil de entender?"],
      [42, "Quem mais muda de humor rapidamente?"],
      [43, "Quem mais tem energia de criança?"],
      [44, "Quem mais é dramático?"],
      [45, "Quem mais é coração mole?"],
      [46, "Quem mais faz amizade em cinco minutos?"],
      [47, "Quem mais parece que não está prestando atenção, mas sabe de tudo?"],
      [48, "Quem mais tem um talento escondido?"],
      [49, "Quem mais dá medo quando fica bravo?"],
      [50, "Quem mais ameaça bater, mas não bate em ninguém?"],
      [51, "Quem tem a cara mais fechada da igreja?"],
      [52, "Quem tem o olhar que coloca ordem em todo mundo?"],
      [53, "Quem mais gosta de mandar?"],
      [54, "Quem mais parece segurança do ATOS ONE?"],
      [55, "Quem mais impõe respeito só de chegar?"],
      [56, "Quem mais tem jeito de chefe?"],
      [57, "Quem mais é pavio curto?"],
      [58, "Quem mais reclama de tudo?"],
      [59, "Quem mais fala que vai resolver na conversa, mas já está com a cara fechada?"]
    ] },
    { id: "lideranca", titulo: "Liderança e ministério", icone: "coroa", cor: "#f5c451", itens: [
      [60, "Quem tem mais perfil de líder?"],
      [61, "Quem nasceu para estar à frente?"],
      [62, "Quem mais sabe organizar uma equipe?"],
      [63, "Quem mais consegue colocar ordem na bagunça?"],
      [64, "Quem mais tem voz de autoridade?"],
      [65, "Quem mais sabe motivar as pessoas?"],
      [66, "Quem mais assume a responsabilidade quando ninguém quer?"],
      [67, "Quem mais tem potencial para liderar o ATOS ONE?"],
      [68, "Quem mais demonstra vontade de servir?"],
      [69, "Quem mais chega cedo para ajudar?"],
      [70, "Quem mais fica até o último minuto na igreja?"],
      [71, "Quem mais convida pessoas para o culto?"],
      [72, "Quem mais está sempre disposto a ajudar?"],
      [73, "Quem mais se emociona durante o louvor?"],
      [74, "Quem mais conhece todos os louvores?"],
      [75, "Quem mais tem cara de ministro de louvor?"],
      [76, "Quem mais surpreendeu espiritualmente neste ano?"]
    ] },
    { id: "reconhecimento", titulo: "Reconhecimento", icone: "coracao", cor: "#ff9bb5", itens: [
      [77, "Quem mais acolheu pessoas novas neste ano?"],
      [78, "Quem mais foi exemplo de amizade?"],
      [79, "Quem mais cresceu durante o ano?"],
      [80, "Quem mais inspira outras pessoas?"],
      [81, "Quem mais fez diferença na vida de alguém?"],
      [82, "Quem mais merece um abraço de reconhecimento?"],
      [83, "Quem mais surpreendeu a todos?"],
      [84, "Quem mais representa o espírito do ATOS ONE?"],
      [85, "Quem mais tem um coração disposto a servir?"],
      [86, "Quem mais transmite alegria por onde passa?"]
    ] },
    { id: "especial", titulo: "Oscar especial", icone: "microfone", cor: "#ffe08a", itens: [
      [87, "Oscar de melhor presença de palco."],
      [88, "Oscar de melhor dançarino(a) da celebração."],
      [89, "Oscar de melhor voz do chuveiro."],
      [90, "Oscar de melhor ator ou atriz nas dinâmicas."],
      [91, "Oscar de melhor participação nos eventos."],
      [92, "Oscar de melhor figurino do ano."],
      [93, "Oscar de melhor bordão do ano."],
      [94, "Oscar de melhor dupla inseparável.", { dupla: true }],
      [95, "Oscar de melhor resenha do ano."],
      [96, "Oscar de revelação do ATOS ONE."],
      [97, "Oscar de melhor do Espada para o Ar."],
      [98, "Oscar de pessoa mais inesquecível do ATOS ONE."]
    ] },
    { id: "extras", titulo: "Categorias extras", icone: "chama", cor: "#ff3b10", itens: [
      [99, "Quem tem mais chances de casar primeiro?"],
      [100, "Quem tem mais chances de virar cantor famoso?"],
      [101, "Quem tem mais chances de aparecer na televisão?"],
      [102, "Quem tem mais chances de esquecer o próprio aniversário?"],
      [103, "Quem tem mais chances de organizar um evento inteiro?"],
      [104, "Quem tem mais chances de viajar em uma missão?"],
      [105, "Quem tem mais chances de continuar sendo o mesmo daqui a 20 anos?"],
      [106, "Quem tem mais chances de chegar ao baile com uma entrada triunfal?"]
    ] }
  ];

  // A categoria que fecha a noite no telão (ordem "Noite de gala")
  const GRAN_FINAL = 97;

  const chaveDe = (id) => "c" + String(id).padStart(3, "0");
  const CATEGORIAS = [];
  SECOES.forEach((s, si) => {
    s.indice = si;
    s.cats = s.itens.map(([id, texto, extra]) => {
      const c = { id, chave: chaveDe(id), texto, titulo: texto.replace(/\.\s*$/, ""), secao: s, dupla: !!(extra && extra.dupla), pos: 0 };
      CATEGORIAS.push(c);
      return c;
    });
    s.cats.forEach((c, i) => { c.pos = i; });
  });
  const POR_CHAVE = new Map(CATEGORIAS.map((c) => [c.chave, c]));

  /* ---------------------------- utilidades ---------------------------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const normalizar = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const limparNome = (s) => String(s || "").replace(/[&+<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 40).trim();
  const SEP_DUPLA = " & ";
  const ordenarNomes = (a, b) => a.localeCompare(b, "pt-BR", { sensitivity: "base" });

  function juntarDupla(a, b) { return [limparNome(a), limparNome(b)].sort(ordenarNomes).join(SEP_DUPLA); }
  function chaveVoto(nome) {
    const s = String(nome || "");
    if (s.indexOf("&") >= 0) return s.split("&").map(normalizar).filter(Boolean).sort().join(" & ");
    return normalizar(s);
  }
  function iniciais(nome) {
    const p = normalizar(nome).split(" ").filter(Boolean);
    if (!p.length) return "?";
    return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : (p[0][1] || ""))).toUpperCase();
  }
  const CORES_NOMES = ["#f5c451", "#ff7a2f", "#ff5a76", "#c792ff", "#62c6ff", "#57d39a", "#ffd27a", "#ff9bb5", "#f09a5c", "#9fe3d0"];
  function corDoNome(nome) {
    let h = 2166136261;
    const s = normalizar(nome);
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return CORES_NOMES[(h >>> 0) % CORES_NOMES.length];
  }
  function rgba(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }
  function restante(ms) {
    if (ms <= 0) return "agora";
    const m = Math.floor(ms / 60000);
    const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mi = m % 60;
    if (d > 0) return `${d}d ${h}h`;
    if (h > 0) return `${h}h ${String(mi).padStart(2, "0")}min`;
    if (m > 0) return `${mi}min`;
    return "menos de 1 min";
  }
  function dataHora(ts) {
    const d = new Date(ts);
    const p = (n) => String(n).padStart(2, "0");
    return `${p(d.getDate())}/${p(d.getMonth() + 1)} às ${p(d.getHours())}:${p(d.getMinutes())}`;
  }
  const reduzMovimento = () => !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const tamanhoTexto = (t) => (t.length <= 34 ? "curto" : t.length <= 56 ? "medio" : "longo");

  const guarda = {
    ler(k) { try { const v = localStorage.getItem(k); return v == null ? null : JSON.parse(v); } catch (e) { return null; } },
    gravar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    apagar(k) { try { localStorage.removeItem(k); } catch (e) { /* sem armazenamento */ } }
  };

  function evento() {
    const p = new URLSearchParams(location.search).get("evento");
    return p && /^[a-z0-9-]{2,30}$/.test(p) ? p : EVENTO_PADRAO;
  }
  function link(pagina, ev) {
    const u = new URL(pagina, location.href);
    u.search = ""; u.hash = "";
    if (ev && ev !== EVENTO_PADRAO) u.searchParams.set("evento", ev);
    return u.href;
  }
  function gerarId(n) {
    const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    const buf = new Uint32Array(n);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(buf);
    else for (let i = 0; i < n; i++) buf[i] = Math.floor(Math.random() * 4294967296);
    let s = "";
    for (let i = 0; i < n; i++) s += A[buf[i] % 62];
    return s;
  }
  // Código anônimo deste celular: um voto por categoria por aparelho
  function idAparelho() {
    let id = guarda.ler("oscar-aparelho");
    if (typeof id !== "string" || !/^[A-Za-z0-9]{16,40}$/.test(id)) { id = gerarId(22); guarda.gravar("oscar-aparelho", id); }
    return id;
  }

  /* ------------------------------ ícones ------------------------------ */
  const ICONES = {
    mascara: '<path d="M4 4.5c4.6 2 11.4 2 16 0V11a8 8 0 0 1-16 0z"/><path d="M8.3 9.6c.6-.6 1.6-.6 2.2 0M13.5 9.6c.6-.6 1.6-.6 2.2 0"/><path d="M8.4 13.3c1.9 2.1 5.3 2.1 7.2 0"/>',
    oculos: '<path d="M2.5 9h19"/><path d="M3.4 9l.9 4.6A2.9 2.9 0 0 0 7.2 16h1.3a2.9 2.9 0 0 0 2.8-2.2L12 9l.7 4.8a2.9 2.9 0 0 0 2.8 2.2h1.3a2.9 2.9 0 0 0 2.9-2.4l.9-4.6"/>',
    coroa: '<path d="M3.5 8.5l4.2 3.8L12 5l4.3 7.3 4.2-3.8-1.8 9.5H5.3z"/><path d="M5.5 21h13"/>',
    coracao: '<path d="M12 20.2s-7.3-4.4-9.3-8.8C1.2 8.1 3.1 4.6 6.6 4.6c2.2 0 3.7 1.3 5.4 3.3 1.7-2 3.2-3.3 5.4-3.3 3.5 0 5.4 3.5 3.9 6.8-2 4.4-9.3 8.8-9.3 8.8z"/>',
    microfone: '<rect x="9" y="2.8" width="6" height="11" rx="3"/><path d="M5.2 11a6.8 6.8 0 0 0 13.6 0"/><path d="M12 17.8V21M8.6 21h6.8"/>',
    chama: '<path d="M12 21.8c4.1 0 7-2.8 7-6.8 0-3.5-2.3-5.6-3.6-8.1-.5 2-1.6 3.2-2.9 3.7.4-3.3-1-6.4-3.5-8.6.1 3.4-1.9 5.6-3.5 7.6C4.3 11.3 5 13.3 5 15c0 4 2.9 6.8 7 6.8z"/>',
    trofeu: '<path d="M7.5 3.5h9v5.2a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 5.5H4.8a3 3 0 0 0 3 4.3M16.5 5.5h2.7a3 3 0 0 1-3 4.3"/><path d="M12 13.2v3.6M8.3 20.5h7.4M9.6 16.8h4.8v3.7H9.6z"/>',
    estrela: '<path d="M12 3.2l2.6 5.5 6 .7-4.4 4.1 1.2 5.9L12 16.5l-5.4 2.9 1.2-5.9-4.4-4.1 6-.7z"/>',
    check: '<path d="M5 12.6l4.4 4.4L19.2 7.3"/>',
    busca: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="M20 20l-4.4-4.4"/>',
    grade: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>',
    esquerda: '<path d="M14.5 5.5L8 12l6.5 6.5"/>',
    direita: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
    fechar: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    mais: '<path d="M12 5v14M5 12h14"/>',
    copiar: '<rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2.5"/><path d="M15.5 8.5V6.2A2.2 2.2 0 0 0 13.3 4H6.2A2.2 2.2 0 0 0 4 6.2v7.1a2.2 2.2 0 0 0 2.2 2.2h2.3"/>',
    cadeado: '<rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5"/>',
    olho: '<path d="M2.5 12S6 5.6 12 5.6 21.5 12 21.5 12 18 18.4 12 18.4 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    olhoFechado: '<path d="M4 4l16 16"/><path d="M9.9 5.9A9.6 9.6 0 0 1 12 5.6c6 0 9.5 6.4 9.5 6.4a17 17 0 0 1-3 3.8M6.4 7.3A16.5 16.5 0 0 0 2.5 12s3.5 6.4 9.5 6.4a9.1 9.1 0 0 0 4.2-1"/><path d="M10 10.1a3 3 0 0 0 4 4"/>',
    baixar: '<path d="M12 4v11M7.2 10.6L12 15.4l4.8-4.8M5 20h14"/>',
    telaCheia: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    som: '<path d="M4 9.5v5h3.5L12 18.6V5.4L7.5 9.5z"/><path d="M15.6 9a4.2 4.2 0 0 1 0 6M18.2 6.5a7.8 7.8 0 0 1 0 11"/>',
    mudo: '<path d="M4 9.5v5h3.5L12 18.6V5.4L7.5 9.5z"/><path d="M16 9.6l4.8 4.8M20.8 9.6L16 14.4"/>',
    sair: '<path d="M14.5 4H18a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3.5"/><path d="M10 7.5L5.5 12l4.5 4.5M5.8 12H15"/>',
    link: '<path d="M10 14a4.2 4.2 0 0 0 6 0l3-3a4.2 4.2 0 0 0-6-6l-1 1"/><path d="M14 10a4.2 4.2 0 0 0-6 0l-3 3a4.2 4.2 0 0 0 6 6l1-1"/>',
    pessoas: '<circle cx="9" cy="8.5" r="3.3"/><path d="M3 19.5a6 6 0 0 1 12 0"/><path d="M15.5 5.6a3.2 3.2 0 0 1 0 6.2M17.5 14.2a5.8 5.8 0 0 1 3.5 5.3"/>',
    urna: '<path d="M4.5 11.5h15V20H4.5z"/><path d="M8 11.5V6.2l5.6-2.2 2.4 6.1"/><path d="M9.5 15h5"/>',
    lixo: '<path d="M4.5 7h15M9.5 7V4.8h5V7M6.5 7l.9 12.2h9.2L17.5 7"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    tela: '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M8.5 20h7M12 16.5V20"/>',
    qr: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2.5v2.5H14zM17.5 17.5H20V20h-2.5zM14 20h1M20 14v1"/>',
    relogio: '<circle cx="12" cy="12.5" r="8"/><path d="M12 8.5v4.2l2.8 1.8"/>',
    envelope: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.6 7l8.4 6.4L20.4 7"/>',
    lista: '<path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="4.8" cy="6.5" r="1"/><circle cx="4.8" cy="12" r="1"/><circle cx="4.8" cy="17.5" r="1"/>',
    misturar: '<path d="M3.5 7h3.2c2.6 0 4 1.3 5.3 5s2.7 5 5.3 5h3.2"/><path d="M3.5 17h3.2c1.5 0 2.6-.4 3.5-1.4M20.5 7h-3.2c-1.5 0-2.6.4-3.5 1.4"/><path d="M18 4.5L20.5 7 18 9.5M18 14.5l2.5 2.5-2.5 2.5"/>'
  };
  function icone(nome, cls) {
    return `<svg class="ic${cls ? " " + cls : ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONES[nome] || ""}</svg>`;
  }

  /* -------------------- desenhos dourados (SVG) -------------------- */
  function defs() {
    if (document.getElementById("oscar-defs")) return;
    const d = document.createElement("div");
    d.innerHTML = `<svg id="oscar-defs" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>
      <linearGradient id="oscar-ouro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2c6"/><stop offset=".38" stop-color="#f5c451"/><stop offset=".72" stop-color="#c38d2f"/><stop offset="1" stop-color="#8a5c17"/></linearGradient>
      <linearGradient id="oscar-ouro-claro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff6d8"/><stop offset=".55" stop-color="#ffd978"/><stop offset="1" stop-color="#e8ae3e"/></linearGradient>
      <linearGradient id="oscar-ouro-escuro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e0a540"/><stop offset=".6" stop-color="#b17a24"/><stop offset="1" stop-color="#7c5214"/></linearGradient>
      <linearGradient id="oscar-ouro-h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5c17"/><stop offset=".3" stop-color="#f5c451"/><stop offset=".5" stop-color="#fff2c6"/><stop offset=".72" stop-color="#d9a238"/><stop offset="1" stop-color="#7c5214"/></linearGradient>
    </defs></svg>`;
    document.body.appendChild(d.firstElementChild);
  }
  let LOURO = "";
  function louro() {
    if (LOURO) return LOURO;
    const cx = 60, cy = 60, r = 47, n = 8;
    const folha = "M0 0C4.6-4.7 11.2-4.9 17.2 0C11.2 4.9 4.6 4.7 0 0Z";
    const p = (v) => v.toFixed(1);
    let folhas = "";
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const th = (102 + t * 126) * Math.PI / 180;
      const x = cx + r * Math.cos(th), y = cy + r * Math.sin(th);
      const tang = Math.atan2(Math.cos(th), -Math.sin(th)) * 180 / Math.PI;
      const k = 1 - t * 0.34;
      folhas += `<path d="${folha}" transform="translate(${p(x)} ${p(y)}) rotate(${p(tang - 34)}) scale(${k.toFixed(2)})"/>`;
      folhas += `<path d="${folha}" transform="translate(${p(x)} ${p(y)}) rotate(${p(tang + 30)}) scale(${(k * 0.9).toFixed(2)})"/>`;
    }
    const a0 = 98 * Math.PI / 180, a1 = 232 * Math.PI / 180;
    const haste = `<path d="M${p(cx + r * Math.cos(a0))} ${p(cy + r * Math.sin(a0))}A${r} ${r} 0 0 1 ${p(cx + r * Math.cos(a1))} ${p(cy + r * Math.sin(a1))}" fill="none" stroke="url(#oscar-ouro)" stroke-width="1.6" stroke-linecap="round"/>`;
    const ramo = `${haste}<g fill="url(#oscar-ouro)">${folhas}</g>`;
    LOURO = `<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false"><g>${ramo}</g><g transform="translate(120 0) scale(-1 1)">${ramo}</g></svg>`;
    return LOURO;
  }
  function estatueta(cls) {
    const cx = 50, cy = 44, R = 35, r = 14.5;
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5;
      const raio = i % 2 ? r : R;
      pts.push([cx + raio * Math.cos(a), cy + raio * Math.sin(a)]);
    }
    let facetas = "";
    for (let i = 0; i < 10; i++) {
      const a = pts[i], b = pts[(i + 1) % 10];
      facetas += `<path d="M${cx} ${cy}L${a[0].toFixed(2)} ${a[1].toFixed(2)}L${b[0].toFixed(2)} ${b[1].toFixed(2)}Z" fill="url(#oscar-ouro-${i % 2 ? "escuro" : "claro"})"/>`;
    }
    return `<svg class="estatueta${cls ? " " + cls : ""}" viewBox="0 0 100 170" aria-hidden="true" focusable="false">
      <ellipse cx="50" cy="161" rx="36" ry="5" fill="rgba(0,0,0,.5)"/>
      <path d="M45.5 84h9l3.2 42h-15.4z" fill="url(#oscar-ouro-h)"/>
      <circle cx="50" cy="81" r="7.5" fill="url(#oscar-ouro)"/>
      <rect x="31" y="124" width="38" height="10" rx="2" fill="url(#oscar-ouro-h)"/>
      <rect x="22" y="133" width="56" height="23" rx="3" fill="#140f0e" stroke="url(#oscar-ouro-h)" stroke-width="2.2"/>
      <rect x="33" y="141" width="34" height="7" rx="1.5" fill="url(#oscar-ouro-h)"/>
      <g class="estrela">${facetas}</g>
    </svg>`;
  }

  /* ------------------- palco: holofotes e brilhos ------------------- */
  function montarPalco(op) {
    const o = Object.assign({ holofotes: 3, brilhos: 26 }, op || {});
    let f = document.querySelector(".fundo");
    if (!f) {
      f = document.createElement("div");
      f.className = "fundo";
      f.setAttribute("aria-hidden", "true");
      document.body.prepend(f);
    }
    const luzes = [
      { x: "8%", de: "-30deg", ate: "4deg", dur: "12s", atraso: "-3s" },
      { x: "92%", de: "-4deg", ate: "30deg", dur: "13s", atraso: "-8s" },
      { x: "50%", de: "-20deg", ate: "20deg", dur: "17s", atraso: "-2s" },
      { x: "28%", de: "-12deg", ate: "22deg", dur: "15s", atraso: "-11s" }
    ];
    let html = "";
    luzes.slice(0, o.holofotes).forEach((l) => {
      html += `<div class="holofote" style="--x:${l.x};--de:${l.de};--ate:${l.ate};--dur:${l.dur};--atraso:${l.atraso}"></div>`;
    });
    html += '<div class="brilhos">';
    for (let i = 0; i < o.brilhos; i++) {
      const t = 3 + Math.random() * 8;
      html += `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 100).toFixed(1)}%;--t:${t.toFixed(1)}px;--d:${(2.8 + Math.random() * 4.5).toFixed(1)}s;--a:${(-Math.random() * 7).toFixed(1)}s;--o:${(0.4 + Math.random() * 0.55).toFixed(2)}"></i>`;
    }
    html += "</div>";
    f.innerHTML = html;
    defs();
    return f;
  }

  /* ------------------------------ confete ------------------------------ */
  const Confete = (() => {
    let tela = null, ctx = null, parts = [], rodando = false, W = 0, H = 0, chuvaAte = 0;
    const CORES = ["#f5c451", "#ffe8a8", "#d9a536", "#fff3cf", "#ff3b10", "#ff7a2f", "#ffffff", "#c38d2f"];
    function preparar() {
      tela = document.getElementById("confete");
      if (!tela) { tela = document.createElement("canvas"); tela.id = "confete"; tela.setAttribute("aria-hidden", "true"); document.body.appendChild(tela); }
      ctx = tela.getContext("2d");
      medir();
      window.addEventListener("resize", medir);
    }
    function medir() {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = window.innerWidth; H = window.innerHeight;
      tela.width = Math.round(W * dpr); tela.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function nova(x, y, vx, vy, g) {
      return { x, y, vx, vy, g, w: 6 + Math.random() * 7, h: 3 + Math.random() * 5, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.34,
        cor: CORES[(Math.random() * CORES.length) | 0], vida: 0, max: 150 + Math.random() * 110, osc: Math.random() * 6.28, brilho: Math.random() < 0.22 };
    }
    function disparar(op) {
      if (!ctx) preparar();
      const o = Object.assign({ x: W / 2, y: H / 2, n: 90, forca: 10, abertura: Math.PI * 2, angulo: -Math.PI / 2, gravidade: 0.22 }, op || {});
      let n = o.n;
      if (reduzMovimento()) n = Math.min(n, 16);
      if (parts.length > 900) n = Math.min(n, 30);
      for (let i = 0; i < n; i++) {
        const a = o.angulo + (Math.random() - 0.5) * o.abertura;
        const v = o.forca * (0.4 + Math.random() * 0.8);
        parts.push(nova(o.x, o.y, Math.cos(a) * v, Math.sin(a) * v, o.gravidade * (0.75 + Math.random() * 0.55)));
      }
      ligar();
    }
    function chuva(ms) {
      if (!ctx) preparar();
      if (reduzMovimento()) return;
      chuvaAte = performance.now() + (ms || 2500);
      ligar();
    }
    function ligar() { if (!rodando) { rodando = true; requestAnimationFrame(passo); } }
    function passo(t) {
      if (t < chuvaAte) for (let i = 0; i < 4; i++) parts.push(nova(Math.random() * W, -12, (Math.random() - 0.5) * 2, 1.5 + Math.random() * 2.5, 0.05 + Math.random() * 0.05));
      ctx.clearRect(0, 0, W, H);
      parts = parts.filter((p) => p.vida < p.max && p.y < H + 30);
      for (const p of parts) {
        p.vida++;
        p.vx *= 0.985; p.vy = p.vy * 0.985 + p.g;
        p.x += p.vx + Math.sin(p.osc + p.vida * 0.07) * 0.7; p.y += p.vy; p.r += p.vr;
        ctx.globalAlpha = Math.min(1, (p.max - p.vida) / 35);
        ctx.fillStyle = p.cor;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        if (p.brilho) { ctx.beginPath(); ctx.arc(0, 0, p.h * 0.5, 0, 6.283); ctx.fill(); }
        else { ctx.scale(1, Math.cos(p.vida * 0.16 + p.osc)); ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); }
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      if (parts.length || t < chuvaAte) requestAnimationFrame(passo);
      else { rodando = false; ctx.clearRect(0, 0, W, H); }
    }
    function deElemento(el, op) {
      const r = el.getBoundingClientRect();
      disparar(Object.assign({ x: r.left + r.width / 2, y: r.top + r.height / 2, n: 34, forca: 6.5 }, op || {}));
    }
    function parar() { chuvaAte = 0; }
    return { disparar, chuva, deElemento, parar };
  })();

  /* ------------------------- carregar scripts ------------------------- */
  const carregados = {};
  function carregar(src, ms) {
    if (carregados[src]) return carregados[src];
    carregados[src] = new Promise((ok, falha) => {
      const s = document.createElement("script");
      s.src = src; s.async = false;
      const t = setTimeout(() => { delete carregados[src]; falha(new Error("tempo esgotado: " + src)); }, ms || 20000);
      s.onload = () => { clearTimeout(t); ok(); };
      s.onerror = () => { clearTimeout(t); delete carregados[src]; s.remove(); falha(new Error("falha ao carregar: " + src)); };
      document.head.appendChild(s);
    });
    return carregados[src];
  }
  async function qr(el, texto, tamanho) {
    await carregar("https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js");
    el.innerHTML = "";
    /* global QRCode */
    new QRCode(el, { text: texto, width: tamanho, height: tamanho, colorDark: "#0b0809", colorLight: "#ffffff", correctLevel: QRCode.CorrectLevel.M });
    el.removeAttribute("title");
  }

  /* --------------------------- fases e listas --------------------------- */
  function fase(config, agora) {
    if (!config) return "carregando";
    if (config.fase === "aberta") return typeof config.fecha === "number" && config.fecha <= agora ? "encerrada" : "aberta";
    if (config.fase === "encerrada") return "encerrada";
    return "breve";
  }
  function listaIndicados(config) {
    const vistos = new Set();
    const out = [];
    String((config && config.indicados) || "").split(/\r?\n/).forEach((linha) => {
      const n = limparNome(linha);
      const k = normalizar(n);
      if (!k || vistos.has(k)) return;
      vistos.add(k);
      out.push(n);
    });
    return out.sort(ordenarNomes);
  }
  /* Categorias editadas no painel: config.extras guarda um JSON com
     { textos: { c001: "novo texto" }, novas: [ { id: 107, texto, secao, dupla } ] } */
  function edicoes(config) {
    try {
      const e = JSON.parse((config && config.extras) || "{}") || {};
      return { textos: e.textos && typeof e.textos === "object" ? e.textos : {}, novas: Array.isArray(e.novas) ? e.novas : [] };
    } catch (err) { return { textos: {}, novas: [] }; }
  }
  const cacheTodas = new Map();
  function todas(config) {
    const k = String((config && config.extras) || "");
    if (cacheTodas.has(k)) return cacheTodas.get(k);
    const ed = edicoes(config);
    const lista = [];
    SECOES.forEach((s) => {
      s.cats.forEach((c) => {
        const t = String(ed.textos[c.chave] || "").trim();
        lista.push(t ? Object.assign({}, c, { texto: t, titulo: t.replace(/\.\s*$/, ""), editada: true, original: c.texto }) : c);
      });
      ed.novas.filter((n) => n && n.secao === s.id && Number(n.id) > 0 && Number(n.id) < 1000 && String(n.texto || "").trim()).forEach((n) => {
        const t = String(n.texto).trim();
        lista.push({ id: Number(n.id), chave: chaveDe(n.id), texto: t, titulo: t.replace(/\.\s*$/, ""), secao: s, dupla: !!n.dupla, nova: true, pos: 0 });
      });
    });
    if (cacheTodas.size > 20) cacheTodas.clear();
    cacheTodas.set(k, lista);
    return lista;
  }
  function ocultas(config) {
    const validas = new Set(todas(config).map((c) => c.chave));
    return new Set(String((config && config.ocultas) || "").split(",").map((s) => s.trim()).filter((s) => validas.has(s)));
  }
  function visiveis(config) {
    const o = ocultas(config);
    return todas(config).filter((c) => !o.has(c.chave));
  }
  const aceitaDigitado = (config) => !config || config.nomesLivres !== false;

  /* ------------------------------ apuração ------------------------------ */
  function maisUsada(mapa) {
    let melhor = "", n = -1;
    mapa.forEach((qt, nome) => { if (qt > n || (qt === n && nome.localeCompare(melhor, "pt-BR") < 0)) { melhor = nome; n = qt; } });
    return melhor;
  }
  // "tia rose" ou "TIA ROSE" viram "Tia Rose"; nomes já com maiúsculas ficam como estão
  const MINUSCULAS = new Set(["de", "da", "do", "das", "dos", "e"]);
  function capitalizar(nome) {
    const s = String(nome || "");
    if (s !== s.toLowerCase() && s !== s.toUpperCase()) return s;
    return s.toLowerCase().split(" ").map((p, i) => (i > 0 && MINUSCULAS.has(p) ? p : p.charAt(0).toUpperCase() + p.slice(1))).join(" ");
  }
  /* Juntar nomes (cartão do painel): config.apelidos, uma regra por linha
       Analu, Ana Luisa = Ana Luiza        variações contam como o nome certo
       Alisson E Kemilly = Alisson + Kemilly   um voto com dois nomes vale para os dois
       # linha começando com # é ignorada
     Sem regra, um voto tipo "Fulano e Ciclano" já é dividido sozinho quando os
     dois nomes existem em outros votos ou na lista. */
  const cacheRegras = new Map();
  function regrasApelidos(config) {
    const txt = String((config && config.apelidos) || "");
    if (cacheRegras.has(txt)) return cacheRegras.get(txt);
    const mapa = new Map(), divide = new Map(), alvos = [];
    txt.split(/\r?\n/).forEach((linha) => {
      const l = linha.trim();
      if (!l || l.charAt(0) === "#") return;
      const i = l.indexOf("=");
      if (i < 0) return;
      const destinos = l.slice(i + 1).split("+").map(limparNome).filter(Boolean);
      if (!destinos.length) return;
      l.slice(0, i).split(/[,;]/).forEach((v) => {
        const k = normalizar(v);
        if (!k) return;
        if (destinos.length > 1) divide.set(k, destinos); else mapa.set(k, destinos[0]);
      });
      destinos.forEach((d) => alvos.push(d));
    });
    const r = { mapa, divide, alvos };
    if (cacheRegras.size > 10) cacheRegras.clear();
    cacheRegras.set(txt, r);
    return r;
  }
  const SEPARA = /\s*(?:&|\+|\/|,|;)\s*|\s+e\s+/i;
  function unicos(lista) {
    const vistos = new Set();
    return lista.filter((n) => { const k = normalizar(n); if (!k || vistos.has(k)) return false; vistos.add(k); return true; });
  }
  // Prepara a interpretação dos votos: devolve partes(bruto, categoria) -> nomes que recebem o voto
  function interpretador(votos, config) {
    const oficiais = new Map(listaIndicados(config).map((n) => [normalizar(n), n]));
    const regras = regrasApelidos(config);
    // "= -" na regra descarta o voto (ex.: Todos, Não sei = -)
    const resolver = (nome) => {
      const alvo = regras.mapa.get(normalizar(nome)) || nome;
      if (alvo === "-" || !normalizar(alvo)) return null;
      return oficiais.get(normalizar(alvo)) || alvo;
    };
    const conhecidos = new Set(oficiais.keys());
    regras.alvos.forEach((a) => { const r = resolver(a); if (r) conhecidos.add(normalizar(r)); });
    todas(config).forEach((c) => {
      if (c.dupla) return;
      const v = (votos && votos[c.chave]) || {};
      Object.keys(v).forEach((ap) => {
        const b = v[ap];
        if (typeof b === "string" && !SEPARA.test(b)) { const r = resolver(limparNome(b)); if (r) conhecidos.add(normalizar(r)); }
      });
    });
    function partes(bruto, c) {
      if (typeof bruto !== "string" || !normalizar(bruto)) return [];
      if (c.dupla) {
        const ps = unicos(bruto.split("&").map(limparNome).filter(Boolean).map(resolver).filter(Boolean));
        return ps.length ? [ps.sort(ordenarNomes).join(SEP_DUPLA)] : [];
      }
      const k = normalizar(bruto);
      if (regras.divide.has(k)) return unicos(regras.divide.get(k).map(resolver).filter(Boolean));
      if (regras.mapa.has(k)) { const r = resolver(bruto); return r ? [r] : []; }
      const ps = bruto.split(SEPARA).map(limparNome).filter(Boolean);
      if (ps.length >= 2 && ps.length <= 3 && ps.every((x) => { const r = resolver(x); return r && conhecidos.has(normalizar(r)); })) return unicos(ps.map(resolver));
      const r = resolver(limparNome(bruto));
      return r ? [r] : [];
    }
    return { partes, oficiais, resolver };
  }

  /* Ajustes feitos no painel ficam junto dos votos, com chave própria:
     PAINELadd... = +1 voto para o nome; PAINELrem... = -1 voto para o nome.
     Os votos de verdade nunca são apagados por esses botões. */
  const PAINEL_ADD = "PAINELadd", PAINEL_REM = "PAINELrem";
  function chaveResolvida(nome, c, votos, config) {
    const ps = interpretador(votos, config).partes(nome, c);
    return ps.length ? chaveVoto(ps[0]) : "";
  }
  function apurar(votos, config) {
    const it = interpretador(votos, config);
    const oficiais = it.oficiais;
    const aparelhos = new Set();
    const porCat = {};
    const fora = new Map();
    let totalVotos = 0;
    for (const c of todas(config)) {
      const v = (votos && votos[c.chave]) || {};
      const grupos = new Map();
      const novoGrupo = (k) => { let g = grupos.get(k); if (!g) { g = { chave: k, votos: 0, grafias: new Map(), adds: [], rems: [] }; grupos.set(k, g); } return g; };
      let reais = 0, manuais = 0, retirados = 0;
      Object.keys(v).forEach((ap) => {
        const nomes = it.partes(v[ap], c);
        if (!nomes.length) return;
        const add = ap.indexOf(PAINEL_ADD) === 0, rem = ap.indexOf(PAINEL_REM) === 0;
        if (rem) {
          nomes.forEach((nome) => {
            const k = chaveVoto(nome);
            if (!k) return;
            const g = novoGrupo(k);
            g.rems.push(ap);
            if (!g.grafias.has(nome)) g.grafias.set(nome, 0);
          });
          retirados++;
          return;
        }
        if (add) manuais++; else { aparelhos.add(ap); reais++; }
        nomes.forEach((nome) => {
          const k = chaveVoto(nome);
          if (!k) return;
          const g = novoGrupo(k);
          g.votos++;
          if (add) g.adds.push(ap);
          g.grafias.set(nome, (g.grafias.get(nome) || 0) + 1);
        });
      });
      const total = Math.max(0, reais + manuais - retirados);
      const ranking = [], zerados = [];
      grupos.forEach((g) => {
        let nome, oficial;
        if (g.chave.indexOf(" & ") >= 0) {
          const partes = g.chave.split(" & ");
          oficial = partes.every((p) => oficiais.has(p));
          nome = maisUsada(g.grafias).split(SEP_DUPLA).map((p) => oficiais.get(normalizar(p)) || capitalizar(p)).sort(ordenarNomes).join(SEP_DUPLA);
        } else {
          oficial = oficiais.has(g.chave);
          nome = oficial ? oficiais.get(g.chave) : capitalizar(maisUsada(g.grafias));
        }
        const item = { chave: g.chave, nome, votos: Math.max(0, g.votos - g.rems.length), oficial, adds: g.adds, rems: g.rems };
        if (item.votos <= 0) { if (g.rems.length) zerados.push(item); return; }
        ranking.push(item);
        if (!oficial && g.chave.indexOf(" & ") < 0) {
          const f = fora.get(g.chave) || { chave: g.chave, nome, votos: 0 };
          f.votos += item.votos;
          fora.set(g.chave, f);
        }
      });
      ranking.sort((a, b) => b.votos - a.votos || ordenarNomes(a.nome, b.nome));
      const topo = ranking.length ? ranking[0].votos : 0;
      const vencedores = topo > 0 ? ranking.filter((r) => r.votos === topo) : [];
      porCat[c.chave] = { cat: c, total, ranking, vencedores, empate: vencedores.length > 1, zerados };
      totalVotos += total;
    }
    return { porCat, votantes: aparelhos.size, totalVotos, fora: Array.from(fora.values()).sort((a, b) => b.votos - a.votos || ordenarNomes(a.nome, b.nome)) };
  }

  // Tudo o que foi digitado, do jeito que chegou, e como está contando agora
  function votosBrutos(votos, config) {
    const it = interpretador(votos, config);
    const geral = new Map();
    const linhas = [];
    todas(config).forEach((c) => {
      const v = (votos && votos[c.chave]) || {};
      const daCat = new Map();
      Object.keys(v).forEach((ap) => {
        const b = v[ap];
        if (typeof b !== "string" || !normalizar(b)) return;
        const limpo = String(b).replace(/\s+/g, " ").trim();
        const painel = ap.indexOf(PAINEL_ADD) === 0 ? "+1 pelo painel: " : ap.indexOf(PAINEL_REM) === 0 ? "-1 pelo painel: " : "";
        const k = painel + normalizar(limpo);
        const conta = it.partes(b, c).join(" + ") || "(ignorado)";
        const d = daCat.get(k) || { digitado: painel + limpo, votos: 0, conta };
        d.votos++;
        daCat.set(k, d);
        if (painel) return;
        (c.dupla ? limpo.split("&") : [limpo]).forEach((n) => {
          const kn = normalizar(n);
          if (!kn) return;
          const g = geral.get(kn) || { nome: limparNome(n), votos: 0, vira: c.dupla ? (it.resolver(limparNome(n)) || "(ignorado)") : conta };
          g.votos++;
          geral.set(kn, g);
        });
      });
      Array.from(daCat.values()).sort((a, b) => b.votos - a.votos || ordenarNomes(a.digitado, b.digitado))
        .forEach((d) => linhas.push({ cat: c, digitado: d.digitado, votos: d.votos, conta: d.conta }));
    });
    const nomes = Array.from(geral.values()).map((g) => Object.assign(g, { muda: normalizar(g.vira) !== normalizar(g.nome) }))
      .sort((a, b) => ordenarNomes(a.nome, b.nome));
    return { linhas, nomes };
  }

  // Ordem "Noite de gala": espalha as seções pela noite (engraçadas e
  // emocionantes intercaladas) e deixa o Espada para o Ar para o final.
  function ordemDaNoite(cats) {
    const porSecao = new Map();
    cats.forEach((c) => { if (!porSecao.has(c.secao.id)) porSecao.set(c.secao.id, []); porSecao.get(c.secao.id).push(c); });
    const marcadas = [];
    porSecao.forEach((lista) => lista.forEach((c, i) => marcadas.push({ c, f: (i + 0.5) / lista.length })));
    marcadas.sort((a, b) => a.f - b.f || a.c.secao.indice - b.c.secao.indice);
    const out = marcadas.map((m) => m.c);
    const k = out.findIndex((c) => c.id === GRAN_FINAL);
    if (k >= 0) out.push(out.splice(k, 1)[0]);
    return out;
  }

  /* ------------------------ conexão (Firebase/demo) ------------------------ */
  const temFirebase = () => !!(window.OSCAR_FIREBASE && window.OSCAR_FIREBASE.databaseURL && window.OSCAR_FIREBASE.apiKey);
  const ehNegado = (e) => !!e && (e.code === "PERMISSION_DENIED" || /permission[_ ]denied/i.test(String(e.message || e)));

  async function conectarFirebase(ev, comAuth) {
    const base = "https://www.gstatic.com/firebasejs/" + FB_VERSAO + "/";
    if (!window.firebase || !window.firebase.initializeApp) await carregar(base + "firebase-app-compat.js");
    if (!window.firebase.database) await carregar(base + "firebase-database-compat.js");
    if (comAuth && !window.firebase.auth) await carregar(base + "firebase-auth-compat.js");
    const fb = window.firebase;
    const app = fb.apps.length ? fb.app() : fb.initializeApp(window.OSCAR_FIREBASE);
    const db = app.database();
    const raiz = db.ref("oscar/" + ev);
    let offset = 0;
    db.ref(".info/serverTimeOffset").on("value", (s) => { offset = s.val() || 0; });
    const api = {
      modo: "firebase",
      evento: ev,
      agora: () => Date.now() + offset,
      ouvirConexao(cb) { db.ref(".info/connected").on("value", (s) => cb(s.val() ? "online" : "offline")); },
      ouvirConfig(cb, erro) { raiz.child("config").on("value", (s) => cb(s.val() || {}), (e) => erro && erro(e)); },
      ouvirVotos(cb, erro) {
        const r = raiz.child("votos");
        r.on("value", (s) => cb(s.val() || {}), (e) => erro && erro(e));
        return () => r.off();
      },
      votar(cat, aparelho, nome) { return raiz.child("votos").child(cat).child(aparelho).set(nome || null); },
      salvarConfig(p) { return raiz.child("config").update(p); },
      zerarVotos() { return raiz.child("votos").remove(); },
      ajustar(cat, chave, valor) { return raiz.child("votos").child(cat).child(chave).set(valor || null); }
    };
    if (comAuth) {
      const auth = app.auth();
      api.ouvirAuth = (cb) => auth.onAuthStateChanged(cb);
      api.entrar = (email, senha) => auth.signInWithEmailAndPassword(email, senha);
      api.sair = () => auth.signOut();
      api.garantirDono = async () => {
        const u = auth.currentUser;
        if (!u) return "sem-login";
        const ref = db.ref("oscarDono");
        const s = await ref.once("value");
        if (s.val() === u.uid) return "ok";
        if (s.val() == null) { await ref.set(u.uid); return "ok"; }
        return "outro";
      };
    }
    return api;
  }

  function conectarDemo(ev) {
    const CHAVE = "oscar-demo:" + ev;
    const canal = "BroadcastChannel" in window ? new BroadcastChannel(CHAVE) : null;
    const ouv = { config: [], votos: [] };
    const ler = () => guarda.ler(CHAVE) || {};
    let estado = ler();
    // Igual ao Firebase: avisa os ouvintes depois, e só da parte que mudou
    let vistoConfig = JSON.stringify(estado.config || {}), vistoVotos = JSON.stringify(estado.votos || {});
    const emitir = () => setTimeout(() => {
      const c = JSON.stringify(estado.config || {}), v = JSON.stringify(estado.votos || {});
      if (c !== vistoConfig) { vistoConfig = c; ouv.config.forEach((f) => f(JSON.parse(c))); }
      if (v !== vistoVotos) { vistoVotos = v; ouv.votos.forEach((f) => f(JSON.parse(v))); }
    }, 0);
    const gravar = () => { guarda.gravar(CHAVE, estado); if (canal) canal.postMessage(1); emitir(); };
    const recarregar = () => { estado = ler(); emitir(); };
    if (canal) canal.onmessage = recarregar;
    window.addEventListener("storage", (e) => { if (e.key === CHAVE) recarregar(); });
    const negado = () => { const e = new Error("PERMISSION_DENIED: votação fechada"); e.code = "PERMISSION_DENIED"; return e; };
    return {
      modo: "demo",
      evento: ev,
      agora: () => Date.now(),
      ouvirConexao(cb) { cb("demo"); },
      ouvirConfig(cb) { ouv.config.push(cb); setTimeout(() => cb(Object.assign({}, estado.config || {})), 0); },
      ouvirVotos(cb) {
        ouv.votos.push(cb);
        setTimeout(() => cb(JSON.parse(JSON.stringify(estado.votos || {}))), 0);
        return () => { ouv.votos = ouv.votos.filter((f) => f !== cb); };
      },
      votar(cat, aparelho, nome) {
        estado = ler();
        if (fase(estado.config || {}, Date.now()) !== "aberta") return Promise.reject(negado());
        estado.votos = estado.votos || {};
        estado.votos[cat] = estado.votos[cat] || {};
        if (nome) estado.votos[cat][aparelho] = nome; else delete estado.votos[cat][aparelho];
        gravar();
        return Promise.resolve();
      },
      salvarConfig(p) {
        estado = ler();
        const c = Object.assign({}, estado.config || {}, p);
        Object.keys(p).forEach((k) => { if (p[k] == null) delete c[k]; });
        estado.config = c;
        gravar();
        return Promise.resolve();
      },
      zerarVotos() { estado = ler(); estado.votos = {}; gravar(); return Promise.resolve(); },
      ajustar(cat, chave, valor) {
        estado = ler();
        estado.votos = estado.votos || {};
        estado.votos[cat] = estado.votos[cat] || {};
        if (valor) estado.votos[cat][chave] = valor; else delete estado.votos[cat][chave];
        gravar();
        return Promise.resolve();
      },
      ouvirAuth(cb) { setTimeout(() => cb({ email: "modo demonstração", uid: "demo" }), 0); return () => {}; },
      entrar() { return Promise.resolve(); },
      sair() { return Promise.resolve(); },
      garantirDono() { return Promise.resolve("ok"); }
    };
  }

  function conectar(op) {
    const o = Object.assign({ evento: evento(), auth: false }, op || {});
    return temFirebase() ? conectarFirebase(o.evento, o.auth) : Promise.resolve(conectarDemo(o.evento));
  }

  /* -------------------------------- aviso -------------------------------- */
  let tToast = 0;
  function toast(msg, tipo) {
    let el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast"; el.className = "toast";
      el.setAttribute("role", "status"); el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.toggle("erro", tipo === "erro");
    el.classList.add("mostra");
    clearTimeout(tToast);
    tToast = setTimeout(() => el.classList.remove("mostra"), tipo === "erro" ? 4500 : 2300);
  }
  function seloDemo() {
    if (temFirebase() || document.querySelector(".selo-demo")) return;
    const s = document.createElement("div");
    s.className = "selo-demo";
    s.textContent = "Modo demonstração";
    s.title = "Sem Firebase: os dados ficam só neste navegador";
    document.body.appendChild(s);
  }
  // Mantém a tela acesa (telão e votação longa)
  async function telaAcesa() {
    try {
      if (!("wakeLock" in navigator)) return;
      let trava = await navigator.wakeLock.request("screen");
      document.addEventListener("visibilitychange", async () => {
        if (document.visibilityState === "visible" && (!trava || trava.released)) { try { trava = await navigator.wakeLock.request("screen"); } catch (e) { /* ignora */ } }
      });
    } catch (e) { /* sem suporte */ }
  }

  window.Oscar = {
    EVENTO_PADRAO, SECOES, CATEGORIAS, POR_CHAVE, GRAN_FINAL, SEP_DUPLA,
    esc, normalizar, limparNome, juntarDupla, chaveVoto, iniciais, corDoNome, rgba, restante, dataHora, tamanhoTexto, ordenarNomes,
    guarda, evento, link, idAparelho, icone, defs, louro, estatueta, montarPalco, Confete, carregar, qr,
    fase, listaIndicados, ocultas, visiveis, todas, edicoes, chaveDe, aceitaDigitado, apurar, votosBrutos, regrasApelidos, chaveResolvida, PAINEL_ADD, PAINEL_REM, gerarId, ordemDaNoite,
    temFirebase, ehNegado, conectar, toast, seloDemo, telaAcesa, reduzMovimento
  };
})();
