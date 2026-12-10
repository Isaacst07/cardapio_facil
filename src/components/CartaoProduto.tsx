import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Produto } from "@/models/produto";
import { classesCartaoSuperficie } from "./estilos";

function formatarPreco(preco: number): string {
  return preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function CartaoProduto({ produto }: { produto: Produto }) {
  return (
    <Link
      href={`/produtos/${produto.id}`}
      className={`flex items-center gap-4 p-4 transition hover:bg-amber-50 ${classesCartaoSuperficie}`}
    >
      <Image
        src={produto.fotoUrl}
        alt={produto.nome}
        width={72}
        height={72}
        unoptimized
        className="h-[72px] w-[72px] flex-none rounded-2xl object-cover"
      />
      <div className="flex-1">
        <p className="font-display text-lg font-bold text-zinc-900">{produto.nome}</p>
        <p className="text-lg text-zinc-600">{formatarPreco(produto.preco)}</p>
      </div>
      <ChevronRight className="h-6 w-6 flex-none text-zinc-400" aria-hidden="true" />
    </Link>
  );
}
