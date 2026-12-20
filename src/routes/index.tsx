import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  Brain,
  Check,
  Gift,
  Heart,
  Hash,
  Menu,
  Palette,
  Printer,
  Puzzle,
  Shapes,
  Snowflake,
  Sparkles,
  Star,
  TreePine,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { SocialProofGallery } from "../components/social-proof-gallery";
import heroVideoAsset from "../assets/mundo-descobertas-kids-header-influencer-surrender-web.mp4.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mundo das Descobertas Kids — atividades para imprimir" },
      { name: "description", content: "Conheça o conceito do Mundo das Descobertas Kids: atividades educativas para imprimir, colorir e explorar em família." },
      { property: "og:title", content: "Mundo das Descobertas Kids — atividades para imprimir" },
      { property: "og:description", content: "Uma proposta colorida para aprender brincando com atividades imprimíveis e descobertas em família." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const categories = [
  {
    icon: Hash,
    title: "Alfabeto e números",
    detail: "Contato com letras, números e contagem",
    color: "bg-[#E4F3FC] text-[#1479B8]",
  },
  {
    icon: Shapes,
    title: "Formas e cores",
    detail: "Observar, comparar e reconhecer padrões",
    color: "bg-[#FFF2C8] text-[#B47A00]",
  },
  {
    icon: Brain,
    title: "Atenção e memória",
    detail: "Desafios para exercitar atenção e memória",
    color: "bg-[#E7F5E9] text-[#3D9655]",
  },
  {
    icon: Palette,
    title: "Desenho e pintura",
    detail: "Criar, imaginar e explorar cores",
    color: "bg-[#FFE9DF] text-[#E85D32]",
  },
  {
    icon: Puzzle,
    title: "Jogos educativos",
    detail: "Pensar e aprender brincando",
    color: "bg-[#F1E9FC] text-[#8653B8]",
  },
];

const activityPreviews = [
  {
    src: "/images/atividade-colorindo.webp",
    title: "Uma página para explorar",
    detail: "Exemplo visual de atividade para colorir e brincar no papel.",
    alt: "Cena ilustrativa de uma criança colorindo uma atividade impressa do Mundo das Descobertas Kids",
  },
  {
    src: "/images/atividades-mesa-xadrez.webp",
    title: "Tudo à mão para brincar",
    detail: "Uma forma simples de separar as folhas e os lápis.",
    alt: "Cena ilustrativa de atividades impressas e giz de cera sobre uma mesa com toalha xadrez",
  },
  {
    src: "/images/material-impressora.webp",
    title: "Do arquivo para o papel",
    detail: "Uma visualização conceitual de impressão em casa.",
    alt: "Cena ilustrativa de uma pessoa segurando uma capa impressa ao lado de uma impressora doméstica",
  },
];

const navigationItems = [
  { label: "Atividades", href: "#atividades" },
  { label: "Relatos", href: "#relatos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "O kit", href: "#proposta" },
  { label: "Dúvidas", href: "#duvidas" },
];

const questions = [
  [
    "O kit já está pronto para baixar?",
    "Ainda não. Esta página apresenta a proposta visual do Mundo das Descobertas Kids. O material final está em desenvolvimento.",
  ],
  [
    "Como vou receber as atividades?",
    "A proposta é disponibilizar o material em formato digital para baixar e imprimir. Os detalhes de entrega serão informados quando a versão final estiver definida.",
  ],
  [
    "O kit é físico ou digital?",
    "A proposta é digital, para baixar e imprimir em casa. Não haverá envio de um produto físico.",
  ],
  [
    "As imagens mostram as páginas definitivas?",
    "Não. As imagens desta página são cenas ilustrativas para apresentar o conceito. As páginas finais ainda estão sendo preparadas.",
  ],
  [
    "Já existe um preço ou uma forma de pagamento?",
    "As condições da oferta ainda não foram definidas. Quando o kit estiver pronto, esta página será atualizada com as informações de compra.",
  ],
  [
    "Já posso comprar o kit?",
    "Ainda não. O material está em desenvolvimento e a compra será aberta quando a versão final e as condições da oferta estiverem prontas.",
  ],
  [
    "Que tipos de atividade estão previstos?",
    "A proposta inclui ideias de alfabeto e números, formas e cores, atenção e memória, desenho, pintura e jogos educativos.",
  ],
  [
    "Como as atividades podem contribuir para o desenvolvimento?",
    "Os temas foram pensados para oferecer oportunidades de praticar letras, números, observação, atenção, memória e criatividade brincando. O conteúdo final ainda está em desenvolvimento, então não prometemos resultados específicos.",
  ],
  [
    "Preciso saber ensinar ou preparar uma aula?",
    "A ideia é dar um ponto de partida para explorar junto, sem exigir que o adulto saiba todas as respostas. A criança pode tentar, perguntar e seguir no próprio ritmo.",
  ],
];

function Index() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [videoMuted, setVideoMuted] = useState(true);
  const checkoutUrl = import.meta.env["VITE_CHECKOUT_URL"]?.trim();
  const primaryCtaHref = checkoutUrl || "#atividades";
  const primaryCtaLabel = checkoutUrl ? "Acessar oferta" : "Ver os temas do kit";

  return (
    <main
      id="topo"
      className="min-h-screen overflow-hidden bg-[#FCFAF3] pb-[calc(5rem+env(safe-area-inset-bottom))] text-[#18344B] sm:pb-0"
    >
      <div className="relative overflow-hidden border-b border-[#D9BD73] bg-gradient-to-r from-[#0F4938] via-[#176345] to-[#0F4938] px-4 py-2.5 text-center text-[9px] font-extrabold tracking-[.12em] text-white sm:text-xs">
        <TreePine
          aria-hidden="true"
          className="absolute left-4 top-1/2 hidden -translate-y-1/2 text-[#DCC477] sm:block"
          size={18}
        />
        <span className="inline-flex items-center justify-center gap-2">
          <Snowflake aria-hidden="true" className="text-[#E7DCA9]" size={13} />
          NATAL DE DESCOBERTAS · UM CONVITE PARA BRINCAR EM FAMÍLIA
          <Snowflake aria-hidden="true" className="text-[#E7DCA9]" size={13} />
        </span>
        <TreePine
          aria-hidden="true"
          className="absolute right-4 top-1/2 hidden -translate-y-1/2 -scale-x-100 text-[#DCC477] sm:block"
          size={18}
        />
      </div>

      <header className="sticky top-0 z-30 border-b border-[#E1E9DC]/90 bg-[#FCFAF3]/95 shadow-[0_3px_14px_rgba(24,52,75,.04)] backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-1 px-3 py-2.5 sm:gap-4 sm:px-8 sm:py-4">
          <a
            href="#topo"
            className="flex shrink-0 items-center"
            aria-label="Mundo das Descobertas Kids — início"
          >
            <img
              src="/images/logo-mundo-descobertas.svg"
              alt="Mundo das Descobertas Kids"
              width={540}
              height={140}
              className="h-10 w-auto max-w-[132px] object-contain sm:h-[62px] sm:max-w-[220px]"
            />
          </a>
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Fechar navegação" : "Abrir navegação"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-[#DCE7D9] bg-white text-[#176345] shadow-sm transition hover:bg-[#F0F6EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176345] lg:hidden"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 text-sm font-bold text-[#52697A] lg:flex"
          >
            {navigationItems.map((item) => (
              <a key={item.href} className="transition hover:text-[#176345]" href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={primaryCtaHref}
            target={checkoutUrl ? "_blank" : undefined}
            rel={checkoutUrl ? "noopener noreferrer" : undefined}
            className="shrink-0 whitespace-nowrap rounded-full bg-[#176345] px-3 py-2.5 text-[11px] font-extrabold text-white shadow-sm transition hover:bg-[#0F4938] sm:px-5 sm:py-3 sm:text-sm"
          >
            <span className="sm:hidden">{checkoutUrl ? "Acessar" : "Ver temas"}</span>
            <span className="hidden sm:inline">{primaryCtaLabel}</span>
            <ArrowRight className="ml-1 inline" size={14} />
          </a>
        </div>
        <nav
          id="mobile-navigation"
          aria-label="Navegação móvel"
          className={`absolute inset-x-4 top-full z-50 rounded-2xl border border-[#DCE7D9] bg-[#FFFDF8] p-2 shadow-[0_14px_36px_rgba(24,52,75,.16)] lg:hidden ${mobileMenuOpen ? "grid" : "hidden"}`}
        >
          <p className="px-3 pb-1 pt-2 text-[10px] font-black uppercase tracking-[.14em] text-[#788994]">
            Navegação rápida
          </p>
          {navigationItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-11 items-center justify-between rounded-xl px-3 text-sm font-extrabold text-[#234B3E] transition hover:bg-[#F0F6EF] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#176345]"
            >
              {item.label}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </header>

      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_50%_0%,_#F5E8BD_0%,_#FFF9EB_35%,_#F8F6ED_68%,_#EDF5ED_100%)]">
        <ChristmasGarland />
        <Snowflake
          aria-hidden="true"
          className="pointer-events-none absolute left-[5%] top-36 hidden text-[#176345]/15 lg:block"
          size={42}
        />
        <Snowflake
          aria-hidden="true"
          className="pointer-events-none absolute right-[6%] top-52 hidden text-[#B33A3E]/15 lg:block"
          size={34}
        />
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-10 text-center sm:px-8 sm:pb-20 sm:pt-14">
          <div className="mx-auto grid max-w-6xl items-center gap-9 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
          <div className="mx-auto min-w-0 max-w-4xl lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D6C68D] bg-white/85 px-3.5 py-2 text-[10px] font-black uppercase tracking-[.12em] text-[#176345] shadow-[0_5px_16px_rgba(45,75,44,.06)] sm:text-xs">
              <Sparkles size={14} /> Um Natal com mais descobertas em família
            </div>
            <h1 className="mx-auto mt-5 max-w-4xl text-[clamp(1.875rem,8vw,2.45rem)] font-black leading-[1.04] tracking-[-.045em] text-[#173F35] sm:text-[clamp(2.45rem,5.5vw,3.75rem)] lg:text-[clamp(2.45rem,4vw,3.25rem)]">
              Sem ideias para o próximo “tô entediado”?{" "}
              <span className="text-[#B33A3E]">Comece com uma brincadeira que também ensina.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-[#52697A] sm:text-lg sm:leading-8">
              O Mundo das Descobertas Kids está preparando atividades digitais para imprimir e
              explorar em família. Um ponto de partida para praticar letras, números, observação e
              criatividade brincando — sem você precisar inventar tudo na hora.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2 text-[11px] font-extrabold text-[#23445B] sm:text-xs lg:justify-start">
              {["Atividades digitais", "Para imprimir em casa", "Ideias para fazer junto"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#E0E7D9] bg-white/90 px-3 py-2 shadow-sm"
                  >
                    <Check className="mr-1 inline text-[#176345]" size={14} strokeWidth={3} />
                    {item}
                  </span>
                ),
              )}
            </div>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <a
                href={checkoutUrl || "#atividades"}
                target={checkoutUrl ? "_blank" : undefined}
                rel={checkoutUrl ? "noopener noreferrer" : undefined}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#B33A3E] px-8 py-4 text-base font-black text-white shadow-[0_12px_28px_rgba(179,58,62,.24)] transition hover:-translate-y-0.5 hover:bg-[#962F34]"
              >
                {checkoutUrl ? "Quero meu kit" : "Ver as ideias do kit"} <ArrowRight size={18} />
              </a>
              <a
                href="#relatos"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-extrabold text-[#176345] transition hover:text-[#0F4938]"
              >
                Ler relatos de famílias <ArrowDown size={15} />
              </a>
            </div>
            <p className="mt-4 text-xs leading-5 text-[#718491]">
              Em desenvolvimento — o kit ainda não está à venda. As cenas são ilustrativas.
            </p>
          </div>

          <div className="hero-player mx-auto w-full max-w-[300px] lg:max-w-[320px]">
            <div className="hero-player-frame">
            <div className="hero-player-surface">
            <video
              ref={heroVideoRef}
              aria-label="Vídeo de apresentação do Mundo das Descobertas Kids"
              src={heroVideoAsset.url}
              poster="/videos/mundo-descobertas-kids-header-influencer-produto.webp"
              width={720}
              height={1280}
              autoPlay
              muted={videoMuted}
              loop
              playsInline
              preload="metadata"
              controls
              onVolumeChange={(event) => setVideoMuted(event.currentTarget.muted)}
              className="block aspect-[9/16] w-full object-contain"
            />
            <span className="hero-player-badge">
              <span aria-hidden="true" className="hero-player-badge-icon">▶</span>
              <span>Veja como funciona</span>
            </span>
            <button
              type="button"
              aria-label={videoMuted ? "Ativar som do vídeo" : "Silenciar vídeo"}
              aria-pressed={!videoMuted}
              onClick={() => {
                const video = heroVideoRef.current;
                if (!video) return;
                video.muted = !video.muted;
                setVideoMuted(video.muted);
              }}
              title={videoMuted ? "Ativar som" : "Silenciar"}
              className="hero-player-sound"
            >
              {videoMuted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
            </button>
            </div>
            </div>
          </div>
          </div>

          <div className="mx-auto mt-9 grid max-w-6xl gap-4 md:grid-cols-[1.35fr_.65fr] md:items-stretch">
            <figure className="relative overflow-hidden rounded-[1.8rem] border-[6px] border-[#FFFDF6] bg-white shadow-[0_24px_70px_rgba(21,70,47,.16)] ring-1 ring-[#D9BD73]/60 sm:rounded-[2.2rem] sm:border-[9px]">
              <img
                src="/images/mae-e-crianca.webp"
                alt="Cena ilustrativa de uma mãe e filha explorando juntas um livro e uma atividade impressa"
                width={1200}
                height={800}
                className="aspect-[3/2] w-full object-cover"
                fetchPriority="high"
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold text-[#52697A] shadow sm:bottom-5 sm:left-5 sm:px-4 sm:py-2 sm:text-xs">
                Cena ilustrativa de uso
              </figcaption>
            </figure>
            <figure className="relative overflow-hidden rounded-[1.8rem] border-[6px] border-[#FFFDF6] bg-white shadow-[0_18px_48px_rgba(21,70,47,.12)] ring-1 ring-[#D9BD73]/60 sm:rounded-[2.2rem] sm:border-[9px]">
              <img
                src="/images/atividade-colorindo.webp"
                alt="Cena ilustrativa de uma atividade impressa para colorir"
                width={900}
                height={1200}
                className="aspect-[3/2] w-full object-cover md:aspect-auto md:h-full"
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold text-[#52697A] shadow sm:bottom-5 sm:left-5 sm:px-4 sm:py-2 sm:text-xs">
                Exemplo ilustrativo de atividade
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section
        aria-label="Benefícios da proposta"
        className="border-y border-[#E0E8DB] bg-[#FFFDF8]"
      >
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-6 sm:grid-cols-3 sm:px-8 sm:py-7">
          <Feature
            icon={<Puzzle size={19} />}
            title="Uma ideia organizada"
            text="Um ponto de partida quando você não quer buscar do zero."
            tone="bg-[#E7F1E6] text-[#176345]"
          />
          <Feature
            icon={<Brain size={19} />}
            title="Prática com propósito"
            text="Letras, números, formas, atenção, memória e criação."
            tone="bg-[#FBEAE4] text-[#B33A3E]"
          />
          <Feature
            icon={<Heart size={19} />}
            title="Vínculo sem cobrança"
            text="Explore junto, sem transformar brincadeira em aula."
            tone="bg-[#F7F0D9] text-[#96732A]"
          />
        </div>
      </section>

      <section
        className="bg-[linear-gradient(135deg,#F7EFE2_0%,#FFF7EC_54%,#F2F6EC_100%)]"
        aria-labelledby="inspiration-title"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_.9fr]">
          <div>
            <span className="text-xs font-black uppercase tracking-[.18em] text-[#A23A3E]">
              A DOR NÃO É FALTA DE VONTADE. É FALTA DE TEMPO PARA PLANEJAR.
            </span>
            <h2
              id="inspiration-title"
              className="mt-4 max-w-2xl text-3xl font-black leading-tight tracking-[-.035em] text-[#173F35] sm:text-4xl"
            >
              Você quer ver seu filho descobrindo coisas novas. O difícil é saber por onde começar.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-[#5C6871]">
              Você quer estimular seu filho, mas entre trabalho, casa e rotina é difícil pesquisar
              ou inventar uma brincadeira toda vez. Quando chega o “o que eu faço agora?”, ter uma
              ideia organizada pode facilitar o primeiro passo — e oferecer uma alternativa para
              variar o tempo de tela.
            </p>
            <a
              href="#atividades"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#B33A3E] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_9px_22px_rgba(179,58,62,.2)] transition hover:-translate-y-0.5 hover:bg-[#962F34]"
            >
              Veja a proposta do kit <ArrowRight size={17} />
            </a>
          </div>

          <div className="rounded-[1.8rem] border border-[#E0D1AB] bg-[#FFFDF8] p-5 shadow-[0_12px_35px_rgba(62,82,48,.09)] sm:p-7">
            <p className="text-xs font-black uppercase tracking-[.15em] text-[#176345]">
              Um começo pode virar...
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                { icon: Palette, label: "criar um desenho", color: "bg-[#FFE9DF] text-[#E85D32]" },
                { icon: Hash, label: "brincar com números", color: "bg-[#E4F3FC] text-[#1479B8]" },
                {
                  icon: Shapes,
                  label: "observar formas e cores",
                  color: "bg-[#FFF2C8] text-[#B47A00]",
                },
                { icon: Puzzle, label: "tentar um desafio", color: "bg-[#F1E9FC] text-[#8653B8]" },
              ].map(({ icon: Icon, label, color }) => (
                <div
                  key={label}
                  className="flex min-h-24 flex-col justify-between rounded-2xl bg-[#F8F7EF] p-3 sm:min-h-28 sm:p-4"
                >
                  <span className={`grid size-9 place-items-center rounded-xl ${color}`}>
                    <Icon size={18} />
                  </span>
                  <span className="mt-3 text-xs font-extrabold text-[#23445B] sm:text-sm">
                    {label}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[11px] leading-5 text-[#788994]">
              São ideias planejadas para o kit; a seleção final está em desenvolvimento.
            </p>
          </div>
        </div>
      </section>

      <section
        id="atividades"
        className="mx-auto max-w-7xl scroll-mt-24 bg-[#FCFAF3] px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-black uppercase tracking-[.18em] text-[#176345]">
            UM PONTO DE PARTIDA PARA CADA TIPO DE DESCOBERTA
          </span>
          <h2 className="mt-4 text-3xl font-black leading-tight tracking-[-.035em] text-[#173F35] sm:text-4xl">
            Atividades que convidam a criança a pensar, criar e tentar.
          </h2>
          <p className="mt-4 text-base leading-7 text-[#5D7180]">
            A proposta vai além de ocupar o tempo: cada tema foi planejado para abrir espaço à
            prática de habilidades como linguagem, raciocínio, atenção, memória e criatividade —
            sempre brincando e no próprio ritmo.
          </p>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
          {categories.map(({ icon: Icon, title, detail, color }) => (
            <article
              key={title}
              className="flex items-center gap-3 rounded-2xl border border-[#E0E8DB] bg-[#FFFDF8] p-4 shadow-[0_6px_22px_rgba(29,61,79,.04)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(29,61,79,.09)] sm:flex-col sm:items-start sm:p-5"
            >
              <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${color}`}>
                <Icon size={22} />
              </span>
              <div>
                <h3 className="text-sm font-extrabold leading-5 text-[#173F35]">{title}</h3>
                <p className="mt-1 text-xs leading-5 text-[#718491]">{detail}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-center text-[11px] leading-5 text-[#788994]">
          A seleção final de atividades está em desenvolvimento; estes são os temas planejados.
        </p>
      </section>

      <section
        id="na-pratica"
        className="scroll-mt-24 border-y border-[#DAE7D8] bg-[#F0F6EF]"
        aria-labelledby="preview-title"
      >
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C9DDC9] bg-[#FFFDF8] px-3.5 py-2 text-[10px] font-black uppercase tracking-[.15em] text-[#176345]">
              <Printer size={14} /> Veja o conceito em cena
            </span>
            <h2
              id="preview-title"
              className="mt-5 text-3xl font-black leading-tight tracking-[-.035em] text-[#173F35] sm:text-4xl"
            >
              Menos tempo procurando uma ideia. Mais espaço para explorar juntos.
            </h2>
            <p className="mt-4 leading-7 text-[#52697A]">
              Veja cenas ilustrativas da experiência que estamos preparando: sair da tela, abrir
              espaço para a curiosidade e ter um começo simples para a brincadeira. Toque em uma
              imagem para ampliar.
            </p>
          </div>
          <div className="mx-auto mt-10 flex max-w-5xl snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible">
            {activityPreviews.map((preview, index) => (
              <article
                key={preview.src}
                className="w-[84vw] max-w-[440px] shrink-0 snap-center overflow-hidden rounded-[1.5rem] border border-[#D7E5DC] bg-white shadow-[0_10px_30px_rgba(29,69,49,.08)] sm:w-auto sm:max-w-none"
              >
                <a
                  href={preview.src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Ampliar imagem ilustrativa: ${preview.title}`}
                  className="block overflow-hidden bg-[#EDE9E0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176345]"
                >
                  <img
                    src={preview.src}
                    alt={preview.alt}
                    width={900}
                    height={1125}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition duration-300 hover:scale-[1.02]"
                  />
                </a>
                <div className="p-4 sm:p-5">
                  <p className="text-[10px] font-black uppercase tracking-[.14em] text-[#176345]">
                    Cena ilustrativa · 0{index + 1}
                  </p>
                  <h3 className="mt-2 text-base font-extrabold leading-5 text-[#173F35]">
                    {preview.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-[#647A86]">{preview.detail}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-center text-xs leading-6 text-[#667969]">
            Imagens ilustrativas; as páginas finais ainda estão sendo preparadas.
          </p>
          <div className="mx-auto mt-8 flex max-w-5xl flex-col items-start justify-between gap-4 rounded-[1.5rem] border border-[#DCE7D9] bg-[#FFFDF8] px-5 py-5 shadow-[0_8px_24px_rgba(29,69,49,.06)] sm:flex-row sm:items-center sm:px-7">
            <div>
              <h3 className="text-base font-black text-[#173F35] sm:text-lg">
                A ideia não é fazer perfeito. É começar juntos.
              </h3>
              <p className="mt-1 text-sm leading-6 text-[#647A70]">
                Veja a proposta para escolher uma atividade, preparar o papel e explorar no ritmo de
                vocês.
              </p>
            </div>
            <a
              href="#como-funciona"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#176345] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#0F4938]"
            >
              Ver como funciona <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <SocialProofGallery checkoutUrl={checkoutUrl} />

      <section
        id="como-funciona"
        className="scroll-mt-24 bg-[linear-gradient(180deg,#F7F2E7_0%,#EEF5EE_100%)]"
        aria-labelledby="steps-title"
      >
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-black uppercase tracking-[.18em] text-[#A23A3E]">
              Um começo simples para a vida real
            </span>
            <h2
              id="steps-title"
              className="mt-4 text-3xl font-black leading-tight tracking-[-.035em] text-[#173F35] sm:text-4xl"
            >
              Escolham uma atividade. Imprimam. Descubram juntos.
            </h2>
            <p className="mt-4 leading-7 text-[#5C6871]">
              Quando a versão final estiver pronta, a proposta é facilitar o primeiro passo — sem
              exigir que você saiba todas as respostas ou transforme a brincadeira em uma aula.
            </p>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            <Step
              number="01"
              title="Escolham"
              text="Escolham uma ideia de desenho, números, formas ou pequenos desafios."
            />
            <Step
              number="02"
              title="Preparem"
              text="A proposta é acessar o arquivo digital e imprimir em casa."
            />
            <Step
              number="03"
              title="Descubram"
              text="Deixem a criança explorar, perguntar e tentar no ritmo dela."
            />
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 rounded-[1.8rem] border border-[#DCE7D9] bg-[#F0F6EF] p-6 shadow-[0_12px_32px_rgba(29,69,49,.06)] sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-3xl">
            <span className="text-xs font-black uppercase tracking-[.16em] text-[#176345]">
              Para os dias em que falta uma ideia
            </span>
            <h2 className="mt-3 text-2xl font-black leading-tight tracking-[-.035em] text-[#173F35] sm:text-3xl">
              Ajude a transformar o “não sei o que fazer” em um começo possível.
            </h2>
            <p className="mt-3 leading-6 text-[#52697A]">
              Veja como as atividades estão sendo pensadas para praticar habilidades brincando e
              criar mais momentos de descoberta em família.
            </p>
          </div>
          <a
            href="#proposta"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#B33A3E] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_9px_22px_rgba(179,58,62,.18)] transition hover:-translate-y-0.5 hover:bg-[#962F34]"
          >
            Conhecer a proposta <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <section
        id="proposta"
        className="relative scroll-mt-24 overflow-hidden bg-[radial-gradient(circle_at_100%_0%,_#25634B_0%,_transparent_34%),linear-gradient(135deg,#0B3E30_0%,#14533C_55%,#0B3E30_100%)] px-5 py-16 text-white sm:px-8 sm:py-24"
        aria-labelledby="offer-title"
      >
        <Snowflake
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-12 hidden text-[#E7DCA9]/15 lg:block"
          size={112}
        />
        <TreePine
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-[3%] hidden text-white/10 lg:block"
          size={170}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_.8fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.16em] text-[#FFE28A]">
              <Gift size={13} /> A proposta do kit
            </span>
            <h2
              id="offer-title"
              className="mt-5 max-w-2xl text-3xl font-black leading-tight tracking-[-.035em] text-[#FFF9E8] sm:text-4xl"
            >
              Um ponto de partida para quando seu filho quer fazer algo — e você está sem ideias.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-white/80">
              Estamos preparando atividades digitais para imprimir, com desenho, contagem, formas,
              cores e desafios. A intenção é ajudar você a oferecer uma alternativa envolvente e
              praticar habilidades importantes brincando. O conteúdo final ainda está em preparação.
            </p>
            <ul className="mt-6 space-y-3 text-sm font-semibold text-white/90">
              {[
                "Um ponto de partida quando faltar uma ideia",
                "Prática de letras, números, cores e formas por meio da brincadeira",
                "Propostas de desenho, atenção, memória e pequenos desafios",
              ].map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white/15 text-[#FFE28A]">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[1.7rem] border border-[#E6D7AB] bg-[#FFFDF7] p-5 text-[#18344B] shadow-[0_25px_70px_rgba(0,0,0,.22)] sm:rounded-[2rem] sm:p-7">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F0D9] px-3 py-1.5 text-[10px] font-black uppercase tracking-[.12em] text-[#176345]">
                <Star size={13} fill="currentColor" /> O que está sendo preparado
              </span>
              <h3 className="mt-3 text-2xl font-black tracking-tight sm:text-[1.7rem]">
                Mundo das Descobertas Kids
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#52697A]">
                Atividades planejadas para ajudar você a começar uma brincadeira com intenção.
              </p>
            </div>
            <figure className="mx-auto mt-5 overflow-hidden rounded-2xl border border-[#E0D8BF] bg-[#F6F4EB]">
              <img
                src="/images/atividade-colorindo.webp"
                alt="Cena ilustrativa de uma atividade impressa para colorir"
                width={900}
                height={1200}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="px-4 py-3 text-center text-xs font-semibold text-[#52697A]">
                Cena ilustrativa — conteúdo final em desenvolvimento
              </figcaption>
            </figure>
            {checkoutUrl ? (
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#B33A3E] px-5 py-4 text-center text-base font-black text-white shadow-[0_10px_24px_rgba(179,58,62,.25)] transition hover:-translate-y-0.5 hover:bg-[#962F34] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B33A3E]"
              >
                Acessar a oferta <ArrowRight size={19} />
              </a>
            ) : (
              <div className="mt-6 rounded-2xl border border-[#DCE7D9] bg-[#F0F6EF] px-4 py-4 text-center">
                <p className="text-sm font-extrabold text-[#173F35]">
                  O kit ainda está em desenvolvimento
                </p>
                <p className="mt-1 text-xs leading-5 text-[#617887]">
                  A página será atualizada quando o material e as condições de compra estiverem
                  definidos.
                </p>
              </div>
            )}
            <p className="mt-4 text-center text-[11px] leading-5 text-[#788994]">
              Não há preço, prazo promocional ou limite de vagas definidos neste pré-lançamento.
            </p>
          </div>
        </div>
      </section>

      <section
        id="duvidas"
        className="mx-auto max-w-3xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24"
        aria-labelledby="faq-title"
      >
        <div className="text-center">
          <span className="text-xs font-black uppercase tracking-[.18em] text-[#176345]">
            Antes de começar
          </span>
          <h2 id="faq-title" className="mt-4 text-3xl font-black tracking-[-.035em] text-[#173F35]">
            Dúvidas frequentes
          </h2>
        </div>
        <div className="mt-8 divide-y divide-[#DFE7DC]">
          {questions.map(([question, answer]) => (
            <details key={question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-extrabold text-[#234B3E] marker:hidden">
                {question}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#E6F0E4] text-[#176345] transition group-open:rotate-180">
                  <ArrowDown size={15} />
                </span>
              </summary>
              <p className="max-w-2xl pt-3 pr-10 text-sm leading-6 text-[#5D7180]">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-[#FCFAF3] px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center rounded-[1.8rem] border border-[#E4D8B9] bg-[linear-gradient(135deg,#F5EFE1_0%,#FFF9EF_55%,#EFF5EC_100%)] px-6 py-8 text-center shadow-[0_12px_34px_rgba(47,73,48,.07)] sm:px-10">
          <h2 className="text-2xl font-black tracking-[-.035em] text-[#173F35] sm:text-3xl">
            Você não precisa inventar uma atividade do zero.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#617887]">
            Conheça a proposta que está sendo preparada para levar mais curiosidade, prática e
            brincadeira para a rotina de vocês.
          </p>
          <a
            href="#proposta"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#B33A3E] px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#962F34]"
          >
            Conhecer a proposta <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <footer className="relative overflow-hidden border-t border-[#D9BD73] bg-[#0F4938] px-5 py-8 text-center text-xs leading-5 text-[#E0E7D8] sm:px-8">
        <div
          className="mx-auto mb-4 flex max-w-xs items-center justify-center gap-3 text-[#D9BD73]"
          aria-hidden="true"
        >
          <span className="h-px flex-1 bg-[#D9BD73]/50" />
          <TreePine size={16} />
          <Snowflake size={13} />
          <TreePine size={16} className="-scale-x-100" />
          <span className="h-px flex-1 bg-[#D9BD73]/50" />
        </div>
        <p className="font-black text-white">Mundo das Descobertas Kids</p>
        <p className="mt-1">Atividades educativas para imprimir e explorar em família.</p>
        <p className="mt-2 text-[#BBCDBD]">
          © {new Date().getFullYear()} · Todos os direitos reservados.
        </p>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D9BD73] bg-[#FFFCF4]/95 pb-[calc(.75rem+env(safe-area-inset-bottom))] pl-3 pr-44 pt-3 shadow-[0_-6px_24px_rgba(24,52,75,.1)] backdrop-blur sm:hidden">
        <a
          href={primaryCtaHref}
          target={checkoutUrl ? "_blank" : undefined}
          rel={checkoutUrl ? "noopener noreferrer" : undefined}
          className="flex min-h-11 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#B33A3E] px-3 py-3 text-xs font-black text-white shadow-[0_6px_16px_rgba(179,58,62,.2)]"
        >
          {checkoutUrl ? "Comprar" : "Ver temas"} <ArrowRight size={15} />
        </a>
      </div>
    </main>
  );
}

function ChristmasGarland() {
  const bulbs = [
    { x: 115, y: 35, color: "#B33A3E" },
    { x: 260, y: 54, color: "#D3B461" },
    { x: 405, y: 49, color: "#176345" },
    { x: 550, y: 20, color: "#B33A3E" },
    { x: 695, y: 12, color: "#D3B461" },
    { x: 840, y: 17, color: "#176345" },
    { x: 985, y: 37, color: "#B33A3E" },
    { x: 1130, y: 57, color: "#D3B461" },
    { x: 1275, y: 52, color: "#176345" },
    { x: 1400, y: 28, color: "#B33A3E" },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 hidden md:block"
    >
      <svg className="h-16 w-full" viewBox="0 0 1440 72" preserveAspectRatio="none">
        <path
          d="M0 5C176 73 301 73 470 27S797-4 960 31s312 51 480-21"
          fill="none"
          stroke="#315C43"
          strokeWidth="2.5"
        />
        {bulbs.map(({ x, y, color }) => (
          <g key={x}>
            <path d={`M${x} ${y - 11}v7`} stroke="#315C43" strokeWidth="2" />
            <circle cx={x} cy={y} r="5.5" fill={color} />
            <circle cx={x - 1.7} cy={y - 1.7} r="1.4" fill="#FFF9E8" fillOpacity=".9" />
          </g>
        ))}
      </svg>
    </div>
  );
}

function Feature({
  icon,
  title,
  text,
  tone,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  tone: string;
}) {
  return (
    <div className="flex items-center gap-3 sm:justify-center">
      <span className={`grid size-11 shrink-0 place-items-center rounded-2xl ${tone}`}>{icon}</span>
      <div>
        <h3 className="text-sm font-black text-[#234B3E]">{title}</h3>
        <p className="mt-0.5 text-xs leading-5 text-[#718491]">{text}</p>
      </div>
    </div>
  );
}

function Step({ number, title, text }: { number: string; title: string; text: string }) {
  return (
    <article className="rounded-2xl border border-[#DAE5D7] bg-[#FFFDF8]/90 p-5 shadow-[0_6px_20px_rgba(48,77,51,.06)] sm:p-6">
      <span className="grid size-10 place-items-center rounded-xl bg-[#F7E5DE] text-sm font-black text-[#A8323A]">
        {number}
      </span>
      <h3 className="mt-4 text-lg font-black text-[#173F35]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#5D7180]">{text}</p>
    </article>
  );
}
