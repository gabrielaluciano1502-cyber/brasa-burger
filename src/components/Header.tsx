import { ShoppingBag } from 'lucide-react';
import { CategoryId } from '../types';

interface HeaderProps {
  totalItems: number;
  onSelectCategory: (category: CategoryId) => void;
  onOpenCart: () => void;
}

const NAV_LINKS: { label: string; category?: CategoryId; href: string }[] = [
  { label: 'Hambúrgueres', category: 'hamburgueres', href: '#cardapio' },
  { label: 'Combos', category: 'combos', href: '#cardapio' },
  { label: 'Porções', category: 'porcoes', href: '#cardapio' },
  { label: 'Bebidas', category: 'bebidas', href: '#cardapio' },
  { label: 'Contato', href: '#contato' },
];

export function Header({
  totalItems,
  onSelectCategory,
  onOpenCart,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 h-14 w-full border-b border-[#2F2A26] bg-[#0F0E0D]/95 backdrop-blur-md md:h-16">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element typographic wordmark */}
        <a
          href="#topo"
          className="font-display shrink-0 whitespace-nowrap text-xl font-bold tracking-[0.06em] text-[#F4EDE2] transition-opacity hover:opacity-90 md:text-2xl"
          aria-label="Brasa Burger — Voltar ao início"
        >
          BRASA <span className="text-[#C83E2B]">BURGER</span>
        </a>

        {/* Zone 2: Clean single-line text navigation */}
        <nav
          className="hidden items-center gap-6 md:flex"
          aria-label="Categorias do cardápio"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => {
                if (link.category) {
                  onSelectCategory(link.category);
                }
              }}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#C5BAA9] transition-colors hover:text-[#F4EDE2]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary cart action */}
        <button
          type="button"
          onClick={onOpenCart}
          className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#C83E2B] px-4 py-2 text-sm font-semibold text-[#F4EDE2] transition-colors hover:bg-[#AB3120] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EDE2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F0E0D]"
          aria-label={`Ver pedido com ${totalItems} ${totalItems === 1 ? 'item' : 'itens'}`}
        >
          <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Ver pedido</span>
          {totalItems > 0 && (
            <span className="tabular-nums rounded bg-[#0F0E0D]/30 px-1.5 py-0.5 text-xs font-bold leading-none text-[#F4EDE2]">
              {totalItems}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
