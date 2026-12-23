/* ==========================================================================
   PARA ALICIA - LÓGICA PRINCIPAL
   ==========================================================================
   INSTRUCCIONES RÁPIDAS PARA PERSONALIZAR:
   1. Cambia el PIN de 4 dígitos en la constante PIN_CORRECTO.
   2. Cambia la pista en PIN_PISTA.
   3. Edita los textos, fechas, fotos y canción dentro del arreglo RECUERDOS.
   ========================================================================== */

// ==========================================================================
// 1. CONFIGURACIÓN DEL PIN SECRETO (CAMBIA AQUÍ TU CLAVE DE 4 DÍGITOS)
// ==========================================================================
const PIN_CORRECTO = "1608"; // <-- Cambia estos 4 dígitos por tu fecha o clave especial
const PIN_ADMIN = "0706"; // <-- PIN de administrador para editar textos y agregar fotos
const PIN_PISTA = "Pista: Nuestra fecha especial (DDMM)"; // <-- Texto de ayuda bajo "Ingresa la contraseña"
const STORAGE_KEY = "para_alicia_recuerdos_v2";

const MENSAJES_ERROR_PIN = [
  "Mmm, ese no es nuestro código secreto 🥺💕",
  "Casi, mi amor... ¡inténtalo otra vez! 🌸",
  "Ese numerito no abre nuestro rincón 💔✨"
];

