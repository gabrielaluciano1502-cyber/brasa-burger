import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { STORE_CONFIG } from '../config';
import { CartItem, CheckoutForm, FulfillmentMode, PaymentMethod } from '../types';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  formatBRL,
  getCartItemTotal,
  getCartSubtotal,
  getCartTotalCount,
  getDeliveryFee,
} from '../utils/format';
import { ProductVisual } from './ProductVisual';

type DrawerStep = 'cart' | 'checkout' | 'review';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
  onNotify: (message: string) => void;
}

const INITIAL_FORM: CheckoutForm = {
  customerName: '',
  fulfillment: 'entrega',
  street: '',
  neighborhood: '',
  complement: '',
  payment: 'pix',
  changeFor: '',
  notes: '',
};

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onNotify,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [form, setForm] = useState<CheckoutForm>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCopied(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (items.length === 0 && step !== 'cart') {
      setStep('cart');
    }
  }, [items.length, step]);

  const subtotal = useMemo(() => getCartSubtotal(items), [items]);
  const totalCount = useMemo(() => getCartTotalCount(items), [items]);
  const deliveryFee = useMemo(
    () => getDeliveryFee(subtotal, form.fulfillment),
    [subtotal, form.fulfillment]
  );
  const finalTotal = subtotal + deliveryFee;

  const whatsappMessage = useMemo(
    () => buildWhatsAppMessage(items, form),
    [items, form]
  );
  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(whatsappMessage),
    [whatsappMessage]
  );

  if (!isOpen) return null;

  const validateAndProceed = () => {
    const nextErrors: Record<string, string> = {};
    if (!form.customerName.trim()) {
      nextErrors.customerName = 'Informe seu nome para identificar o pedido.';
    }
    if (form.fulfillment === 'entrega') {
      if (!form.street.trim()) {
        nextErrors.street = 'Informe a rua e o número para entrega.';
      }
      if (!form.neighborhood.trim()) {
        nextErrors.neighborhood = 'Informe o bairro.';
      }
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setStep('review');
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      onNotify('Mensagem copiada para a área de transferência.');
      setTimeout(() => setCopied(false), 2500);
    } catch {
      onNotify('Não foi possível copiar automaticamente. Selecione o texto manualmente.');
    }
  };

  const handleStartNewOrder = () => {
    onClearCart();
    setForm(INITIAL_FORM);
    setErrors({});
    setStep('cart');
    onClose();
    onNotify('Carrinho limpo. Pronto para um novo pedido.');
  };

  const stepTitle: Record<DrawerStep, string> = {
    cart: 'Seu pedido',
    checkout: 'Dados do pedido',
    review: 'Enviar pelo WhatsApp',
  };

  const freeDeliveryRemaining = Math.max(
    0,
    STORE_CONFIG.delivery.freeThreshold - subtotal
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={onClose}
    >
      <div
        className="animate-slide-right flex h-full w-full max-w-md flex-col border-l border-[#2F2A26] bg-[#141211] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[#2F2A26] px-5">
          <div className="flex items-center gap-2.5">
            {step !== 'cart' && (
              <button
                type="button"
                onClick={() =>
                  setStep(step === 'review' ? 'checkout' : 'cart')
                }
                aria-label="Voltar"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#C5BAA9] transition-colors hover:bg-[#221F1C] hover:text-[#F4EDE2]"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
            )}
            <div>
              <h2
                id="cart-drawer-title"
                className="font-display text-xl font-bold tracking-[0.02em] text-[#F4EDE2]"
              >
                {stepTitle[step]}
              </h2>
              {step === 'cart' && totalCount > 0 && (
                <p className="tabular-nums text-xs text-[#A89E91]">
                  {totalCount} {totalCount === 1 ? 'item' : 'itens'} no carrinho
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#C5BAA9] transition-colors hover:bg-[#221F1C] hover:text-[#F4EDE2]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {step === 'cart' && items.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#2F2A26] bg-[#181615] text-[#A89E91]">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="text-base font-semibold text-[#F4EDE2]">
                Seu carrinho está vazio
              </p>
              <p className="mt-1.5 max-w-xs text-sm text-[#A89E91]">
                Explore o cardápio da Brasa Burger e escolha seus hambúrgueres,
                combos, porções ou bebidas favoritos.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg bg-[#C83E2B] px-6 py-2.5 text-sm font-semibold text-[#F4EDE2] transition-colors hover:bg-[#AB3120]"
              >
                Ver cardápio
              </button>
            </div>
          )}

          {step === 'cart' && items.length > 0 && (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.cartItemId}
                  className="rounded-xl border border-[#2F2A26] bg-[#181615] p-3.5"
                >
                  <div className="flex gap-3.5">
                    <ProductVisual
                      name={item.name}
                      image={item.image}
                      visualVariant={item.visualVariant}
                      compact
                      className="h-16 w-20 shrink-0 rounded-lg border border-[#2F2A26]"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="truncate text-sm font-semibold text-[#F4EDE2]">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartItemId)}
                          aria-label={`Remover ${item.name}`}
                          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#A89E91] transition-colors hover:bg-[#2A1D1B] hover:text-[#E56756]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      {item.addons.length > 0 && (
                        <p className="mt-1 text-xs leading-relaxed text-[#C5BAA9]">
                          Adicionais:{' '}
                          {item.addons
                            .map((a) => `${a.name} (+${formatBRL(a.price)})`)
                            .join(', ')}
                        </p>
                      )}

                      {item.notes && (
                        <p className="mt-1 text-xs italic text-[#A89E91]">
                          Obs.: {item.notes}
                        </p>
                      )}

                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="flex items-center rounded-lg border border-[#2F2A26] bg-[#141211]">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateQuantity(item.cartItemId, -1)
                            }
                            aria-label={`Diminuir quantidade de ${item.name}`}
                            className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#F4EDE2] transition-colors hover:bg-[#221F1C]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="tabular-nums min-w-[1.75rem] text-center text-xs font-bold text-[#F4EDE2]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                            aria-label={`Aumentar quantidade de ${item.name}`}
                            className="flex h-9 w-9 cursor-pointer items-center justify-center text-[#F4EDE2] transition-colors hover:bg-[#221F1C]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="tabular-nums text-sm font-bold text-[#F4EDE2]">
                          {formatBRL(getCartItemTotal(item))}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              <div className="flex items-center justify-between pt-2 text-xs">
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer font-medium text-[#C5BAA9] underline underline-offset-4 hover:text-[#F4EDE2]"
                >
                  Adicionar mais itens
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClearCart();
                    onNotify('Todos os itens foram removidos do carrinho.');
                  }}
                  className="cursor-pointer font-medium text-[#A89E91] transition-colors hover:text-[#E56756]"
                >
                  Limpar carrinho
                </button>
              </div>
            </div>
          )}

          {step === 'checkout' && (
            <div className="space-y-5">
              {/* Nome */}
              <div>
                <label
                  htmlFor="checkout-name"
                  className="mb-1.5 block text-sm font-semibold text-[#F4EDE2]"
                >
                  Seu nome *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={form.customerName}
                  onChange={(e) => {
                    setForm({ ...form, customerName: e.target.value });
                    if (errors.customerName) {
                      setErrors({ ...errors, customerName: '' });
                    }
                  }}
                  placeholder="Ex.: Mariana Silva"
                  className="min-h-[46px] w-full rounded-lg border border-[#2F2A26] bg-[#181615] px-4 text-sm text-[#F4EDE2] placeholder-[#8E8377] focus:border-[#C83E2B] focus:outline-none"
                />
                {errors.customerName && (
                  <p className="mt-1.5 text-xs font-medium text-[#EF7A6B]">
                    {errors.customerName}
                  </p>
                )}
              </div>

              {/* Modalidade */}
              <div>
                <span className="mb-1.5 block text-sm font-semibold text-[#F4EDE2]">
                  Modalidade
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'entrega', label: 'Entrega' },
                      { id: 'retirada', label: 'Retirada no local' },
                    ] as { id: FulfillmentMode; label: string }[]
                  ).map((option) => {
                    const active = form.fulfillment === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          setForm({ ...form, fulfillment: option.id });
                          setErrors({
                            ...errors,
                            street: '',
                            neighborhood: '',
                          });
                        }}
                        className={`min-h-[46px] cursor-pointer rounded-lg border px-3 py-2 text-sm font-semibold transition-colors ${
                          active
                            ? 'border-[#C83E2B] bg-[#C83E2B]/15 text-[#F4EDE2]'
                            : 'border-[#2F2A26] bg-[#181615] text-[#C5BAA9] hover:border-[#49413A]'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-1.5 text-xs text-[#A89E91]">
                  {form.fulfillment === 'entrega'
                    ? freeDeliveryRemaining === 0
                      ? 'Entrega grátis aplicada para este pedido.'
                      : `Taxa demonstrativa de ${formatBRL(STORE_CONFIG.delivery.fee)} · Grátis acima de ${formatBRL(STORE_CONFIG.delivery.freeThreshold)}.`
                    : `Sem taxa · Previsão de preparo: ${STORE_CONFIG.delivery.pickupEstimate}.`}
                </p>
              </div>

              {/* Endereço (somente entrega) */}
              {form.fulfillment === 'entrega' && (
                <div className="space-y-3 rounded-xl border border-[#2F2A26] bg-[#181615] p-4">
                  <p className="text-xs font-semibold tracking-[0.08em] text-[#D98E3A]">
                    Endereço de entrega
                  </p>
                  <div>
                    <label
                      htmlFor="checkout-street"
                      className="mb-1 block text-xs font-medium text-[#C5BAA9]"
                    >
                      Rua e número *
                    </label>
                    <input
                      id="checkout-street"
                      type="text"
                      value={form.street}
                      onChange={(e) => {
                        setForm({ ...form, street: e.target.value });
                        if (errors.street) setErrors({ ...errors, street: '' });
                      }}
                      placeholder="Ex.: Rua das Flores, 123"
                      className="min-h-[44px] w-full rounded-lg border border-[#2F2A26] bg-[#141211] px-3.5 text-sm text-[#F4EDE2] placeholder-[#8E8377] focus:border-[#C83E2B] focus:outline-none"
                    />
                    {errors.street && (
                      <p className="mt-1 text-xs font-medium text-[#EF7A6B]">
                        {errors.street}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-neighborhood"
                      className="mb-1 block text-xs font-medium text-[#C5BAA9]"
                    >
                      Bairro *
                    </label>
                    <input
                      id="checkout-neighborhood"
                      type="text"
                      value={form.neighborhood}
                      onChange={(e) => {
                        setForm({ ...form, neighborhood: e.target.value });
                        if (errors.neighborhood) {
                          setErrors({ ...errors, neighborhood: '' });
                        }
                      }}
                      placeholder="Ex.: Centro"
                      className="min-h-[44px] w-full rounded-lg border border-[#2F2A26] bg-[#141211] px-3.5 text-sm text-[#F4EDE2] placeholder-[#8E8377] focus:border-[#C83E2B] focus:outline-none"
                    />
                    {errors.neighborhood && (
                      <p className="mt-1 text-xs font-medium text-[#EF7A6B]">
                        {errors.neighborhood}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-complement"
                      className="mb-1 block text-xs font-medium text-[#C5BAA9]"
                    >
                      Complemento ou referência
                    </label>
                    <input
                      id="checkout-complement"
                      type="text"
                      value={form.complement}
                      onChange={(e) =>
                        setForm({ ...form, complement: e.target.value })
                      }
                      placeholder="Apto, bloco, portão..."
                      className="min-h-[44px] w-full rounded-lg border border-[#2F2A26] bg-[#141211] px-3.5 text-sm text-[#F4EDE2] placeholder-[#8E8377] focus:border-[#C83E2B] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Forma de pagamento */}
              <div>
                <span className="mb-1.5 block text-sm font-semibold text-[#F4EDE2]">
                  Forma de pagamento
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'pix', label: 'Pix' },
                      { id: 'cartao', label: 'Cartão' },
                      { id: 'dinheiro', label: 'Dinheiro' },
                    ] as { id: PaymentMethod; label: string }[]
                  ).map((method) => {
                    const active = form.payment === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setForm({ ...form, payment: method.id })}
                        className={`min-h-[44px] cursor-pointer rounded-lg border px-2 py-2 text-sm font-semibold transition-colors ${
                          active
                            ? 'border-[#C83E2B] bg-[#C83E2B]/15 text-[#F4EDE2]'
                            : 'border-[#2F2A26] bg-[#181615] text-[#C5BAA9] hover:border-[#49413A]'
                        }`}
                      >
                        {method.label}
                      </button>
                    );
                  })}
                </div>

                {form.payment === 'dinheiro' && (
                  <div className="mt-3">
                    <label
                      htmlFor="checkout-change"
                      className="mb-1 block text-xs font-medium text-[#C5BAA9]"
                    >
                      Troco para quanto? (opcional)
                    </label>
                    <input
                      id="checkout-change"
                      type="text"
                      value={form.changeFor}
                      onChange={(e) =>
                        setForm({ ...form, changeFor: e.target.value })
                      }
                      placeholder="Ex.: R$ 100,00"
                      className="min-h-[44px] w-full rounded-lg border border-[#2F2A26] bg-[#181615] px-3.5 text-sm text-[#F4EDE2] placeholder-[#8E8377] focus:border-[#C83E2B] focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* Observações adicionais */}
              <div>
                <label
                  htmlFor="checkout-notes"
                  className="mb-1.5 block text-sm font-semibold text-[#F4EDE2]"
                >
                  Observações adicionais
                </label>
                <textarea
                  id="checkout-notes"
                  rows={2}
                  maxLength={250}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Algum detalhe sobre o pedido ou entrega?"
                  className="w-full resize-none rounded-lg border border-[#2F2A26] bg-[#181615] px-4 py-2.5 text-sm text-[#F4EDE2] placeholder-[#8E8377] focus:border-[#C83E2B] focus:outline-none"
                />
              </div>

              <p className="text-xs leading-relaxed text-[#A89E91]">
                Nenhum pagamento é cobrado neste site. Na próxima etapa você
                revisa a mensagem pronta e confirma o envio diretamente no
                WhatsApp.
              </p>
            </div>
          )}

          {step === 'review' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-[#D98E3A]/40 bg-[#D98E3A]/10 p-4">
                <p className="text-sm font-semibold text-[#F4EDE2]">
                  Seu pedido ainda não foi enviado.
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#D8CEC0]">
                  Confira o resumo abaixo e toque em{' '}
                  <strong>Abrir WhatsApp para enviar</strong> para confirmar o
                  envio da mensagem à hamburgueria.
                </p>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.08em] text-[#A89E91]">
                    Mensagem gerada
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#D98E3A] hover:text-[#F4EDE2]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copiada</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copiar texto</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="whitespace-pre-wrap break-words rounded-xl border border-[#2F2A26] bg-[#181615] p-4 font-sans text-xs leading-relaxed text-[#F4EDE2]">
                  {whatsappMessage}
                </pre>
              </div>

              <p className="text-xs leading-relaxed text-[#A89E91]">
                Número placeholder configurado para demonstração:{' '}
                <span className="tabular-nums text-[#C5BAA9]">
                  {STORE_CONFIG.whatsappDisplay}
                </span>
                . Substitua em{' '}
                <code className="text-[#C5BAA9]">src/config.ts</code> pelo
                número real da hamburgueria.
              </p>

              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full cursor-pointer py-2 text-center text-xs font-semibold text-[#C5BAA9] underline underline-offset-4 hover:text-[#F4EDE2]"
              >
                Editar dados do pedido
              </button>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="shrink-0 border-t border-[#2F2A26] bg-[#181615] p-5">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#C5BAA9]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatBRL(subtotal)}</span>
              </div>
              {step !== 'cart' && form.fulfillment === 'entrega' && (
                <div className="flex justify-between text-[#C5BAA9]">
                  <span>Taxa de entrega</span>
                  <span className="tabular-nums">
                    {deliveryFee === 0 ? 'Grátis' : formatBRL(deliveryFee)}
                  </span>
                </div>
              )}
              <div className="flex items-baseline justify-between border-t border-[#2F2A26] pt-2 text-base font-bold text-[#F4EDE2]">
                <span>{step === 'cart' ? 'Total estimado' : 'Total final'}</span>
                <span className="tabular-nums text-lg text-[#F4EDE2]">
                  {formatBRL(step === 'cart' ? subtotal : finalTotal)}
                </span>
              </div>
            </div>

            {step === 'cart' && (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#C83E2B] px-5 py-3 text-base font-semibold text-[#F4EDE2] transition-colors hover:bg-[#AB3120]"
              >
                Finalizar pedido
              </button>
            )}

            {step === 'checkout' && (
              <button
                type="button"
                onClick={validateAndProceed}
                className="mt-4 flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#C83E2B] px-5 py-3 text-base font-semibold text-[#F4EDE2] transition-colors hover:bg-[#AB3120]"
              >
                Preparar mensagem no WhatsApp
              </button>
            )}

            {step === 'review' && (
              <div className="mt-4 space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#25804B] px-5 py-3 text-sm font-semibold text-[#F4EDE2] transition-colors hover:bg-[#1F6C3F] sm:text-base"
                >
                  <span>Abrir WhatsApp para enviar</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleStartNewOrder}
                  className="flex min-h-[42px] w-full cursor-pointer items-center justify-center rounded-lg border border-[#2F2A26] bg-transparent px-4 py-2 text-xs font-semibold text-[#C5BAA9] transition-colors hover:border-[#4A4139] hover:text-[#F4EDE2]"
                >
                  Limpar carrinho e iniciar novo pedido
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
