import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import ThemeToggle from "../components/ThemeToggle";
import { EMPRESA, telefonoBonito, telefonoInternacional,
         aniosDeAniversario } from "../datos";
import { DESTINOS } from "../destinos";
import "./Mantenimiento.css";

/**
 * Lo que ve el cliente mientras la venta en línea está pausada.
 *
 * Una página sola, sin cabecera ni pie del sitio: los dos están llenos de
 * enlaces a secciones que en mantenimiento no llevan a ninguna parte. Acá abajo
 * va un pie corto, con lo único que sigue en pie.
 *
 * No descarga ninguna foto. Es una página de paso, y quien la abre lo hace desde
 * el celular con datos que en la región se pagan caro: el río es un SVG de unos
 * pocos cientos de bytes que el navegador ya tiene cuando pinta.
 */

/* El río: tres capas de olas corriendo a distinta velocidad. La de atrás, más
   lenta; la de adelante, más rápida. Esa diferencia es la que da profundidad —
   con todas a la misma velocidad se ve un papel pintado moviéndose.

   Cada ola mide el doble del ancho de la pantalla y lleva cuatro ondas, o sea
   dos mitades idénticas: por eso correrla justo media vuelta (-50%) y volver a
   empezar no se nota. */
function Ola({ clase, color, opacidad }) {
  return (
    <svg className={`mant-ola ${clase}`} viewBox="0 0 1200 80"
         preserveAspectRatio="none" aria-hidden="true">
      <path fill={color} opacity={opacidad}
            d="M0,40 C50,12 100,12 150,40 S250,68 300,40 S400,12 450,40
               S550,68 600,40 S700,12 750,40 S850,68 900,40
               S1000,12 1050,40 S1150,68 1200,40 L1200,80 L0,80 Z" />
    </svg>
  );
}

/** La lancha: se mece sobre el agua, no navega. Es un aviso, no un viaje. */
function Lancha() {
  return (
    <div className="mant-lancha" aria-hidden="true">
      <svg viewBox="0 0 260 130" width="260" height="130">
        {/* techo */}
        <rect x="52" y="30" width="150" height="11" rx="5.5" fill="var(--accent)" />
        <rect x="120" y="12" width="4" height="18" rx="2" fill="var(--brand-800)" />
        <path d="M124,13 L150,19 L124,25 Z" fill="var(--accent)" />
        {/* cabina */}
        <path d="M58,41 h138 a6,6 0 0 1 6,6 v31 h-150 v-31 a6,6 0 0 1 6,-6 z"
              fill="var(--card)" stroke="var(--line-strong)" strokeWidth="2" />
        {/* ventanas */}
        {[72, 104, 136, 168].map((x) => (
          <rect key={x} x={x} y="50" width="22" height="16" rx="3" fill="var(--sky)" />
        ))}
        {/* casco */}
        <path d="M30,78 h200 l-20,22 a16,16 0 0 1 -11,5 H63 a16,16 0 0 1 -12,-6 Z"
              fill="var(--brand-800)" />
        <path d="M30,78 h200 l-4,6 H34 Z" fill="var(--accent)" opacity=".85" />
      </svg>
    </div>
  );
}