// ==========================================================================
// 2. CONTENIDO DE LAS 10 SECCIONES (EDITA TEXTOS, FECHAS, FOTOS Y CANCIÓN)
// ==========================================================================
const RECUERDOS = [
  {
    id: 1,
    titulo: "Primer día",
    icono: "✨",
    subtitulo: "El inicio de todo • Día 1", // <-- Cambia por la fecha exacta
    carta: [
      "Todavía recuerdo con una sonrisa cada detalle de nuestro primer día. Desde el primer instante sentí que contigo el tiempo pasaba distinto, más bonito y más ligero.",
      "No sabía todo lo que íbamos a vivir después, pero sí supe que quería seguir escuchando tu risa y conociendo cada pedacito de ti.",
      "Ese dia en el parque sentí muchas cosas, desde emociones como felicidad hasta nervios y mas, pero al final del dia me senti lo mas feliz posible y la razón de esa felicidad eres tu"
    ],
    // Para usar tus propias fotos: coloca la ruta en `src` (ej: "fotos/primer-dia.jpg").
    // Si dejas `src: ""`, se mostrará un espacio elegante listo para tu foto.
    fotos: [
      { src: "primer-dia-1.jpg", caption: "Nuestro primer día 💖" },
      { src: "primer-dia-2.jpg", caption: "Tu sonrisa hermosa 🌸" }
    ]
  },
  {
    id: 2,
    titulo: "Primer mes",
    icono: "🌸",
    subtitulo: "Mes 1 • Descubriéndonos",
    carta: [
      "Nuestro primer mes estuvo lleno de nervios bonitos, mensajes largos y esa emoción de esperar siempre el siguiente encuentro.",
      "En apenas treinta días te convertiste en mi pensamiento favorito al despertar y en la última sonrisa antes de dormir.",
      "Pasar el dia contigo fue muy divertido, vimos varios animales, recorrimos casi toda maracay y llegamos con bastante sueño a casa jajaja, de verdad, que hermoso fue estar contigo ese dia 💙"
    ],
    fotos: [
      { src: "primer-mes-1.jpg", caption: "Un mes lleno de sonrisas 🌸" },
      { src: "primer-mes-2.jpg", caption: "Nuestras manitos juntas 💕" }
    ]
  },
  {
    id: 3,
    titulo: "Segundo mes",
    icono: "🦋",
    subtitulo: "Mes 2 • Más cerquita",
    carta: [
      "En el segundo mes ya teníamos nuestras propias bromas internas, nuestras costumbres y esa confianza tan linda que solo nace cuando hay cariño verdadero.",
      "Me encantó ver cómo cada día me sentía más en casa cuando estaba a tu lado.",
      "Ese dia aprendi que aunque no todo este yendo bien, a tu lado las cosas se seguirán sintiendo mejor, porque tu apoyo y ayuda estara para mí cuando lo necesite"
    ],
    fotos: [
      { src: "segundo-mes-1.jpg", caption: "muak" },
      { src: "segundo-mes-2.jpg", caption: "eres la guerrera dragon" }
    ]
  },
  {
    id: 4,
    titulo: "Tercer mes",
    icono: "🌷",
    subtitulo: "Mes 3 • Creciendo juntos",
    carta: [
      "El tercer mes me confirmó lo afortunado que soy de tenerte. Aprendimos a cuidarnos aún más, a apoyarnos y a celebrar cada pequeño logro juntos.",
      "Gracias por ser tan dulce, tan auténtica y por iluminar mis días con tu forma de ser."
    ],
    fotos: [
      { src: "tercer-mes-1.jpg", caption: "Que hermosa pareja" }
    ]
  },
  {
    id: 5,
    titulo: "Cuarto mes",
    icono: "💖",
    subtitulo: "Mes 4 • ¡Feliz aniversario!",
    carta: [
      "¡Felices 4 meses, Alicia! Cuatro meses que se sienten como un abrazo cálido al corazón. Miro atrás y me llena de alegría ver todo lo que hemos construido.",
      "Este pequeño rincón es solo una forma de recordarte cuánto te quiero y lo especial que eres para mí hoy y siempre."
    ],
    fotos: [
      { src: "", caption: "4 meses contigo, mi lugar favorito 💕" },
      { src: "", caption: "Por muchos meses más así ✨" }
    ]
  },
  {
    id: 6,
    titulo: "Canciones que me recuerdan a ti",
    icono: "🎵",
    subtitulo: "Nuestras 3 melodías especiales",
    carta: [
      "Cada vez que suena alguna de estas canciones, es imposible no pensar en ti, en tu mirada y en lo bonito que se siente quererte."
    ],
    // Pega aquí los enlaces normales de compartir de Spotify (track, album o playlist).
    // La página los convertirá automáticamente en reproductores con portada.
    canciones: [
      {
        spotifyUrl: "https://open.spotify.com/intl-es/track/6zk4lFEYIWs1UZZ03NVetT?si=d9b5bf55140a4a7c",
        dedicatoria: 'Nuestra primera canción que se sintio de "nosotros" y aparte, una de nuestras primeras bromas internas',
        audioLocal: ""
      },
      {
        spotifyUrl: "https://open.spotify.com/intl-es/track/4llK75pXNWZz6KAho2Gp16?si=ffc712b9a3774001",
        dedicatoria: "Esta melodía siempre me hace pensar en nuestros momentos juntos. 🌸",
        audioLocal: ""
      },
      {
        spotifyUrl: "https://open.spotify.com/intl-es/track/0pOZYYEJawmTAPtkzYKSa2?si=7bacbf77b02e498c",
        dedicatoria: 'I just want to say one thing here, "We must be legendary ✨"',
        audioLocal: ""
      }
    ],
    fotos: []
  },
  {
    id: 7,
    titulo: "Mejores momentos",
    icono: "📸",
    subtitulo: "Instantes inolvidables",
    carta: [
      "Si tuviera que elegir mis recuerdos favoritos, no podría quedarme solo con uno: nuestras caminatas, las risas inesperadas, los abrazos largos y hasta los silencios cómodos.",
      "Cada momento contigo, por sencillo que parezca, se vuelve mágico solo porque estás tú."
    ],
    fotos: [
      { src: "mejores-momentos-1.jpg", caption: "Risas que no quiero olvidar jamás 😊" },
      { src: "mejores-momentos-2.jpg", caption: "Uno de mis días favoritos contigo 📷" },
      { src: "mejores-momentos-3.jpg", caption: "Momentos mágicos a tu lado ✨" },
      { src: "mejores-momentos-4.jpg", caption: "Siempre feliz contigo 💖" }
    ]
  },
  {
    id: 8,
    titulo: "Cómo me siento contigo",
    icono: "💌",
    subtitulo: "Lo que despiertas en mí",
    carta: [
      "Contigo me siento en paz, escuchado y profundamente feliz. Tienes esa magia tan tuya de calmar cualquier tormenta con un abrazo o una palabra bonita.",
      "A tu lado puedo ser yo mismo sin miedo, sabiendo que me miras con ternura y cariño."
    ],
    fotos: []
  },
  {
    id: 9,
    titulo: "Lo que espero de nosotros",
    icono: "🌙",
    subtitulo: "Nuestro camino por delante",
    carta: [
      "Espero que nunca dejemos de cuidarnos, de reírnos de cualquier tontería y de hablar con el corazón en la mano.",
      "Deseo que sigamos sumando meses, aprendizajes y recuerdos hermosos, siempre caminando de la mano."
    ],
    fotos: []
  },
  {
    id: 10,
    titulo: "Mis sueños junto a ti",
    icono: "🌟",
    subtitulo: "Todo lo que imagino contigo",
    carta: [
      "Sueño con viajar juntos, conocer lugares nuevos, celebrar muchos aniversarios más y seguir sorprendiéndote como el primer día.",
      "Lo más bonito de mis sueños es que en todos apareces tú, sonriendo a mi lado. Te quiero muchísimo, Alicia."
    ],
    fotos: [
      { src: "", caption: "El futuro se ve hermoso contigo 🌟" }
    ]
  }
];

