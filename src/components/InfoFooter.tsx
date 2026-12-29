import { Clock, ExternalLink, MapPin, MessageCircle, Truck } from 'lucide-react';
import { STORE_CONFIG } from '../config';
import { buildWhatsAppUrl, formatBRL } from '../utils/format';

interface InfoFooterProps {
  onDemoLinkClick: (label: string) => void;
}

export function InfoFooter({ onDemoLinkClick }: InfoFooterProps) {
  const contactMessage =
    'Olá! Estou vendo o cardápio digital demonstrativo da Brasa Burger e gostaria de mais informações.';
  const contactUrl = buildWhatsAppUrl(contactMessage);

  return (
    <footer
      id="contato"
      className="border-t border-[#2F2A26] bg-[#141211] text-[#F4EDE2]"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#2F2A26] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-[#C83E2B]">
              Onde estamos
            </p>
            <h2 className="font-display mt-1.5 text-3xl font-bold text-[#F4EDE2] sm:text-4xl">
              Informações e atendimento
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#A89E91]">
            Dados abaixo são fictícios e demonstrativos, prontos para
            substituição pelas informações reais do estabelecimento.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Horário */}
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F4EDE2]">
              <Clock className="h-4 w-4 text-[#C83E2B]" aria-hidden="true" />
              <h3>Horário de funcionamento</h3>
            </div>
            <dl className="mt-4 space-y-2.5 text-sm">
              {STORE_CONFIG.hours.map((entry) => (
                <div
                  key={entry.days}
                  className="flex flex-col border-b border-[#2F2A26]/70 pb-2 last:border-b-0"
                >
                  <dt className="text-[#C5BAA9]">{entry.days}</dt>
                  <dd className="tabular-nums font-medium text-[#F4EDE2]">
                    {entry.time}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Endereço */}
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F4EDE2]">
              <MapPin className="h-4 w-4 text-[#C83E2B]" aria-hidden="true" />
              <h3>Endereço demonstrativo</h3>
            </div>
            <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed text-[#C5BAA9]">
              <p className="font-medium text-[#F4EDE2]">
                {STORE_CONFIG.address.street}
              </p>
              <p>
                {STORE_CONFIG.address.neighborhood} ·{' '}
                {STORE_CONFIG.address.cityState}
              </p>
              <p className="tabular-nums">CEP {STORE_CONFIG.address.zip}</p>
              <p className="pt-1 text-xs text-[#A89E91]">
                {STORE_CONFIG.address.reference}
              </p>
            </address>
          </div>

          {/* Entrega e retirada */}
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F4EDE2]">
              <Truck className="h-4 w-4 text-[#C83E2B]" aria-hidden="true" />
              <h3>Entrega e retirada</h3>
            </div>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#C5BAA9]">
              <li>
                <span className="font-medium text-[#F4EDE2]">Retirada:</span>{' '}
                balcão pronto em {STORE_CONFIG.delivery.pickupEstimate} (sem
                taxa)
              </li>
              <li>
                <span className="font-medium text-[#F4EDE2]">Entrega:</span>{' '}
                previsão de {STORE_CONFIG.delivery.deliveryEstimate}
              </li>
              <li>
                <span className="font-medium text-[#F4EDE2]">Taxa:</span>{' '}
                <span className="tabular-nums">
                  {formatBRL(STORE_CONFIG.delivery.fee)}
                </span>{' '}
                (grátis acima de{' '}
                <span className="tabular-nums">
                  {formatBRL(STORE_CONFIG.delivery.freeThreshold)}
                </span>
                )
              </li>
              <li className="text-xs text-[#A89E91]">
                {STORE_CONFIG.delivery.radius}
              </li>
            </ul>
          </div>

          {/* Contato e redes */}
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F4EDE2]">
              <MessageCircle
                className="h-4 w-4 text-[#C83E2B]"
                aria-hidden="true"
              />
              <h3>Fale com a gente</h3>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#C5BAA9]">
              Dúvidas sobre o cardápio ou pedidos? Envie uma mensagem direta.
            </p>
            <a
              href={contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#25804B] px-4 py-2.5 text-sm font-semibold text-[#F4EDE2] transition-colors hover:bg-[#1F6C3F] sm:w-auto"
            >
              <span>Chamar no WhatsApp</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <p className="tabular-nums mt-2 text-xs text-[#A89E91]">
              Placeholder: {STORE_CONFIG.whatsappDisplay}
            </p>

            <div className="mt-5 flex flex-wrap gap-4 border-t border-[#2F2A26]/70 pt-4">
              {STORE_CONFIG.socials.map((social) => (
                <button
                  key={social.label}
                  type="button"
                  onClick={() => onDemoLinkClick(social.label)}
                  className="cursor-pointer text-xs font-medium text-[#C5BAA9] underline decoration-[#544A42] underline-offset-4 transition-colors hover:text-[#F4EDE2]"
                >
                  {social.label} ({social.handle})
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-[11px] text-[#9E9386]">
              Links sociais ilustrativos de demonstração
            </p>
          </div>
        </div>

        {/* Quiet bottom line */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[#2F2A26] pt-6 text-xs text-[#A89E91] sm:flex-row sm:items-center">
          <p>
            © 2026 <strong className="font-semibold text-[#F4EDE2]">BRASA BURGER</strong>
            <span aria-hidden="true"> · </span>
            Cardápio digital demonstrativo para portfólio
          </p>
          <a
            href="#topo"
            className="font-medium text-[#C5BAA9] transition-colors hover:text-[#F4EDE2]"
          >
            Voltar ao topo
          </a>
        </div>
      </div>
    </footer>
  );
}
