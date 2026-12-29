import { STORE_CONFIG } from '../config';
import { CartItem, CheckoutForm } from '../types';

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function getCartItemUnitPrice(item: CartItem): number {
  const addonsTotal = item.addons.reduce((sum, addon) => sum + addon.price, 0);
  return item.basePrice + addonsTotal;
}

export function getCartItemTotal(item: CartItem): number {
  return getCartItemUnitPrice(item) * item.quantity;
}

export function getCartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + getCartItemTotal(item), 0);
}

export function getDeliveryFee(
  subtotal: number,
  fulfillment: CheckoutForm['fulfillment']
): number {
  if (fulfillment === 'retirada') return 0;
  if (subtotal >= STORE_CONFIG.delivery.freeThreshold) return 0;
  return STORE_CONFIG.delivery.fee;
}

export function getCartTotalCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

const PAYMENT_LABELS: Record<CheckoutForm['payment'], string> = {
  pix: 'Pix',
  cartao: 'Cartão',
  dinheiro: 'Dinheiro',
};

export function buildWhatsAppMessage(
  items: CartItem[],
  form: CheckoutForm
): string {
  const subtotal = getCartSubtotal(items);
  const deliveryFee = getDeliveryFee(subtotal, form.fulfillment);
  const total = subtotal + deliveryFee;

  const lines: string[] = [];
  lines.push(`*NOVO PEDIDO — ${STORE_CONFIG.name}*`);
  lines.push('');
  lines.push(`*Cliente:* ${form.customerName.trim()}`);
  lines.push(
    `*Modalidade:* ${
      form.fulfillment === 'entrega' ? 'Entrega' : 'Retirada no local'
    }`
  );

  if (form.fulfillment === 'entrega') {
    const addressParts = [form.street.trim(), form.neighborhood.trim()].filter(
      Boolean
    );
    lines.push(`*Endereço:* ${addressParts.join(' — ')}`);
    if (form.complement.trim()) {
      lines.push(`*Complemento/Ref.:* ${form.complement.trim()}`);
    }
  }

  let paymentText = PAYMENT_LABELS[form.payment];
  if (form.payment === 'dinheiro' && form.changeFor.trim()) {
    paymentText += ` (troco para ${form.changeFor.trim()})`;
  }
  lines.push(`*Pagamento:* ${paymentText}`);

  lines.push('');
  lines.push('*ITENS DO PEDIDO:*');
  items.forEach((item, index) => {
    const itemTotal = getCartItemTotal(item);
    lines.push(
      `${index + 1}. ${item.quantity}x ${item.name} — ${formatBRL(itemTotal)}`
    );
    if (item.addons.length > 0) {
      lines.push(
        `   Adicionais: ${item.addons
          .map((a) => `${a.name} (+${formatBRL(a.price)})`)
          .join(', ')}`
      );
    }
    if (item.notes.trim()) {
      lines.push(`   Obs.: ${item.notes.trim()}`);
    }
  });

  if (form.notes.trim()) {
    lines.push('');
    lines.push(`*Observações gerais:* ${form.notes.trim()}`);
  }

  lines.push('');
  lines.push(`*Subtotal:* ${formatBRL(subtotal)}`);
  if (form.fulfillment === 'entrega') {
    lines.push(
      `*Taxa de entrega:* ${
        deliveryFee === 0 ? 'Grátis' : formatBRL(deliveryFee)
      }`
    );
  }
  lines.push(`*TOTAL:* ${formatBRL(total)}`);
  lines.push('');
  lines.push('_(Pedido demonstrativo gerado pelo cardápio digital)_');

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  const digits = STORE_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
