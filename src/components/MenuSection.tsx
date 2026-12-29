import { useMemo, useState } from 'react';
import { Flame, Plus, Search, X } from 'lucide-react';
import { CATEGORY_LABELS, CATEGORY_TABS, MENU_ITEMS } from '../data/menu';
import { CategoryId, MenuItem } from '../types';
import { formatBRL } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface MenuSectionProps {
  selectedCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  onOpenProduct: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

export function MenuSection({
  selectedCategory,
  onSelectCategory,
  onOpenProduct,
  onQuickAdd,
}: MenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyPopular, setOnlyPopular] = useState(false);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (selectedCategory !== 'todos' && item.category !== selectedCategory) {
        return false;
      }
      if (onlyPopular && !item.popular) {
        return false;
      }
      if (query) {
        return (
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [selectedCategory, onlyPopular, searchQuery]);

  // Group by category when viewing "todos" without search so the menu scans like an artisan board
  const groupedSections = useMemo(() => {
    if (selectedCategory !== 'todos') {
      return [
        {
          id: selectedCategory,
          label: CATEGORY_LABELS[selectedCategory],
          items: filteredItems,
        },
      ].filter((g) => g.items.length > 0);
    }

    const order: Exclude<CategoryId, 'todos'>[] = [
      'hamburgueres',
      'combos',
      'porcoes',
      'bebidas',
    ];
    return order
      .map((catId) => ({
        id: catId,
        label: CATEGORY_LABELS[catId],
        items: filteredItems.filter((item) => item.category === catId),
      }))
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, filteredItems]);

  const clearFilters = () => {
    onSelectCategory('todos');
    setOnlyPopular(false);
    setSearchQuery('');
  };

  return (
    <section
      id="cardapio"
      className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Section Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#2F2A26] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-[#C83E2B]">
            Cardápio digital
          </p>
          <h2 className="font-display mt-1.5 text-3xl font-bold tracking-[0.01em] text-[#F4EDE2] sm:text-4xl">
            Escolha o seu favorito
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#A89E91]">
          Toque em qualquer item para personalizar adicionais, escolher a
          quantidade e incluir observações no pedido.
        </p>
      </div>

      {/* Category Filter Bar + Popular Toggle + Search */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
          role="tablist"
          aria-label="Filtrar por categoria"
        >
          {CATEGORY_TABS.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(tab.id)}
                className={`min-h-[42px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EDE2] ${
                  isActive
                    ? 'bg-[#C83E2B] text-[#F4EDE2]'
                    : 'bg-[#181615] text-[#C5BAA9] hover:bg-[#221F1C] hover:text-[#F4EDE2]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => setOnlyPopular((prev) => !prev)}
            aria-pressed={onlyPopular}
            className={`inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EDE2] ${
              onlyPopular
                ? 'border-[#D98E3A] bg-[#D98E3A]/15 text-[#F4EDE2]'
                : 'border-[#2F2A26] bg-[#181615] text-[#C5BAA9] hover:border-[#49413A] hover:text-[#F4EDE2]'
            }`}
          >
            <Flame
              className={`h-4 w-4 ${
                onlyPopular ? 'text-[#D98E3A]' : 'text-[#A89E91]'
              }`}
              aria-hidden="true"
            />
            <span>Mais pedidos</span>
          </button>

          <div className="relative flex-1 sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A89E91]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar item..."
              aria-label="Buscar item no cardápio"
              className="min-h-[42px] w-full rounded-lg border border-[#2F2A26] bg-[#181615] pl-9 pr-9 text-sm text-[#F4EDE2] placeholder-[#8E8377] transition-colors focus:border-[#C83E2B] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpar busca"
                className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[#A89E91] hover:bg-[#221F1C] hover:text-[#F4EDE2]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {groupedSections.length === 0 ? (
        <div className="mt-12 rounded-xl border border-[#2F2A26] bg-[#181615] px-6 py-14 text-center">
          <p className="text-base font-semibold text-[#F4EDE2]">
            Nenhum produto encontrado com esses filtros.
          </p>
          <p className="mt-1.5 text-sm text-[#A89E91]">
            Tente outro termo de busca ou volte para visualizar todo o cardápio.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg bg-[#C83E2B] px-5 py-2.5 text-sm font-semibold text-[#F4EDE2] transition-colors hover:bg-[#AB3120]"
          >
            Mostrar tudo
          </button>
        </div>
      ) : (
        <div className="mt-10 space-y-14">
          {groupedSections.map((group) => (
            <div key={group.id}>
              <div className="mb-5 flex items-baseline justify-between border-b border-[#2F2A26]/80 pb-3">
                <h3 className="font-display text-2xl font-bold tracking-[0.02em] text-[#F4EDE2]">
                  {group.label}
                </h3>
                <span className="tabular-nums text-xs text-[#A89E91]">
                  {group.items.length}{' '}
                  {group.items.length === 1 ? 'opção' : 'opções'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <article
                    key={item.id}
                    onClick={() => onOpenProduct(item)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onOpenProduct(item);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={`Personalizar ${item.name} — ${formatBRL(item.price)}`}
                    className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-[#2F2A26] bg-[#181615] transition-[transform,border-color,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-[#4A4139] hover:bg-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C83E2B]"
                  >
                    <ProductVisual
                      name={item.name}
                      image={item.image}
                      visualVariant={item.visualVariant}
                      sizeTag={item.sizeTag}
                      imageZoom={item.imageZoom}
                      className="aspect-[4/3] w-full shrink-0 border-b border-[#2F2A26]"
                    />

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-[#A89E91]">
                          {CATEGORY_LABELS[item.category]}
                        </span>
                        {item.popular && (
                          <span className="inline-flex items-center gap-1 font-semibold text-[#D98E3A]">
                            <Flame className="h-3 w-3" aria-hidden="true" />
                            Mais pedido
                          </span>
                        )}
                      </div>

                      <h4 className="mt-1.5 text-lg font-semibold leading-snug text-[#F4EDE2]">
                        {item.name}
                      </h4>

                      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#C5BAA9]">
                        {item.description}
                      </p>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#2F2A26]/80 pt-4">
                        <span className="tabular-nums text-lg font-bold text-[#F4EDE2]">
                          {formatBRL(item.price)}
                        </span>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onQuickAdd(item);
                          }}
                          aria-label={`Adicionar ${item.name} ao pedido`}
                          className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#25211E] px-4 py-2 text-sm font-semibold text-[#F4EDE2] transition-colors hover:bg-[#C83E2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EDE2]"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          <span>Adicionar</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
