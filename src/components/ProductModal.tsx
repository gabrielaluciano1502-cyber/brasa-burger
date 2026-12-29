import { useEffect, useMemo, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { ADDONS, CATEGORY_LABELS } from '../data/menu';
import { MenuItem, SelectedAddon } from '../types';
import { formatBRL } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: MenuItem | null;
  onClose: () => void;
  onConfirm: (
    product: MenuItem,
    quantity: number,
    addons: SelectedAddon[],
    notes: string
  ) => void;
}

export function ProductModal({
  product,
  onClose,
  onConfirm,
}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (product) {
      setQuantity(1);
      setSelectedAddonIds([]);
      setNotes('');
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  const availableAddons = useMemo(() => {
    if (!product) return [];
    return ADDONS.filter((addon) => addon.categories.includes(product.category));
  }, [product]);

  const selectedAddons = useMemo(
    () =>
      availableAddons
        .filter((a) => selectedAddonIds.includes(a.id))
        .map(({ id, name, price }) => ({ id, name, price })),
    [availableAddons, selectedAddonIds]
  );

  if (!product) return null;

  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const unitPrice = product.price + addonsTotal;
  const totalPrice = unitPrice * quantity;

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = () => {
    onConfirm(product, quantity, selectedAddons, notes.trim());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm animate-fade-in sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-sheet-up relative flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-t-2xl border border-[#2F2A26] bg-[#141211] shadow-2xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela de personalização"
          className="absolute right-3 top-3 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#0F0E0D]/80 text-[#F4EDE2] backdrop-blur-sm transition-colors hover:bg-[#C83E2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EDE2]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto">
          <ProductVisual
            name={product.name}
            image={product.image}
            visualVariant={product.visualVariant}
            sizeTag={product.sizeTag}
            imageZoom={product.imageZoom}
            className="aspect-[16/10] w-full border-b border-[#2F2A26]"
          />

          <div className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#A89E91]">
              <span>{CATEGORY_LABELS[product.category]}</span>
              {product.servingNote && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{product.servingNote}</span>
                </>
              )}
            </div>

            <div className="mt-1.5 flex items-baseline justify-between gap-4">
              <h2
                id="product-modal-title"
                className="font-display text-2xl font-bold text-[#F4EDE2] sm:text-3xl"
              >
                {product.name}
              </h2>
              <span className="tabular-nums shrink-0 text-lg font-bold text-[#D98E3A]">
                {formatBRL(product.price)}
              </span>
            </div>

            <p className="mt-2.5 text-sm leading-relaxed text-[#C5BAA9]">
              {product.description}
            </p>

            {/* Addons list */}
            {availableAddons.length > 0 && (
              <div className="mt-6 border-t border-[#2F2A26] pt-5">
                <div className="mb-3 flex items-baseline justify-between">
                  <h3 className="text-sm font-semibold text-[#F4EDE2]">
                    Adicionais opcionais
                  </h3>
                  <span className="text-xs text-[#A89E91]">
                    Selecione quantos quiser
                  </span>
                </div>

                <div className="divide-y divide-[#2F2A26] rounded-xl border border-[#2F2A26] bg-[#181615]">
                  {availableAddons.map((addon) => {
                    const checked = selectedAddonIds.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleAddon(addon.id)}
                        className="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 px-4 py-3 text-left transition-colors hover:bg-[#211D1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C83E2B]"
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                              checked
                                ? 'border-[#C83E2B] bg-[#C83E2B] text-[#F4EDE2]'
                                : 'border-[#544A42] bg-transparent'
                            }`}
                          >
                            {checked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                          </span>
                          <span className="text-sm font-medium text-[#F4EDE2]">
                            {addon.name}
                          </span>
                        </span>
                        <span className="tabular-nums shrink-0 text-sm text-[#C5BAA9]">
                          + {formatBRL(addon.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Customer Notes */}
            <div className="mt-6 border-t border-[#2F2A26] pt-5">
              <label
                htmlFor="product-notes"
                className="mb-2 block text-sm font-semibold text-[#F4EDE2]"
              >
                Observações do item
              </label>
              <textarea
                id="product-notes"
                rows={3}
                maxLength={200}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex.: sem tomate, ponto bem passado, maionese à parte..."
                className="w-full resize-none rounded-xl border border-[#2F2A26] bg-[#181615] px-4 py-3 text-sm text-[#F4EDE2] placeholder-[#8E8377] transition-colors focus:border-[#C83E2B] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Sticky action bar */}
        <div className="flex items-center gap-3 border-t border-[#2F2A26] bg-[#141211] p-4 sm:px-6">
          <div
            className="flex items-center rounded-lg border border-[#2F2A26] bg-[#181615]"
            aria-label="Quantidade"
          >
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              aria-label="Diminuir quantidade"
              className="flex h-12 w-11 cursor-pointer items-center justify-center text-[#F4EDE2] transition-colors hover:bg-[#25211E] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="tabular-nums min-w-[2.25rem] text-center text-sm font-bold text-[#F4EDE2]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(20, q + 1))}
              aria-label="Aumentar quantidade"
              className="flex h-12 w-11 cursor-pointer items-center justify-center text-[#F4EDE2] transition-colors hover:bg-[#25211E]"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-between gap-3 rounded-lg bg-[#C83E2B] px-5 py-3 text-sm font-semibold text-[#F4EDE2] transition-colors hover:bg-[#AB3120] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EDE2] sm:text-base"
          >
            <span>Adicionar</span>
            <span className="tabular-nums font-bold">
              {formatBRL(totalPrice)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