// ==========================================================================
// 3. REFERENCIAS AL DOM Y ESTADO DE LA APLICACIÓN
// ==========================================================================
const lockScreen = document.getElementById("lockScreen");
const menuScreen = document.getElementById("menuScreen");
const detailModal = document.getElementById("detailModal");

const pinHintEl = document.getElementById("pinHint");
const pinHearts = Array.from(document.querySelectorAll(".pin-heart"));
const pinErrorEl = document.getElementById("pinError");
const keypadEl = document.getElementById("keypad");
const enterBtn = document.getElementById("enterBtn");
const lockAgainBtn = document.getElementById("lockAgainBtn");

const memoriesGrid = document.getElementById("memoriesGrid");
const closeModalBtn = document.getElementById("closeModalBtn");
const closeModalBottomBtn = document.getElementById("closeModalBottomBtn");

const modalIcon = document.getElementById("modalIcon");
const modalDate = document.getElementById("modalDate");
const modalTitle = document.getElementById("modalTitle");
const modalLetter = document.getElementById("modalLetter");
const modalMusicBox = document.getElementById("modalMusicBox");
const modalPhotosSection = document.getElementById("modalPhotosSection");
const modalPhotosGrid = document.getElementById("modalPhotosGrid");

const skyFallEl = document.getElementById("skyFall");
const menuBadgeEl = document.getElementById("menuBadge");
const adminPanel = document.getElementById("adminPanel");
const adminSubtitleInput = document.getElementById("adminSubtitleInput");
const adminLetterInput = document.getElementById("adminLetterInput");
const adminSaveTextBtn = document.getElementById("adminSaveTextBtn");
const adminPhotoFileInput = document.getElementById("adminPhotoFileInput");
const adminPhotoCaptionInput = document.getElementById("adminPhotoCaptionInput");
const adminAddPhotoBtn = document.getElementById("adminAddPhotoBtn");
const adminFeedbackEl = document.getElementById("adminFeedback");
const adminSongsEditor = document.getElementById("adminSongsEditor");

const bgMusic = document.getElementById("bg-music");
const musicPlayPauseBtn = document.getElementById("musicPlayPauseBtn");
const musicVolumeSlider = document.getElementById("musicVolumeSlider");
const musicSpotifyBtn = document.getElementById("musicSpotifyBtn");
const musicSpotifyWrap = document.getElementById("musicSpotifyWrap");

let pinIngresado = "";
let intentoError = 0;
let esAdmin = false;
let recuerdoActualId = null;
let estabaSonandoAntesDeCanciones = false;

function cargarRecuerdosGuardados() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const guardados = JSON.parse(raw);
    if (!Array.isArray(guardados)) return;

    guardados.forEach((itemGuardado) => {
      const destino = RECUERDOS.find((r) => r.id === itemGuardado.id);
      if (!destino) return;
      if (typeof itemGuardado.subtitulo === "string") destino.subtitulo = itemGuardado.subtitulo;
      if (Array.isArray(itemGuardado.carta)) destino.carta = itemGuardado.carta;
      if (Array.isArray(itemGuardado.fotos)) destino.fotos = itemGuardado.fotos;
      if (Array.isArray(itemGuardado.canciones)) destino.canciones = itemGuardado.canciones;
    });
  } catch (err) {
    // Si localStorage falla o está corrupto, se mantienen los valores por defecto
  }
}

