import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { CheckCheck, Check, Search, Send } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useTienda } from "@/estado";
import { DESTACADOS, PERFUMES, TIENDA, mensajePerfume, mensajeVarios, reduceMotion, varsTono, waLink } from "@/lib/tienda";
import { Frasco, IconoWhatsapp } from "./piezas";

const PASOS = [
  { Icono: Search, t: "Elige tu perfume", d: "Ábrelo y mira cómo huele, cuánto dura y para qué momento es." },
  { Icono: Send, t: "Envía el mensaje", d: "Toca «Pedir por WhatsApp». El mensaje sale ya escrito con el nombre del perfume." },
  { Icono: Check, t: "Confirma y recibe", d: "Te respondemos con el precio, la disponibilidad y cómo te lo hacemos llegar." },
];

export function Pedir() {
  const { listaFavs, abrirFicha, irAlCatalogo, abrirTest, cambiarFiltros } = useTienda();
  const [paso, setPaso] = useState<number | null>(null);
  const chat = useRef<HTMLElement>(null);
  const ejemplo = listaFavs[0] || DESTACADOS[0] || PERFUMES[0];
  const varios = listaFavs.length > 1;
  const n = listaFavs.length;
  const wa = n ? waLink(mensajeVarios(listaFavs)) : null;

  // La conversación se "escribe" una sola vez, cuando la ves
  useGSAP(() => {
    if (reduceMotion()) return;
    const limpiar = "opacity,visibility,transform,translate,scale,rotate";
    gsap.timeline({ scrollTrigger: { trigger: chat.current, start: "top 70%", toggleActions: "play play play play" }, defaults: { clearProps: limpiar } })
      .from(".js-b1", { autoAlpha: 0, y: 12, scale: 0.96, duration: 0.5, ease: "power3.out" }, 0.2)
      .fromTo(".js-escribiendo", { autoAlpha: 0, display: "flex" }, { autoAlpha: 1, duration: 0.2, clearProps: "" }, 1)
      .to(".js-escribiendo", { autoAlpha: 0, display: "none", duration: 0.2, clearProps: "" }, 2.2)
      .from(".js-b2", { autoAlpha: 0, y: 12, scale: 0.96, duration: 0.5, ease: "power3.out" }, 2.3)
      .from(".js-b3", { autoAlpha: 0, y: 12, scale: 0.96, duration: 0.5, ease: "power3.out" }, 3.3);
  }, { scope: chat });

  // Al pasar por un paso se resalta su parte en el chat
  const tenue = (partes: number[]) => paso != null && !partes.includes(paso);
  const marcada = (p: number) => paso === p && "-translate-y-[3px] shadow-[0_0_0_2px_var(--vino)]";

  return (
    <section id="pedir" aria-labelledby="pedir-titulo" className="contenedor grid grid-cols-2 items-start gap-x-[clamp(2rem,5vw,5rem)] gap-y-8 pt-[clamp(3.5rem,8vw,6.5rem)] pb-[clamp(3.5rem,8vw,6rem)] max-[900px]:grid-cols-1">
      <div>
        <h2 id="pedir-titulo" className="titulo-bloque mb-3 text-balance"><span className="titular">Cómo pedir</span> <span className="cursiva text-carmin">tu perfume</span></h2>
        <p className="mb-8 max-w-[40ch] text-[1.05rem] text-muted-foreground">Sin carrito ni registros. Todo se hace por WhatsApp, en tres pasos.</p>
        <ol className="mb-8">
          {PASOS.map(({ Icono, t, d }, i) => (
            <li
              key={t}
              tabIndex={0}
              onPointerEnter={() => setPaso(i + 1)}
              onPointerLeave={() => setPaso(null)}
              onFocus={() => setPaso(i + 1)}
              onBlur={() => setPaso(null)}
              className={cn(
                "group/paso relative grid grid-cols-[52px_1fr] gap-x-4 rounded-[18px] py-3.5 pr-4 pl-3.5 transition-colors duration-300 max-md:grid-cols-[44px_1fr] max-md:gap-x-3.5 max-md:px-2 max-md:py-3",
                "[&:not(:last-child)]:after:absolute [&:not(:last-child)]:after:top-[calc(.9rem+56px)] [&:not(:last-child)]:after:-bottom-1.5 [&:not(:last-child)]:after:left-[calc(.9rem+25px)] [&:not(:last-child)]:after:w-[1.5px] [&:not(:last-child)]:after:bg-border [&:not(:last-child)]:after:content-[''] max-md:after:left-[calc(.5rem+21px)]!",
                paso === i + 1 && "bg-white",
              )}
            >
              <span aria-hidden="true" className={cn("row-span-2 grid size-[52px] place-items-center rounded-full bg-white transition-colors duration-300 max-md:size-11", paso === i + 1 && "bg-vino text-white")}>
                <Icono className="size-[22px]" strokeWidth={1.8} />
              </span>
              <h3 className="self-end text-[1.15rem] font-bold">{t}</h3>
              <p className="max-w-[42ch] text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>

        <div className="grid gap-3.5 rounded-[22px] bg-white p-5">
          {!n ? (
            <>
              <p className="max-w-[46ch]">¿Te gustan varios? Guárdalos con el corazón y pídelos todos juntos en un solo mensaje.</p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
                <Button className="h-12 rounded-full px-6 font-semibold max-md:flex-[1_1_100%]" onClick={irAlCatalogo}>Buscar mi perfume</Button>
                <button onClick={() => abrirTest()} className="py-1 text-[.92rem] font-medium text-muted-foreground underline underline-offset-[3px] hover:text-vino max-md:mx-auto">Hacer el test de aroma</button>
              </div>
            </>
          ) : (
            <>
              <p className="max-w-[46ch]">
                <strong>Tienes {n} {n === 1 ? "favorito guardado" : "favoritos guardados"}.</strong> {n === 1 ? "Pídelo" : "Pídelos todos juntos"} en un solo mensaje.
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {listaFavs.slice(0, 6).map((p) => (
                  <button key={p.id} title={p.nombre} aria-label={`Ver ${p.nombre}`} style={varsTono(p)} onClick={() => abrirFicha(p.id, listaFavs)} className="grid h-16 w-[54px] rounded-xl bg-celda p-1.5 transition-transform duration-300 ease-suave [grid-template:minmax(0,1fr)/minmax(0,1fr)] hover:-translate-y-[3px]">
                    <Frasco p={p} alt="" />
                  </button>
                ))}
                {n > 6 && <span className="pl-1 font-semibold text-muted-foreground">+{n - 6}</span>}
              </div>
              {wa ? (
                <Button asChild className="h-12 justify-self-start rounded-full bg-wa px-6 font-semibold hover:bg-wa/90 max-md:justify-self-stretch">
                  <a href={wa} target="_blank" rel="noopener"><IconoWhatsapp />{n === 1 ? "Pedir mi favorito" : `Pedir mis ${n} favoritos`} por WhatsApp</a>
                </Button>
              ) : (
                <>
                  <Button className="h-12 justify-self-start rounded-full px-6 font-semibold max-md:justify-self-stretch" onClick={() => { cambiarFiltros({ soloFav: true }); irAlCatalogo(); }}>Ver mis favoritos</Button>
                  <p className="text-[.85rem] text-muted-foreground">Pronto podrás enviarlos directo por WhatsApp desde aquí.</p>
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Vista previa del chat con un perfume real (tu primer favorito, o uno destacado) */}
      <figure ref={chat} aria-label="Ejemplo de cómo se ve el pedido en WhatsApp" className="relative m-0 overflow-hidden rounded-[28px] bg-[#ECE6DD] shadow-[0_30px_60px_-30px_rgba(0,0,0,.35)]">
        <div className="flex items-center gap-3 bg-vino px-5 py-4 text-white">
          <span aria-hidden="true" className="condensada grid size-10 place-items-center rounded-full bg-white font-black text-foreground">{TIENDA.nombre.trim().charAt(0).toUpperCase()}</span>
          <span className="grid leading-tight"><strong>{TIENDA.nombre}</strong><span className="text-[.8rem] text-white/60">WhatsApp</span></span>
        </div>
        <div className="flex min-h-[380px] flex-col gap-2.5 px-4 pt-6 pb-7 max-[900px]:min-h-0">
          <div className={cn("js-b1 relative max-w-[84%] self-end rounded-2xl rounded-br-[5px] bg-[#D9FDD3] px-3.5 py-2.5 text-[.95rem] leading-snug shadow-[0_1px_1px_rgba(0,0,0,.08)] transition-[opacity,transform,box-shadow] duration-300 max-md:max-w-[90%] max-md:text-[.9rem]", tenue([1, 2]) && "opacity-35", marcada(2))}>
            <span style={varsTono(ejemplo)} className={cn("-mx-1.5 -mt-1 mb-2 flex items-center gap-3 rounded-xl bg-white/70 p-2 transition-shadow duration-300", paso === 1 && "shadow-[0_0_0_2px_var(--vino)]")}>
              <span className="grid h-[54px] w-[46px] flex-none rounded-[9px] bg-celda p-[5px] [grid-template:minmax(0,1fr)/minmax(0,1fr)]"><Frasco p={ejemplo} alt="" /></span>
              <span className="grid leading-tight">
                <strong>{varios ? `${ejemplo.nombre} y ${n - 1} más` : ejemplo.nombre}</strong>
                <span className="text-[.8rem] text-muted-foreground">{varios ? "Tus favoritos" : ejemplo.marca}</span>
              </span>
            </span>
            <span>{varios ? `Hola ${TIENDA.nombre}, me interesan estos perfumes: ${listaFavs.map((p) => p.nombre).join(", ")}. ¿Me confirman precios y disponibilidad?` : mensajePerfume(ejemplo)}</span>
            <span aria-hidden="true" className="mt-1 flex items-center justify-end gap-1 text-[.72rem] text-[#667]">Enviado <CheckCheck className="size-[15px] text-[#34B7F1]" strokeWidth={1.8} /></span>
          </div>
          <div className="grid justify-items-start [&>*]:[grid-area:1/1]">
            <div aria-hidden="true" className="js-escribiendo invisible hidden gap-1 rounded-2xl rounded-bl-[5px] bg-white px-3.5 py-3.5">
              {[0, 0.15, 0.3].map((d) => <i key={d} className="size-[7px] rounded-full bg-[#9a9a9a] [animation:punto_1s_infinite]" style={{ animationDelay: `${d}s` }} />)}
            </div>
            <div className={cn("js-b2 max-w-[84%] rounded-2xl rounded-bl-[5px] bg-white px-3.5 py-2.5 text-[.95rem] leading-snug shadow-[0_1px_1px_rgba(0,0,0,.08)] transition-[opacity,transform,box-shadow] duration-300 max-md:max-w-[90%] max-md:text-[.9rem]", tenue([3]) && "opacity-35", marcada(3))}>
              ¡Hola! Con gusto. Te confirmamos el precio, si está disponible y cómo te lo enviamos.
            </div>
          </div>
          <div className={cn("js-b3 max-w-[84%] self-end rounded-2xl rounded-br-[5px] bg-[#D9FDD3] px-3.5 py-2.5 text-[.95rem] leading-snug shadow-[0_1px_1px_rgba(0,0,0,.08)] transition-opacity duration-300 max-md:text-[.9rem]", tenue([3]) && "opacity-35")}>
            ¡Perfecto, lo quiero! 🙌
          </div>
        </div>
        <figcaption className="border-t border-black/5 px-5 py-3 text-[.82rem] text-[#6b6457]">Así se ve el mensaje que nos llega</figcaption>
      </figure>

      {(TIENDA.ayuda || []).length > 0 && (
        <div className="col-span-full grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-[clamp(2rem,5vw,5rem)] gap-y-4 border-t border-border pt-8 max-[900px]:grid-cols-1">
          <h3 className="condensada text-[1.4rem] font-extrabold">Preguntas frecuentes</h3>
          <Accordion type="single" collapsible className="border-t border-border">
            {TIENDA.ayuda!.map(([q, r]) => (
              <AccordionItem key={q} value={q} className="border-border">
                <AccordionTrigger className="py-4 text-[1.05rem] font-semibold hover:no-underline [&>svg]:size-5">{q}</AccordionTrigger>
                <AccordionContent className="max-w-[62ch] pr-10 text-base text-[#3b3a37] max-md:pr-0">{r}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      )}
    </section>
  );
}
