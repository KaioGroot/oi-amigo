import { ArrowRight, MessageCircle } from "lucide-react";

const stories = [
  {
    name: "Juliana Oliveira",
    title: "Uma tarde inteira de descobertas",
    summary:
      "Juliana conta que o filho passou a tarde fazendo experimentos e aprendendo sobre ciência.",
    image: "/images/depoimento-juliana.jpg",
    alt: "Conversa autorizada de Juliana Oliveira contando que o filho se divertiu com os experimentos e aprendeu sobre ciência.",
  },
  {
    name: "Camila Santos",
    title: "A curiosidade pela próxima experiência",
    summary:
      "Camila relata que o filho quis entender como as coisas funcionavam e perguntou pela próxima experiência.",
    image: "/images/depoimento-camila.jpg",
    alt: "Conversa autorizada de Camila Santos contando que o filho ficou curioso sobre como os experimentos funcionavam.",
  },
  {
    name: "Fernanda Silva",
    title: "Mais vontade de experimentar e aprender",
    summary:
      "Fernanda conta que o filho pediu para fazer mais experimentos e demonstrou interesse por ciências.",
    image: "/images/depoimento-fernanda.jpg",
    alt: "Conversa autorizada de Fernanda Silva contando que o filho pediu para fazer mais experimentos e se interessou por ciências.",
  },
];

type SocialProofGalleryProps = {
  checkoutUrl?: string;
};

export function SocialProofGallery({ checkoutUrl }: SocialProofGalleryProps) {
  return (
    <section
      id="relatos"
      className="scroll-mt-24 border-y border-[#F0DFB3] bg-[#FFF8E8]"
      aria-labelledby="social-proof-title"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F0D98E] bg-white px-3.5 py-2 text-[10px] font-black uppercase tracking-[.15em] text-[#9E6B00]">
            <MessageCircle size={14} /> Relatos reais de famílias
          </span>
          <h2
            id="social-proof-title"
            className="mt-5 text-3xl font-black leading-tight tracking-[-.035em] text-[#17344C] sm:text-4xl"
          >
            Quando a criança se envolve, a curiosidade continua depois da atividade.
          </h2>
          <p className="mt-4 leading-7 text-[#5D7180]">
            Nestas mensagens autorizadas, as famílias contam sobre crianças curiosas, envolvidas e
            querendo descobrir mais. São experiências anteriores com a marca; o kit digital desta
            página ainda está em desenvolvimento.
          </p>
        </div>

        <div
          aria-label="Relatos de famílias"
          className="mx-auto mt-10 flex max-w-6xl snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:gap-5 md:overflow-visible lg:grid-cols-3"
        >
          {stories.map((story) => (
            <article
              key={story.name}
              className="w-[88vw] max-w-[420px] shrink-0 snap-center overflow-hidden rounded-[1.5rem] border border-[#F0E4C6] bg-white shadow-[0_10px_30px_rgba(74,57,20,.08)] md:w-auto md:max-w-none"
            >
              <figure>
                <a
                  href={story.image}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Abrir a conversa de ${story.name} em tamanho completo`}
                  className="block overflow-hidden bg-[#FFF8E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1479B8]"
                >
                  <img
                    src={story.image}
                    alt={story.alt}
                    width={1199}
                    height={1312}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full object-contain"
                  />
                </a>
                <figcaption className="p-5 sm:p-6">
                  <p className="text-[10px] font-black uppercase tracking-[.15em] text-[#B47A00]">
                    Relato de {story.name}
                  </p>
                  <h3 className="mt-2 text-lg font-black leading-6 text-[#23445B]">
                    {story.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#647A86]">{story.summary}</p>
                </figcaption>
              </figure>
            </article>
          ))}
        </div>

        <p className="mt-2 text-center text-xs font-semibold text-[#788994] md:hidden">
          Deslize para ver as outras conversas.
        </p>

        <div className="mx-auto mt-8 flex max-w-6xl flex-col items-start justify-between gap-4 rounded-[1.5rem] border border-[#F0E4C6] bg-white px-5 py-5 shadow-[0_8px_24px_rgba(74,57,20,.05)] sm:flex-row sm:items-center sm:px-7">
          <div>
            <h3 className="text-base font-black text-[#23445B] sm:text-lg">
              Curiosidade, perguntas e vontade de tentar de novo: é esse tipo de momento que
              queremos inspirar.
            </h3>
            <p className="mt-1 text-sm leading-6 text-[#647A86]">
              Conheça a proposta que estamos preparando para ajudar você a começar.
            </p>
          </div>
          <a
            href={checkoutUrl || "#proposta"}
            target={checkoutUrl ? "_blank" : undefined}
            rel={checkoutUrl ? "noopener noreferrer" : undefined}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#F46A3D] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#DF542D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F46A3D]"
          >
            {checkoutUrl ? "Acessar oferta" : "Conhecer a proposta"} <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