function guardarRecuerdos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(RECUERDOS));
    return true;
  } catch (err) {
    return false;
  }
}

// ==========================================================================
// 4. FONDO DE CORAZONES FLOTANTES
// ==========================================================================
function crearCorazonesFlotantes() {
  const container = document.getElementById("floatingHearts");
  if (!container) return;

  const simbolos = ["💖", "💕", "💗", "🌸", "✨"];
  const cantidad = 18;

  for (let i = 0; i < cantidad; i += 1) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = simbolos[i % simbolos.length];

    const left = Math.random() * 100;
    const size = 14 + Math.random() * 14;
    const duration = 10 + Math.random() * 10;
    const delay = -(Math.random() * duration);
    const drift = `${(Math.random() * 40 - 20).toFixed(0)}px`;
    const rot = `${(Math.random() * 30 - 15).toFixed(0)}deg`;

    heart.style.left = `${left}%`;
    heart.style.fontSize = `${size}px`;
    heart.style.animationDuration = `${duration}s`;
    heart.style.animationDelay = `${delay}s`;
    heart.style.setProperty("--drift", drift);
    heart.style.setProperty("--rot", rot);

    container.appendChild(heart);
  }
}

function crearLluviaNavidena() {
  if (!skyFallEl || skyFallEl.childElementCount > 0) return;

  const particulas = ["❄️", "❅", "💖", "💕", "❄️", "💗"];
  const cantidad = 34;

  for (let i = 0; i < cantidad; i += 1) {
    const item = document.createElement("span");
    item.className = "sky-particle";
    item.textContent = particulas[i % particulas.length];

    // Distribución uniforme en todo el ancho (izquierda, centro y derecha)
    const banda = (i / cantidad) * 96;
    const left = Math.min(97, Math.max(1, banda + (Math.random() * 4 - 2)));

    // De vez en cuando salen corazones y copos más grandes (26px - 38px)
    const esGrande = i % 5 === 0;
    const size = esGrande ? 26 + Math.random() * 12 : 13 + Math.random() * 9;

    const duration = esGrande ? 9 + Math.random() * 6 : 6.5 + Math.random() * 7;
    const delay = -(Math.random() * duration);
    const sway = `${(Math.random() * 44 - 22).toFixed(0)}px`;
    const spin = `${(Math.random() * 240 - 120).toFixed(0)}deg`;

    item.style.left = `${left}%`;
    item.style.fontSize = `${size}px`;
    item.style.animationDuration = `${duration}s`;
    item.style.animationDelay = `${delay}s`;
    item.style.setProperty("--sway", sway);
    item.style.setProperty("--spin", spin);

    skyFallEl.appendChild(item);
  }
}

// ==========================================================================
// 5. LÓGICA DE LA PANTALLA DE BLOQUEO (PIN DE 4 DÍGITOS)
// ==========================================================================
function actualizarCorazonesPin() {
  pinHearts.forEach((heart, idx) => {
    const activo = idx < pinIngresado.length;
    heart.classList.toggle("is-filled", activo);
    heart.textContent = activo ? "♥" : "♡";
  });
}

function actualizarBotonMusica() {
  if (!musicPlayPauseBtn || !bgMusic) return;
  musicPlayPauseBtn.textContent = bgMusic.paused ? "▶" : "❚❚";
}

function agregarDigito(digito) {
  if (pinIngresado.length >= 4) return;
  pinIngresado += digito;
  pinErrorEl.textContent = "";
  actualizarCorazonesPin();
}

function borrarUltimoDigito() {
  if (pinIngresado.length === 0) return;
  pinIngresado = pinIngresado.slice(0, -1);
  pinErrorEl.textContent = "";
  actualizarCorazonesPin();
}

function limpiarPin() {
  pinIngresado = "";
  pinErrorEl.textContent = "";
  actualizarCorazonesPin();
}

