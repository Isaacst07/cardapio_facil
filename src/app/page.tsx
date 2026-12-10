"use client";

import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CakeSlice, Plus, Settings } from "lucide-react";
import { useProdutos } from "@/hooks/useProdutos";
import { usePerfil } from "@/hooks/usePerfil";
import { CartaoProduto } from "@/components/CartaoProduto";
import { ContainerApp } from "@/components/ContainerApp";
import { FaixaFeedback } from "@/components/FaixaFeedback";
import { TelaBoasVindas } from "@/components/TelaBoasVindas";
import { classesBotaoPrimario } from "@/components/estilos";

function FeedbackDaUrl() {
  const searchParams = useSearchParams();
  const excluido = searchParams.get("excluido");
  if (!excluido) return null;

  const mensagem =
    excluido === "cardapio" ? "Seu cardápio foi apagado." : `"${excluido}" foi removido do cardápio.`;

  return <FaixaFeedback tipo="sucesso" mensagem={mensagem} />;
}

export default function PaginaInicial() {
  const { produtos } = useProdutos();
  const { perfil, confirmarBoasVindas } = usePerfil();

  return (
    <ContainerApp largura="larga">
      {perfil && !perfil.viuBoasVindas ? <TelaBoasVindas onEntendi={confirmarBoasVindas} /> : null}

      <div className="mx-auto flex w-full max-w-2xl flex-col gap-5">
        <header className="flex items-center gap-3">
          {perfil ? (
            <Image
              src={perfil.fotoCapaUrl}
              alt=""
              width={56}
              height={56}
              unoptimized
              className="h-14 w-14 flex-none rounded-2xl object-cover"
            />
          ) : (
            <div className="h-14 w-14 flex-none rounded-2xl bg-amber-100" />
          )}
          <div className="flex-1">
            <p className="font-display text-xl font-bold text-zinc-900">
              {perfil?.nomeNegocio ?? "Cardápio Fácil"}
            </p>
            <p className="text-base text-zinc-500">Seu cardápio digital</p>
          </div>
          <Link
            href="/configuracoes"
            aria-label="Configurações"
            className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl border-2 border-zinc-200 bg-white text-zinc-600 transition hover:bg-zinc-50"
          >
            <Settings className="h-6 w-6" aria-hidden="true" />
          </Link>
        </header>

        <Suspense fallback={null}>
          <FeedbackDaUrl />
        </Suspense>

        <Link href="/produtos/novo" className={classesBotaoPrimario}>
          <Plus className="h-6 w-6" aria-hidden="true" />
          Adicionar Bolo ou Doce
        </Link>

        {produtos.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-3xl border-2 border-dashed border-amber-200 bg-amber-50 p-8 text-center">
            <CakeSlice className="h-10 w-10 text-amber-600" aria-hidden="true" />
            <p className="text-lg text-zinc-600">
              Seu cardápio está vazio. Toque no botão acima para adicionar seu primeiro bolo ou
              doce.
            </p>
          </div>
        ) : null}
      </div>

      {produtos.length > 0 ? (
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {produtos.map((produto) => (
            <CartaoProduto key={produto.id} produto={produto} />
          ))}
        </section>
      ) : null}
    </ContainerApp>
  );
}
