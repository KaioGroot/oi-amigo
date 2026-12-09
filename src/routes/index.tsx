import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  Brain,
  Check,
  Download,
  Heart,
  Hash,
  Palette,
  Printer,
  Puzzle,
  Shapes,
  Sparkles,
  Star,
} from "lucide-react";
import type { ReactNode } from "react";
import { SocialProofGallery } from "../components/social-proof-gallery";

export const Route = createFileRoute("/")({
  component: Index,
});

const categories = [
  {
    icon: Hash,
    title: "Alfabeto e números",
    detail: "Letras, contagem e primeiros desafios",
    color: "bg-[#E4F3FC] text-[#1479B8]",
  },
  {
    icon: Shapes,
    title: "Formas e cores",
    detail: "Observar, comparar e reconhecer",
    color: "bg-[#FFF2C8] text-[#B47A00]",
  },
  {
    icon: Brain,
    title: "Atenção e memória",
    detail: "Pequenos desafios para pensar",
    color: "bg-[#E7F5E9] text-[#3D9655]",
  },
  {
    icon: Palette,
    title: "Desenho e pintura",
    detail: "Espaço para criar e colorir",
    color: "bg-[#FFE9DF] text-[#E85D32]",
  },
  {
    icon: Puzzle,
    title: "Jogos educativos",
    detail: "Aprender brincando em cada página",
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
];

function Index() {
  const checkoutUrl = import.meta.env.VITE_CHECKOUT_URL?.trim();
  const primaryCtaHref = checkoutUrl || "#atividades";
  const primaryCtaLabel = checkoutUrl ? "Acessar oferta" : "Explorar atividades";

  return (
    <main
      id="topo"
      className="min-h-screen overflow-hidden bg-[#FFFCF4] pb-20 text-[#18344B] sm:pb-0"
    >
      <div className="bg-[#125B8A] px-4 py-2.5 text-center text-[11px] font-bold tracking-wide text-white sm:text-sm">
        ATIVIDADES PARA IMPRIMIR, CRIAR E DESCOBRIR EM FAMÍLIA
      </div>

      <header className="sticky top-0 z-30 border-b border-[#E5EDF1]/80 bg-[#FFFCF4]/95 shadow-[0_3px_14px_rgba(24,52,75,.04)] backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8 sm:py-4">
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
              className="h-[48px] w-auto max-w-[160px] object-contain sm:h-[62px] sm:max-w-[220px]"
            />
          </a>
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 text-sm font-bold text-[#52697A] md:flex"
          >
            <a className="transition hover:text-[#1479B8]" href="#atividades">
              Atividades
            </a>
            <a className="transition hover:text-[#1479B8]" href="#relatos">
              Relatos
            </a>
            <a className="transition hover:text-[#1479B8]" href="#como-funciona">
              Como funciona
            </a>
            <a className="transition hover:text-[#1479B8]" href="#proposta">
              O kit
            </a>
            <a className="transition hover:text-[#1479B8]" href="#duvidas">
              Dúvidas
            </a>
          </nav>
          <a
            href={primaryCtaHref}
            target={checkoutUrl ? "_blank" : undefined}
            rel={checkoutUrl ? "noopener noreferrer" : undefined}
            className="shrink-0 rounded-full bg-[#1479B8] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#125B8A] sm:px-5 sm:py-3 sm:text-sm"
          >
            {primaryCtaLabel} <ArrowRight className="ml-1 inline" size={15} />
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,_#FFF0C3_0%,_#FFFCF4_55%)]">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-10 text-center sm:px-8 sm:pb-20 sm:pt-14">
          <div className="mx-auto max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F5D982] bg-white/80 px-3.5 py-2 text-[10px] font-black uppercase tracking-[.12em] text-[#8E6500] sm:text-xs">
              <Star size={14} fill="currentColor" /> Uma ideia nova começa com curiosidade
            </div>
            <h1 className="mx-auto mt-5 max-w-4xl text-[2.45rem] font-black leading-[1.04] tracking-[-.045em] text-[#17344C] sm:text-6xl">
              Mais ideias para brincar, criar e{" "}
              <span className="text-[#1479B8]">descobrir em família.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-[#52697A] sm:text-lg sm:leading-8">
              O Mundo das Descobertas Kids está preparando um kit digital de atividades para
              imprimir, com propostas de alfabeto, números, formas, cores, desenho e pequenos
              desafios.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2 text-[11px] font-extrabold text-[#23445B] sm:text-xs">
              {["Arquivo digital", "Para imprimir em casa", "5 frentes de atividades"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#DCEAF1] bg-white/90 px-3 py-2 shadow-sm"
                  >
                    <Check className="mr-1 inline text-[#3D9655]" size={14} strokeWidth={3} />
                    {item}
                  </span>
                ),
              )}
            </div>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={checkoutUrl || "#atividades"}
                target={checkoutUrl ? "_blank" : undefined}
                rel={checkoutUrl ? "noopener noreferrer" : undefined}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F04632] px-8 py-4 text-base font-black text-white shadow-[0_12px_28px_rgba(240,70,50,.24)] transition hover:-translate-y-0.5 hover:bg-[#D93827]"
              >
                {checkoutUrl ? "Quero meu kit" : "Ver as atividades"} <ArrowRight size={18} />
              </a>
              <a
                href="#como-funciona"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-extrabold text-[#1479B8] transition hover:text-[#125B8A]"
              >
                Ver como funciona <ArrowDown size={15} />
              </a>
            </div>
            <p className="mt-4 text-xs leading-5 text-[#718491]">
              Kit em desenvolvimento. A oferta ainda não está aberta e as cenas são ilustrativas.
            </p>
          </div>

          <div className="mx-auto mt-9 grid max-w-6xl gap-4 md:grid-cols-[1.35fr_.65fr] md:items-stretch">
            <figure className="relative overflow-hidden rounded-[1.8rem] border-[6px] border-white bg-white shadow-[0_24px_70px_rgba(26,72,101,.17)] sm:rounded-[2.2rem] sm:border-[9px]">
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
            <figure className="relative overflow-hidden rounded-[1.8rem] border-[6px] border-white bg-white shadow-[0_18px_48px_rgba(26,72,101,.12)] sm:rounded-[2.2rem] sm:border-[9px]">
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

      <section aria-label="Sobre a proposta" className="border-y border-[#E5EDF1] bg-white">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-6 sm:grid-cols-3 sm:px-8 sm:py-7">
          <Feature
            icon={<Download size={19} />}
            title="Formato digital"
            text="Formato digital pensado para imprimir em casa."
          />
          <Feature
            icon={<Sparkles size={19} />}
            title="Aprender brincando"
            text="Cinco frentes de atividades em preparação."
          />
          <Feature
            icon={<Heart size={19} />}
            title="Momentos em família"
            text="Propostas para brincar e descobrir em família."
          />
        </div>
      </section>

      <section className="bg-[#FFF3CC]" aria-labelledby="inspiration-title">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1fr_.9fr]">
          <div>
            <span className="text-xs font-black uppercase tracking-[.18em] text-[#A06B00]">
              Para os dias em que falta uma ideia
            </span>
            <h2
              id="inspiration-title"
              className="mt-4 max-w-2xl text-3xl font-black leading-tight tracking-[-.035em] text-[#17344C] sm:text-4xl"
            >
              A curiosidade aparece. Nem sempre a próxima brincadeira também.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-[#5C6871]">
              O Mundo das Descobertas Kids está sendo criado para reunir ideias de desenho,
              contagem, observação e pequenos desafios em um só lugar — prontas para sair da tela e
              chegar à mesa de casa.
            </p>
            <a
              href="#atividades"
              className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#F46A3D] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_9px_22px_rgba(244,106,61,.2)] transition hover:-translate-y-0.5 hover:bg-[#DF542D]"
            >
              Explorar as atividades <ArrowRight size={17} />
            </a>
          </div>

          <div className="rounded-[1.8rem] border border-[#F0D98A] bg-white p-5 shadow-[0_12px_35px_rgba(97,75,23,.08)] sm:p-7">
            <p className="text-xs font-black uppercase tracking-[.15em] text-[#1479B8]">
              Uma ideia pode virar...
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                { icon: Palette, label: "um desenho", color: "bg-[#FFE9DF] text-[#E85D32]" },
                { icon: Hash, label: "uma contagem", color: "bg-[#E4F3FC] text-[#1479B8]" },
                { icon: Shapes, label: "um jogo de formas", color: "bg-[#FFF2C8] text-[#B47A00]" },
                { icon: Puzzle, label: "um pequeno desafio", color: "bg-[#F1E9FC] text-[#8653B8]" },
              ].map(({ icon: Icon, label, color }) => (
                <div
                  key={label}
                  className="flex min-h-24 flex-col justify-between rounded-2xl bg-[#FFFCF4] p-3 sm:min-h-28 sm:p-4"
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
              Os temas estão em desenvolvimento e podem mudar até a versão final.
            </p>
          </div>
        </div>
      </section>

      <section
        id="atividades"
        className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28"
      >
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-black uppercase tracking-[.18em] text-[#1479B8]">
            IDEIAS PARA DIFERENTES MOMENTOS
          </span>
          <h2 className="mt-4 text-3xl font-black leading-tight tracking-[-.035em] sm:text-4xl">
            Uma proposta, cinco caminhos para descobrir.
          </h2>
          <p className="mt-4 text-base leading-7 text-[#5D7180]">
            Cada tema foi pensado para convidar a criança a observar, criar, contar e experimentar
            no próprio ritmo.
          </p>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
          {categories.map(({ icon: Icon, title, detail, color }) => (
            <article
              key={title}
              className="flex items-center gap-3 rounded-2xl border border-[#E6EDF0] bg-white p-4 shadow-[0_6px_22px_rgba(29,61,79,.04)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(29,61,79,.09)] sm:flex-col sm:items-start sm:p-5"
            >
              <span className={`grid size-12 shrink-0 place-items-center rounded-2xl ${color}`}>
                <Icon size={22} />
              </span>
              <div>
                <h3 className="text-sm font-extrabold leading-5 text-[#23445B]">{title}</h3>
                <p className="mt-1 text-xs leading-5 text-[#718491]">{detail}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-center text-[11px] leading-5 text-[#788994]">
          Categorias planejadas para o kit. O conteúdo final está em preparação.
        </p>
      </section>

      <section
        id="na-pratica"
        className="scroll-mt-24 border-y border-[#DDEBE6] bg-[#F0F7F3]"
        aria-labelledby="preview-title"
      >
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#CFE5D8] bg-white px-3.5 py-2 text-[10px] font-black uppercase tracking-[.15em] text-[#287250]">
              <Printer size={14} /> Veja o conceito em cena
            </span>
            <h2
              id="preview-title"
              className="mt-5 text-3xl font-black leading-tight tracking-[-.035em] text-[#17344C] sm:text-4xl"
            >
              Do papel à mesa: veja o tipo de atividade que estamos preparando.
            </h2>
            <p className="mt-4 leading-7 text-[#52697A]">
              Explore uma amostra visual da proposta: atividades para colorir, observar e fazer em
              família. Toque em uma imagem para ampliar.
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
                  className="block overflow-hidden bg-[#EDE9E0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1479B8]"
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
                  <p className="text-[10px] font-black uppercase tracking-[.14em] text-[#287250]">
                    Cena ilustrativa · 0{index + 1}
                  </p>
                  <h3 className="mt-2 text-base font-extrabold leading-5 text-[#23445B]">
                    {preview.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-[#647A86]">{preview.detail}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-4 text-center text-xs leading-6 text-[#637A6C]">
            Imagens ilustrativas; as páginas finais ainda estão sendo preparadas.
          </p>
          <div className="mx-auto mt-8 flex max-w-5xl flex-col items-start justify-between gap-4 rounded-[1.5rem] border border-[#DCE9E1] bg-white px-5 py-5 shadow-[0_8px_24px_rgba(29,69,49,.05)] sm:flex-row sm:items-center sm:px-7">
            <div>
              <h3 className="text-base font-black text-[#23445B] sm:text-lg">
                Mais ideias para transformar curiosidade em brincadeira.
              </h3>
              <p className="mt-1 text-sm leading-6 text-[#647A86]">
                Entenda como o kit foi pensado para sair do digital e chegar à mesa de casa.
              </p>
            </div>
            <a
              href="#como-funciona"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#1479B8] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#125B8A]"
            >
              Ver como funciona <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <SocialProofGallery checkoutUrl={checkoutUrl} />

      <section
        id="como-funciona"
        className="scroll-mt-24 bg-[#FFF3CC]"
        aria-labelledby="steps-title"
      >
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-black uppercase tracking-[.18em] text-[#A06B00]">
              Fácil de entender, simples de preparar
            </span>
            <h2
              id="steps-title"
              className="mt-4 text-3xl font-black leading-tight tracking-[-.035em] text-[#17344C] sm:text-4xl"
            >
              Escolha uma ideia. Prepare o papel. Descubram juntos.
            </h2>
            <p className="mt-4 leading-7 text-[#5C6871]">
              A experiência planejada é direta: atividades digitais para imprimir e explorar com a
              criança, no ritmo de vocês.
            </p>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            <Step
              number="01"
              title="Escolham"
              text="Escolham um tema entre as atividades do kit."
            />
            <Step
              number="02"
              title="Preparem"
              text="Baixem e imprimam a atividade quando o kit estiver disponível."
            />
            <Step
              number="03"
              title="Descubram"
              text="Aproveitem a atividade para criar e conversar juntos."
            />
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 rounded-[1.8rem] bg-[#EAF6FC] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-3xl">
            <span className="text-xs font-black uppercase tracking-[.16em] text-[#1479B8]">
              Uma proposta para a rotina de casa
            </span>
            <h2 className="mt-3 text-2xl font-black leading-tight tracking-[-.035em] text-[#17344C] sm:text-3xl">
              Tenha uma ideia à mão para o próximo “o que vamos fazer?”.
            </h2>
            <p className="mt-3 leading-6 text-[#52697A]">
              Explore as atividades planejadas para imprimir, criar e descobrir em família.
            </p>
          </div>
          <a
            href="#proposta"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#F46A3D] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_9px_22px_rgba(244,106,61,.18)] transition hover:-translate-y-0.5 hover:bg-[#DF542D]"
          >
            Ver a proposta completa <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <section
        id="proposta"
        className="scroll-mt-24 bg-[#125B8A] px-5 py-16 text-white sm:px-8 sm:py-24"
        aria-labelledby="offer-title"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1fr_.8fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.16em] text-[#FFE28A]">
              <Sparkles size={13} /> A proposta do kit
            </span>
            <h2
              id="offer-title"
              className="mt-5 max-w-2xl text-3xl font-black leading-tight tracking-[-.035em] sm:text-4xl"
            >
              Uma coleção digital para tirar as ideias do papel e levar a descoberta para a rotina.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-white/80">
              Reúna atividades de desenho, contagem, formas e cores em um só lugar. O conteúdo está
              sendo preparado; a compra será aberta quando a versão final estiver pronta.
            </p>
            <ul className="mt-6 space-y-3 text-sm font-semibold text-white/90">
              {[
                "Arquivo digital planejado para baixar e imprimir",
                "Atividades de letras, números, cores e formas",
                "Ideias de desenho, atenção, memória e jogos",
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

          <div className="rounded-[1.7rem] bg-white p-5 text-[#18344B] shadow-2xl sm:rounded-[2rem] sm:p-7">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF2D4] px-3 py-1.5 text-[10px] font-black uppercase tracking-[.12em] text-[#9E6500]">
                <Star size={13} fill="currentColor" /> O que está sendo preparado
              </span>
              <h3 className="mt-3 text-2xl font-black tracking-tight sm:text-[1.7rem]">
                Mundo das Descobertas Kids
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#52697A]">
                Mais repertório de atividades para os momentos de curiosidade.
              </p>
            </div>
            <figure className="mx-auto mt-5 overflow-hidden rounded-2xl border border-[#DCEAF1] bg-[#F7FBFD]">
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
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#F46A3D] px-5 py-4 text-center text-base font-black text-white shadow-[0_10px_24px_rgba(244,106,61,.25)] transition hover:-translate-y-0.5 hover:bg-[#DF542D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F46A3D]"
              >
                Acessar a oferta <ArrowRight size={19} />
              </a>
            ) : (
              <div className="mt-6 rounded-2xl bg-[#F2F7FA] px-4 py-4 text-center">
                <p className="text-sm font-extrabold text-[#23445B]">
                  O kit ainda não está à venda
                </p>
                <p className="mt-1 text-xs leading-5 text-[#617887]">
                  Preço, prazo e condições serão publicados quando a oferta for definida.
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
          <span className="text-xs font-black uppercase tracking-[.18em] text-[#1479B8]">
            Antes de começar
          </span>
          <h2 id="faq-title" className="mt-4 text-3xl font-black tracking-[-.035em]">
            Dúvidas frequentes
          </h2>
        </div>
        <div className="mt-8 divide-y divide-[#E5EDF1]">
          {questions.map(([question, answer]) => (
            <details key={question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-extrabold text-[#23445B] marker:hidden">
                {question}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#E4F3FC] text-[#1479B8] transition group-open:rotate-180">
                  <ArrowDown size={15} />
                </span>
              </summary>
              <p className="max-w-2xl pt-3 pr-10 text-sm leading-6 text-[#5D7180]">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center rounded-[1.8rem] border border-[#DCEAF1] bg-[#F4FAFD] px-6 py-8 text-center sm:px-10">
          <h2 className="text-2xl font-black tracking-[-.035em] text-[#17344C] sm:text-3xl">
            Quer rever o que está sendo preparado?
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#617887]">
            Confira o estágio atual do Mundo das Descobertas Kids e as informações da oferta.
          </p>
          <a
            href="#proposta"
            className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#F46A3D] px-6 py-3.5 text-sm font-extrabold text-white transition hover:bg-[#DF542D]"
          >
            Ver o estado do kit <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <footer className="border-t border-[#E5EDF1] bg-white px-5 py-7 text-center text-xs leading-5 text-[#788994] sm:px-8">
        <p className="font-black text-[#23445B]">Mundo das Descobertas Kids</p>
        <p className="mt-1">Atividades educativas para imprimir e explorar em família.</p>
        <p className="mt-2">© {new Date().getFullYear()} · Todos os direitos reservados.</p>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E5EDF1] bg-white/95 py-3 pl-3 pr-44 shadow-[0_-6px_24px_rgba(24,52,75,.08)] backdrop-blur sm:hidden">
        <a
          href={primaryCtaHref}
          target={checkoutUrl ? "_blank" : undefined}
          rel={checkoutUrl ? "noopener noreferrer" : undefined}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#F46A3D] px-5 py-3.5 text-sm font-black text-white"
        >
          {checkoutUrl ? "Comprar" : "Explorar"} <ArrowRight size={17} />
        </a>
      </div>
    </main>
  );
}

function Feature({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <div className="flex items-center gap-3 sm:justify-center">
      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#E4F3FC] text-[#1479B8]">
        {icon}
      </span>
      <div>
        <h3 className="text-sm font-black text-[#23445B]">{title}</h3>
        <p className="mt-0.5 text-xs leading-5 text-[#718491]">{text}</p>
      </div>
    </div>
  );
}

function Step({ number, title, text }: { number: string; title: string; text: string }) {
  return (
    <article className="rounded-2xl border border-[#F0D98A] bg-white/80 p-5 shadow-[0_6px_20px_rgba(97,75,23,.05)] sm:p-6">
      <span className="grid size-10 place-items-center rounded-xl bg-[#FFF0B8] text-sm font-black text-[#A06B00]">
        {number}
      </span>
      <h3 className="mt-4 text-lg font-black text-[#23445B]">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[#5D7180]">{text}</p>
    </article>
  );
}