function mostrarErrorPin(mensaje) {
  pinErrorEl.textContent = mensaje;
  keypadEl.classList.remove("is-shaking");
  // Forzar reflow para reiniciar la animación de vibración
  void keypadEl.offsetWidth;
  keypadEl.classList.add("is-shaking");

  setTimeout(() => {
    keypadEl.classList.remove("is-shaking");
  }, 500);
}

function verificarPin() {
  if (pinIngresado.length < 4) {
    mostrarErrorPin("Ingresa los 4 numeritos primero 💕");
    return;
  }

  if (pinIngresado === PIN_CORRECTO) {
    esAdmin = false;
    desbloquearApp();
  } else if (pinIngresado === PIN_ADMIN) {
    esAdmin = true;
    desbloquearApp();
  } else {
    const msg = MENSAJES_ERROR_PIN[intentoError % MENSAJES_ERROR_PIN.length];
    intentoError += 1;
    mostrarErrorPin(msg);
    pinIngresado = "";
    actualizarCorazonesPin();
  }
}

function cambiarPantalla(ocultarEl, mostrarEl) {
  ocultarEl.classList.remove("screen--active");
  setTimeout(() => {
    ocultarEl.hidden = true;
    mostrarEl.hidden = false;
    requestAnimationFrame(() => {
      mostrarEl.classList.add("screen--active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }, 280);
}

function desbloquearApp() {
  pinErrorEl.textContent = "";
  if (menuBadgeEl) {
    menuBadgeEl.textContent = esAdmin
      ? "🛠️ Modo Admin • Feliz Navidad 🎅"
      : "Para Alicia • Feliz Navidad 🎅";
    menuBadgeEl.classList.toggle("menu-badge--admin", esAdmin);
  }
  if (skyFallEl) {
    crearLluviaNavidena();
    skyFallEl.hidden = false;
  }
  cambiarPantalla(lockScreen, menuScreen);
}

function bloquearApp() {
  cerrarModal();
  limpiarPin();
  esAdmin = false;
  if (skyFallEl) {
    skyFallEl.hidden = true;
  }
  cambiarPantalla(menuScreen, lockScreen);
}

// ==========================================================================
// 6. MENÚ DE LAS 10 TARJETAS DE RECUERDOS
// ==========================================================================
function renderizarMenu() {
  memoriesGrid.textContent = "";

  RECUERDOS.forEach((item) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "memory-card";
    card.setAttribute("aria-label", `Abrir recuerdo: ${item.titulo}`);

    const iconEl = document.createElement("span");
    iconEl.className = "memory-card__icon";
    iconEl.setAttribute("aria-hidden", "true");
    iconEl.textContent = item.icono;

    const titleEl = document.createElement("span");
    titleEl.className = "memory-card__title";
    titleEl.textContent = item.titulo;

    const subEl = document.createElement("span");
    subEl.className = "memory-card__subtitle";
    subEl.textContent = item.subtitulo;

    card.appendChild(iconEl);
    card.appendChild(titleEl);
    card.appendChild(subEl);

    card.addEventListener("click", () => abrirRecuerdo(item));
    memoriesGrid.appendChild(card);
  });
}

// ==========================================================================
// 7. MODAL DE CONTENIDO POR SECCIÓN
// ==========================================================================
function convertirSpotifyEmbed(url) {
  if (!url || typeof url !== "string") return "";
  const match = url.trim().match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?(track|album|playlist)\/([a-zA-Z0-9]+)/i);
  if (!match) return "";
  return `https://open.spotify.com/embed/${match[1].toLowerCase()}/${match[2]}?utm_source=generator&theme=0`;
}

function renderizarMusica(canciones) {
  modalMusicBox.textContent = "";

  if (!Array.isArray(canciones) || canciones.length === 0) {
    modalMusicBox.hidden = true;
    return;
  }

  modalMusicBox.hidden = false;

  const list = document.createElement("div");
  list.className = "songs-list";

  canciones.forEach((cancion, idx) => {
    const card = document.createElement("div");
    card.className = "song-card";

    const header = document.createElement("div");
    header.className = "song-card__header";

    const badge = document.createElement("span");
    badge.className = "song-card__badge";
    badge.textContent = `🎵 Canción #${idx + 1}`;
    header.appendChild(badge);
    card.appendChild(header);

    const embedUrl = convertirSpotifyEmbed(cancion.spotifyUrl);
    if (embedUrl) {
      const iframe = document.createElement("iframe");
      iframe.className = "song-card__embed";
      iframe.src = embedUrl;
      iframe.height = "152";
      iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      iframe.loading = "lazy";
      iframe.title = `Canción #${idx + 1} en Spotify`;
      card.appendChild(iframe);
    } else if (cancion.audioLocal) {
      const audio = document.createElement("audio");
      audio.className = "music-audio";
      audio.controls = true;
      audio.src = cancion.audioLocal;
      card.appendChild(audio);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "song-card__placeholder";
      placeholder.textContent = "Pega un enlace de Spotify en script.js o en Modo Admin para ver la portada y reproducir 🎶";
      card.appendChild(placeholder);
    }

    if (cancion.dedicatoria) {
      const dedicatoria = document.createElement("p");
      dedicatoria.className = "song-card__dedicatoria";
      dedicatoria.textContent = cancion.dedicatoria;
      card.appendChild(dedicatoria);
    }

    list.appendChild(card);
  });

  modalMusicBox.appendChild(list);
}

function crearPlaceholderFoto(captionText) {
  const placeholder = document.createElement("div");
  placeholder.className = "photo-placeholder";

  const icon = document.createElement("span");
  icon.className = "photo-placeholder__icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "🌸";

  const text = document.createElement("span");
  text.className = "photo-placeholder__text";
  text.textContent = "Espacio para nuestra fotito";

  placeholder.appendChild(icon);
  placeholder.appendChild(text);

  if (captionText) {
    placeholder.setAttribute("aria-label", captionText);
  }

  return placeholder;
}

function renderizarFotos(fotos) {
  modalPhotosGrid.textContent = "";

  if (!Array.isArray(fotos) || fotos.length === 0) {
    modalPhotosSection.hidden = true;
    return;
  }

  modalPhotosSection.hidden = false;

  fotos.forEach((foto, index) => {
    const card = document.createElement("figure");
    card.className = "photo-card";

    if (esAdmin) {
      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "photo-delete-btn";
      deleteBtn.setAttribute("aria-label", "Eliminar foto");
      deleteBtn.title = "Eliminar foto";
      deleteBtn.textContent = "✕";
      deleteBtn.addEventListener("click", () => eliminarFotoAdmin(index));
      card.appendChild(deleteBtn);
    }

    if (foto.src) {
      const img = document.createElement("img");
      img.src = foto.src;
      img.alt = foto.caption || "Recuerdo con Alicia";
      img.loading = "lazy";
      img.addEventListener("error", () => {
        img.replaceWith(crearPlaceholderFoto(foto.caption));
      });
      card.appendChild(img);
    } else {
      card.appendChild(crearPlaceholderFoto(foto.caption));
    }

    if (foto.caption) {
      const caption = document.createElement("figcaption");
      caption.className = "photo-caption";
      caption.textContent = foto.caption;
      card.appendChild(caption);
    }

    modalPhotosGrid.appendChild(card);
  });
}

function abrirRecuerdo(recuerdo) {
  recuerdoActualId = recuerdo.id;
  modalIcon.textContent = recuerdo.icono;
  modalDate.textContent = recuerdo.subtitulo;
  modalTitle.textContent = recuerdo.titulo;

  modalLetter.textContent = "";
  const parrafos = Array.isArray(recuerdo.carta) ? recuerdo.carta : [recuerdo.carta];
  parrafos.forEach((texto) => {
    const p = document.createElement("p");
    p.textContent = texto;
    modalLetter.appendChild(p);
  });

  renderizarMusica(recuerdo.canciones);
  renderizarFotos(recuerdo.fotos);

  // Pausar música de fondo automáticamente al entrar a "Canciones que me recuerdan a ti" (id: 6)
  if (recuerdo.id === 6 && bgMusic) {
    estabaSonandoAntesDeCanciones = !bgMusic.paused;
    if (!bgMusic.paused) {
      bgMusic.pause();
      actualizarBotonMusica();
    }
  }

  if (adminPanel) {
    adminPanel.hidden = !esAdmin;
    if (esAdmin) {
      adminSubtitleInput.value = recuerdo.subtitulo || "";
      adminLetterInput.value = parrafos.join("\n\n");
      adminPhotoFileInput.value = "";
      adminPhotoCaptionInput.value = "";
      adminFeedbackEl.textContent = "";

      if (adminSongsEditor) {
        adminSongsEditor.textContent = "";
        if (Array.isArray(recuerdo.canciones)) {
          adminSongsEditor.hidden = false;
          recuerdo.canciones.forEach((cancion, idx) => {
            const group = document.createElement("div");
            group.className = "admin-song-group";

            const lblUrl = document.createElement("label");
            lblUrl.className = "admin-label";
            lblUrl.textContent = `Canción #${idx + 1} - Enlace de Spotify`;

            const inputUrl = document.createElement("input");
            inputUrl.type = "url";
            inputUrl.className = "admin-input admin-song-url";
            inputUrl.dataset.songIndex = String(idx);
            inputUrl.placeholder = "https://open.spotify.com/track/...";
            inputUrl.value = cancion.spotifyUrl || "";

            const lblDed = document.createElement("label");
            lblDed.className = "admin-label";
            lblDed.textContent = `Canción #${idx + 1} - Dedicatoria`;

            const inputDed = document.createElement("textarea");
            inputDed.className = "admin-textarea admin-song-dedicatoria";
            inputDed.dataset.songIndex = String(idx);
            inputDed.rows = 2;
            inputDed.value = cancion.dedicatoria || "";

            group.appendChild(lblUrl);
            group.appendChild(inputUrl);
            group.appendChild(lblDed);
            group.appendChild(inputDed);
            adminSongsEditor.appendChild(group);
          });
        } else {
          adminSongsEditor.hidden = true;
        }
      }
    }
  }

  detailModal.hidden = false;
  requestAnimationFrame(() => {
    detailModal.classList.add("is-open");
    document.getElementById("modalBody").scrollTop = 0;
  });
  document.body.style.overflow = "hidden";
}

function cerrarModal() {
  if (detailModal.hidden) return;
  const eraSeccionCanciones = recuerdoActualId === 6;
  detailModal.classList.remove("is-open");
  document.body.style.overflow = "";

  setTimeout(() => {
    detailModal.hidden = true;
    // Detener audio o iframe si estaban reproduciéndose al cerrar
    modalMusicBox.textContent = "";
    if (eraSeccionCanciones && estabaSonandoAntesDeCanciones && bgMusic) {
      estabaSonandoAntesDeCanciones = false;
      bgMusic
        .play()
        .then(() => actualizarBotonMusica())
        .catch(() => {});
    }
  }, 260);
}

// ==========================================================================
// 8. EVENTOS E INICIALIZACIÓN
// ==========================================================================
function guardarTextoAdmin() {
  const recuerdo = RECUERDOS.find((r) => r.id === recuerdoActualId);
  if (!recuerdo) return;

  recuerdo.subtitulo = adminSubtitleInput.value.trim() || recuerdo.subtitulo;
  const parrafos = adminLetterInput.value
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  recuerdo.carta = parrafos.length > 0 ? parrafos : [""];

  if (Array.isArray(recuerdo.canciones) && adminSongsEditor) {
    const urlInputs = adminSongsEditor.querySelectorAll(".admin-song-url");
    const dedInputs = adminSongsEditor.querySelectorAll(".admin-song-dedicatoria");
    urlInputs.forEach((input, idx) => {
      if (recuerdo.canciones[idx]) {
        recuerdo.canciones[idx].spotifyUrl = input.value.trim();
      }
    });
    dedInputs.forEach((textarea, idx) => {
      if (recuerdo.canciones[idx]) {
        recuerdo.canciones[idx].dedicatoria = textarea.value.trim();
      }
    });
  }

  const ok = guardarRecuerdos();
  renderizarMenu();
  abrirRecuerdo(recuerdo);
  adminFeedbackEl.textContent = ok
    ? "¡Texto guardado con éxito! 💾✨"
    : "Guardado en esta sesión (sin espacio en almacenamiento local).";
}

function agregarFotoAdmin() {
  const recuerdo = RECUERDOS.find((r) => r.id === recuerdoActualId);
  if (!recuerdo) return;

  const archivo = adminPhotoFileInput.files && adminPhotoFileInput.files[0];
  if (!archivo) {
    adminFeedbackEl.textContent = "Selecciona una imagen primero 📸";
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    if (!Array.isArray(recuerdo.fotos)) recuerdo.fotos = [];
    recuerdo.fotos.push({
      src: reader.result,
      caption: adminPhotoCaptionInput.value.trim()
    });

    const ok = guardarRecuerdos();
    abrirRecuerdo(recuerdo);
    adminFeedbackEl.textContent = ok
      ? "¡Fotito agregada y guardada! 💖"
      : "Fotito agregada (puede ser muy pesada para guardar en localStorage).";
  };
  reader.readAsDataURL(archivo);
}

function eliminarFotoAdmin(index) {
  const recuerdo = RECUERDOS.find((r) => r.id === recuerdoActualId);
  if (!recuerdo || !Array.isArray(recuerdo.fotos)) return;

  recuerdo.fotos.splice(index, 1);
  guardarRecuerdos();
  abrirRecuerdo(recuerdo);
  adminFeedbackEl.textContent = "Foto eliminada 🗑️";
}

function inicializarEventos() {
  keypadEl.addEventListener("click", (event) => {
    const btn = event.target.closest("button");
    if (!btn) return;

    const { key, action } = btn.dataset;
    if (key !== undefined) {
      agregarDigito(key);
    } else if (action === "backspace") {
      borrarUltimoDigito();
    } else if (action === "clear") {
      limpiarPin();
    }
  });

  enterBtn.addEventListener("click", verificarPin);
  lockAgainBtn.addEventListener("click", bloquearApp);

  closeModalBtn.addEventListener("click", cerrarModal);
  closeModalBottomBtn.addEventListener("click", cerrarModal);

  if (adminSaveTextBtn) {
    adminSaveTextBtn.addEventListener("click", guardarTextoAdmin);
  }
  if (adminAddPhotoBtn) {
    adminAddPhotoBtn.addEventListener("click", agregarFotoAdmin);
  }

  if (bgMusic && musicPlayPauseBtn && musicVolumeSlider) {
    bgMusic.volume = 0.2;

    musicPlayPauseBtn.addEventListener("click", () => {
      if (bgMusic.paused) {
        bgMusic
          .play()
          .then(() => actualizarBotonMusica())
          .catch(() => {});
      } else {
        bgMusic.pause();
        actualizarBotonMusica();
      }
    });

    musicVolumeSlider.addEventListener("input", (event) => {
      bgMusic.volume = Number(event.target.value);
    });
  }

  if (musicSpotifyBtn && musicSpotifyWrap) {
    musicSpotifyBtn.addEventListener("click", () => {
      const abierto = !musicSpotifyWrap.hidden;
      musicSpotifyWrap.hidden = abierto;
      musicSpotifyBtn.setAttribute("aria-expanded", String(!abierto));
    });
  }

  // Si se hace clic dentro de cualquier iframe de Spotify, pausar la música de fondo
  window.addEventListener("blur", () => {
    setTimeout(() => {
      if (
        document.activeElement &&
        document.activeElement.tagName === "IFRAME" &&
        bgMusic &&
        !bgMusic.paused
      ) {
        bgMusic.pause();
        actualizarBotonMusica();
      }
    }, 0);
  });

  detailModal.addEventListener("click", (event) => {
    if (event.target === detailModal) {
      cerrarModal();
    }
  });

  // Soporte de teclado físico en PC
  document.addEventListener("keydown", (event) => {
    if (!detailModal.hidden) {
      if (event.key === "Escape") {
        cerrarModal();
      }
      return;
    }

    if (!lockScreen.hidden) {
      if (/^[0-9]$/.test(event.key)) {
        agregarDigito(event.key);
      } else if (event.key === "Backspace") {
        borrarUltimoDigito();
      } else if (event.key === "Escape") {
        limpiarPin();
      } else if (event.key === "Enter") {
        verificarPin();
      }
    }
  });
}

function init() {
  cargarRecuerdosGuardados();
  if (pinHintEl) {
    pinHintEl.textContent = PIN_PISTA;
  }
  crearCorazonesFlotantes();
  actualizarCorazonesPin();
  renderizarMenu();
  inicializarEventos();
}

document.addEventListener("DOMContentLoaded", init);
