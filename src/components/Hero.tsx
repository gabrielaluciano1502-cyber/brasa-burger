import { ArrowDown } from 'lucide-react';
import { HERO_IMAGE } from '../config';

interface HeroProps {
  onExploreMenu: () => void;
}

const HIGHLIGHTS = [
  {
    index: '01.',
    title: 'Blend diário na brasa',
    description: 'Carne moída e selada em alta temperatura para sabor defumado autêntico.',
  },
  {
    index: '02.',
    title: 'Pão brioche tostado',
    description: 'Macio por dentro, selado na manteiga e montado sempre na hora do pedido.',
  },
  {
    index: '03.',
    title: 'Pedido direto no WhatsApp',
    description: 'Personalize adicionais, confira o total e envie seu pedido em segundos.',
  },
];

export function Hero({ onExploreMenu }: HeroProps) {
  return (
    <section
      id="topo"
      className="relative w-full overflow-hidden border-b border-[#2F2A26] bg-[#0F0E0D]"
    >
      {/* Full-bleed atmospheric burger photography with measured contrast scrim */}
      <div className="relative flex min-h-[520px] items-center sm:min-h-[580px] lg:min-h-[640px]">
        <img
          src={HERO_IMAGE}
          alt="Hambúrguer artesanal Brasa Burger grelhado na brasa com cheddar derretido e bacon crocante"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center sm:object-[65%_50%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F0E0D] via-[#0F0E0D]/88 to-[#0F0E0D]/30 sm:via-[#0F0E0D]/78"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F0E0D] via-transparent to-[#0F0E0D]/35"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold tracking-[0.14em] text-[#D98E3A]">
              Hamburgueria artesanal · Preparado na brasa
            </p>

            <h1
              className="font-display font-bold leading-[1.04] tracking-[0.01em] text-[#F4EDE2]"
              style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.35rem)' }}
            >
              Seu próximo hambúrguer favorito está aqui.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D8CEC0] sm:text-lg">
              Smash, blends artesanais e combinações irresistíveis. Escolha seus
              favoritos e peça sem complicação.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onExploreMenu}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-lg bg-[#C83E2B] px-7 py-3 text-base font-semibold text-[#F4EDE2] transition-colors hover:bg-[#AB3120] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EDE2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0E0D]"
              >
                <span>Explorar cardápio</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#contato"
                className="inline-flex min-h-[48px] items-center whitespace-nowrap text-sm font-medium text-[#C5BAA9] underline decoration-[#544A42] underline-offset-4 transition-colors hover:text-[#F4EDE2] hover:decoration-[#F4EDE2]"
              >
                Horários e entrega
              </a>
            </div>

            <p className="mt-10 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A89E91]">
              <span>Retirada no balcão ou entrega</span>
              <span aria-hidden="true">·</span>
              <span>Terça a Domingo, a partir das 18h</span>
              <span aria-hidden="true">·</span>
              <span>Projeto demonstrativo</span>
            </p>
          </div>
        </div>
      </div>

      {/* Subtle 3-column craftsmanship strip below hero */}
      <div className="border-t border-[#2F2A26] bg-[#141211]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#2F2A26] px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
          {HIGHLIGHTS.map((item) => (
            <div key={item.index} className="py-5 md:px-6 md:first:pl-0 md:last:pr-0">
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-sm font-semibold text-[#C83E2B]">
                  {item.index}
                </span>
                <h2 className="text-sm font-semibold text-[#F4EDE2]">
                  {item.title}
                </h2>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A89E91]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
