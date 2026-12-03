import { lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { eventos } from "./services/marketing";
import Landing from "./pages/Landing";
import IrArriba from "./components/IrArriba";
import Seo from "./components/Seo";
import CookieBanner from "./components/CookieBanner";
import { MANTENIMIENTO, esRutaViva } from "./services/mantenimiento";

/**
 * El inicio se carga de una, porque es lo primero que ve todo el mundo. El resto
 * de páginas se descarga recién cuando alguien entra en ellas.
 *
 * Importa bastante acá: los clientes entran desde el celular con datos que en la
 * región se pagan caro, y antes se les mandaba de golpe el generador de PDF y el
 * lector de QR aunque solo fueran a mirar los horarios.
 */
const Comprar        = lazy(() => import("./pages/Comprar"));
const Ingresar       = lazy(() => import("./pages/Ingresar"));
const Resumen        = lazy(() => import("./pages/cuenta/Resumen"));
const MisViajes      = lazy(() => import("./pages/cuenta/Viajes"));
const MisComprobantesPagina = lazy(() => import("./pages/cuenta/Comprobantes"));
const Perfil         = lazy(() => import("./pages/cuenta/Perfil"));
const Documentos     = lazy(() => import("./pages/cuenta/Documentos"));
const Acompanantes   = lazy(() => import("./pages/cuenta/Acompanantes"));
const Notificaciones = lazy(() => import("./pages/cuenta/Notificaciones"));
const PagosCuenta    = lazy(() => import("./pages/cuenta/Pagos"));
const AyudaCuenta    = lazy(() => import("./pages/cuenta/Ayuda"));
const VerificarCorreo = lazy(() => import("./pages/VerificarCorreo"));
const Historial      = lazy(() => import("./pages/Historial"));
const Servicios      = lazy(() => import("./pages/Servicios"));
const Clausulas      = lazy(() => import("./pages/Clausulas"));
const Privacidad     = lazy(() => import("./pages/Privacidad"));
const LibroReclamaciones = lazy(() => import("./pages/LibroReclamaciones"));
const RecuperarClave     = lazy(() => import("./pages/RecuperarClave"));
const Sorteo             = lazy(() => import("./pages/Sorteo"));
const Contacto       = lazy(() => import("./pages/Contacto"));
const Destinos       = lazy(() => import("./pages/Destinos"));
const DestinoDetalle = lazy(() => import("./pages/DestinoDetalle"));
const Rastreo        = lazy(() => import("./pages/Rastreo"));
const PagaCarga      = lazy(() => import("./pages/PagaCarga"));
const PagarReserva   = lazy(() => import("./pages/PagarReserva"));
/* El aviso de mantenimiento también se carga aparte. Es una página que casi
   nunca se usa: metiéndola en el paquete principal, todos los días que la web
   SÍ vende se pagaría su peso para nada. */
const Mantenimiento  = lazy(() => import("./pages/Mantenimiento"));

/**
 * Avisa cada cambio de página.
 *
 * <p>Va adentro del Router porque `useLocation` solo existe ahí. No dibuja nada.
 * Si el visitante no aceptó las cookies, no hay ningún medidor cargado y las
 * llamadas no hacen nada: la decisión de medir o no vive en un solo lugar, el
 * banner.
 */
function MedirPaginas() {
  const { pathname } = useLocation();
  useEffect(() => { eventos.vioPagina(pathname); }, [pathname]);
  return null;
}

/**
 * Con la venta pausada, todo lo que no esté en la lista de rutas vivas cae acá.
 *
 * Va como una puerta sobre las rutas en vez de repetirlas: la lista de lo que
 * sigue en pie vive en un solo archivo (services/mantenimiento.js), que es el
 * mismo que lee el SEO. Dos listas que hay que acordarse de cambiar juntas se
 * desincronizan el primer día.
 */
function PuertaDeVentas({ children }) {
  const { pathname } = useLocation();
  if (MANTENIMIENTO && !esRutaViva(pathname)) return <Mantenimiento />;
  return children;
}

/** Lo que se ve el instante que tarda en llegar la página. */
function Cargando() {
  return (
    <div className="pagina-cargando">
      <span className="cargando-giro" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Seo />
      <MedirPaginas />
      <IrArriba />
      <Suspense fallback={<Cargando />}>
        <PuertaDeVentas>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/comprar" element={<Comprar />} />
            <Route path="/ingresar" element={<Ingresar />} />
            {/* La cuenta, partida en páginas: cada sección tiene su dirección,
                se puede guardar en favoritos y el botón de atrás funciona. */}
            <Route path="/mi-cuenta" element={<Resumen />} />
            <Route path="/mi-cuenta/viajes" element={<MisViajes />} />
            <Route path="/mi-cuenta/comprobantes" element={<MisComprobantesPagina />} />
            <Route path="/mi-cuenta/perfil" element={<Perfil />} />
            <Route path="/mi-cuenta/documentos" element={<Documentos />} />
            <Route path="/mi-cuenta/acompanantes" element={<Acompanantes />} />
            <Route path="/mi-cuenta/notificaciones" element={<Notificaciones />} />
            <Route path="/mi-cuenta/pagos" element={<PagosCuenta />} />
            <Route path="/mi-cuenta/ayuda" element={<AyudaCuenta />} />
            <Route path="/verificar-correo" element={<VerificarCorreo />} />
            <Route path="/historial" element={<Historial />} />
            <Route path="/servicios" element={<Servicios />} />
            <Route path="/clausulas" element={<Clausulas />} />
            <Route path="/privacidad" element={<Privacidad />} />
            <Route path="/libro-de-reclamaciones" element={<LibroReclamaciones />} />
            {/* Las dos rutas llevan a la misma pantalla: sin token pide el enlace,
                con token deja elegir la contraseña nueva. */}
            <Route path="/olvide-mi-clave" element={<RecuperarClave />} />
            <Route path="/restablecer" element={<RecuperarClave />} />
            <Route path="/sorteo" element={<Sorteo />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/destinos" element={<Destinos />} />
            <Route path="/destinos/:slug" element={<DestinoDetalle />} />
            <Route path="/rastreo" element={<Rastreo />} />
            <Route path="/paga-tu-carga" element={<PagaCarga />} />
            {/* Enlace del correo de "tu reserva tiene un pago pendiente" */}
            <Route path="/pagar-reserva" element={<PagarReserva />} />
            <Route path="*" element={<Landing />} />
          </Routes>
        </PuertaDeVentas>
      </Suspense>
      <CookieBanner />
    </BrowserRouter>
  );
}