export default function Mantenimiento() {
  const anios = aniosDeAniversario();
  const saludo = encodeURIComponent(
    "Hola, vi que la web está en mantenimiento. Quiero consultar por un viaje."
  );
  const whatsapp = `https://wa.me/${telefonoInternacional}?text=${saludo}`;

  return (
    <main className="mant">
      <div className="mant-tema"><ThemeToggle /></div>

      <section className="mant-hero">
        <div className="wrap mant-hero-texto">
          <span className="mant-pill">
            <i className="mant-punto" aria-hidden="true" />
            Mantenimiento en curso
          </span>

          <h1>Estamos en mantenimiento</h1>

          <p className="mant-bajada">
            La venta de pasajes por la web está pausada mientras trabajamos en el
            sistema. Volvemos apenas esté listo.
          </p>
          <p className="mant-bajada">
            Mientras tanto escríbenos por WhatsApp o llámanos: te decimos cómo
            viajar y resolvemos cualquier consulta.
          </p>

          <div className="mant-acciones">
            <a className="btn btn-primary btn-lg" href={whatsapp}
               target="_blank" rel="noopener">
              Escríbenos por WhatsApp
            </a>
            <a className="btn btn-ghost btn-lg" href={`tel:+${telefonoInternacional}`}>
              Llamar al {telefonoBonito}
            </a>
          </div>

          {/* Quien ya compró no está en mantenimiento: su boleto sigue donde
              siempre, y esta es la única pista que tiene para encontrarlo. */}
          <p className="mant-nota">
            ¿Ya compraste tu pasaje? Tu boleto con QR sigue en{" "}
            <Link to="/mi-cuenta">tu cuenta</Link>. ¿Enviaste una encomienda?{" "}
            <Link to="/rastreo">rastréala acá</Link>.
          </p>
        </div>

        <div className="mant-rio" aria-hidden="true">
          <Lancha />
          <Ola clase="mant-ola-1" color="var(--brand-800)" opacidad=".30" />
          <Ola clase="mant-ola-2" color="var(--brand-600)" opacidad=".55" />
          <Ola clase="mant-ola-3" color="var(--brand)"     opacidad=".95" />
        </div>
      </section>

      {/* ===== SOBRE NOSOTROS ===== */}
      {/* Mismo texto y mismas clases que la sección de la portada: en
          mantenimiento es lo único que queda contando quiénes somos, y no tiene
          por qué verse distinto al sitio de siempre. */}
      <section className="section mant-sobre" id="nosotros">
        <div className="wrap nosotros-grid">
          <Reveal>
            <p className="mant-antetitulo">Sobre nosotros</p>
            <h2 className="nosotros-titulo">{EMPRESA.nombre}</h2>
            <p className="muted nosotros-parrafo">
              Empresa amazónica dedicada al transporte fluvial de pasajeros y
              encomiendas en la región Loreto. Nacimos para acortar distancias
              entre las comunidades del río, con un servicio cercano, puntual y
              seguro. Nuestra central está en <strong>Requena</strong>, con
              oficina de ventas en <strong>Iquitos</strong>.
            </p>
            <p className="nosotros-cierre">Conocemos el río porque es nuestra casa.</p>
            <dl className="nosotros-cifras">
              {[[`${anios}`, anios === 1 ? "año navegando el río" : "años navegando el río"],
                [`${DESTINOS.length}`, DESTINOS.length === 1 ? "destino en la ruta" : "destinos en la ruta"],
                [`${EMPRESA.oficinas.length}`, "oficinas: Requena e Iquitos"]].map(([b, t]) => (
                <div key={t}>
                  <dt>{b}</dt>
                  <dd>{t}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={2} className="center">
            <img src="/logo-rayza-marca.png" alt={EMPRESA.nombre}
                 className="logo-nosotros" width="260" height="260" loading="lazy" />
          </Reveal>
        </div>

        {/* Las direcciones, que es lo que de verdad sirve cuando la web no vende */}
        <div className="wrap mant-oficinas">
          {EMPRESA.oficinas.map((o) => (
            <div className="mant-oficina" key={o.ciudad}>
              <h3>{o.ciudad}{o.central ? " · central" : ""}</h3>
              <ul>
                {o.puntos.map((p) => (
                  <li key={p.direccion}>
                    <span className="mant-oficina-tipo">{p.tipo}</span>
                    {p.direccion}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Pie corto: solo lo que sigue en pie. El libro de reclamaciones no es
          opcional —es obligación de INDECOPI— y por eso se mantiene abierto
          incluso con la venta pausada. */}
      <footer className="mant-pie">
        <div className="wrap">
          <nav>
            <Link to="/libro-de-reclamaciones">Libro de reclamaciones</Link>
            <Link to="/contacto">Contacto</Link>
            <Link to="/privacidad">Privacidad</Link>
            <Link to="/clausulas">Términos</Link>
            <a href={EMPRESA.redes.facebook} target="_blank" rel="noopener">Facebook</a>
            <a href={EMPRESA.redes.instagram} target="_blank" rel="noopener">Instagram</a>
          </nav>
          <p className="muted">
            {EMPRESA.nombre} · {EMPRESA.correo} · {telefonoBonito}
          </p>
        </div>
      </footer>
    </main>
  );
}
