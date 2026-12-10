"use client";

import { use, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Trash2 } from "lucide-react";
import { useProdutos } from "@/hooks/useProdutos";
import { CabecalhoPagina } from "@/components/CabecalhoPagina";
import { ContainerApp } from "@/components/ContainerApp";
import { FaixaFeedback } from "@/components/FaixaFeedback";
import { CampoPreco } from "@/components/CampoPreco";
import { ModalConfirmacao } from "@/components/ModalConfirmacao";
import { classesBotaoPerigoDiscreto, classesBotaoPrimario, classesBotaoSecundario } from "@/components/estilos";
import { converterPrecoParaNumero } from "@/services/produtoService";

function formatarPreco(preco: number): string {
  return preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export default function PaginaDetalheProduto({ params }: PageProps<"/produtos/[id]">) {
  const { id } = use(params);
  const router = useRouter();
  const { produtos, alterarPreco, removerProduto } = useProdutos();
  const produto = produtos.find((item) => item.id === id);

  const [editandoPreco, setEditandoPreco] = useState(false);
  const [novoPreco, setNovoPreco] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [mensagemSucesso, setMensagemSucesso] = useState<string | null>(null);
  const [modalExcluirAberto, setModalExcluirAberto] = useState(false);

  useEffect(() => {
    if (!mensagemSucesso) return;
    const temporizador = setTimeout(() => setMensagemSucesso(null), 4000);
    return () => clearTimeout(temporizador);
  }, [mensagemSucesso]);

  if (!produto) {
    return (
      <ContainerApp>
        <CabecalhoPagina titulo="Produto não encontrado" />
        <p className="text-lg text-zinc-600">Esse produto não existe mais no seu cardápio.</p>
        <Link href="/" className={classesBotaoPrimario}>
          Voltar ao cardápio
        </Link>
      </ContainerApp>
    );
  }

  const handleAbrirEdicao = () => {
    setNovoPreco(String(produto.preco).replace(".", ","));
    setErro(null);
    setEditandoPreco(true);
  };

  const handleSalvarPreco = () => {
    const precoNumerico = converterPrecoParaNumero(novoPreco);
    const resultado = alterarPreco(produto.id, precoNumerico);
    if (resultado.sucesso) {
      setEditandoPreco(false);
      setMensagemSucesso(
        `Alteração salva com sucesso! O novo preço (${formatarPreco(
          precoNumerico,
        )}) já está visível para seus clientes.`,
      );
    } else {
      setErro(resultado.mensagem);
    }
  };

  const handleConfirmarExclusao = () => {
    removerProduto(produto.id);
    router.push(`/?excluido=${encodeURIComponent(produto.nome)}`);
  };

  return (
    <ContainerApp>
      <CabecalhoPagina titulo={produto.nome} />

      {mensagemSucesso ? <FaixaFeedback tipo="sucesso" mensagem={mensagemSucesso} /> : null}
      {erro ? <FaixaFeedback tipo="erro" mensagem={erro} /> : null}

      <div className="relative aspect-square w-full overflow-hidden rounded-3xl border-2 border-zinc-200">
        <Image src={produto.fotoUrl} alt={produto.nome} fill unoptimized className="object-cover" />
      </div>

      <h2 className="font-display text-2xl font-bold text-zinc-900">{produto.nome}</h2>

      {editandoPreco ? (
        <div className="flex flex-col gap-3">
          <CampoPreco id="editar-preco" label="Novo preço" value={novoPreco} onChange={setNovoPreco} />
          <div className="flex gap-3">
            <button type="button" className={classesBotaoSecundario} onClick={() => setEditandoPreco(false)}>
              Cancelar
            </button>
            <button type="button" className={classesBotaoPrimario} onClick={handleSalvarPreco}>
              Salvar alteração
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between rounded-3xl border border-amber-900/10 bg-white p-5">
          <div>
            <p className="text-base text-zinc-500">Preço atual</p>
            <p className="font-display text-2xl font-bold text-zinc-900">{formatarPreco(produto.preco)}</p>
          </div>
          <button
            type="button"
            onClick={handleAbrirEdicao}
            className="flex items-center gap-2 rounded-xl border-2 border-amber-200 px-4 py-2 text-base font-semibold text-amber-700 transition hover:bg-amber-50"
          >
            <Pencil className="h-5 w-5" aria-hidden="true" />
            Alterar preço
          </button>
        </div>
      )}

      <button
        type="button"
        className={`${classesBotaoPerigoDiscreto} mt-auto self-start`}
        onClick={() => setModalExcluirAberto(true)}
      >
        <Trash2 className="h-5 w-5" aria-hidden="true" />
        Excluir produto
      </button>

      <ModalConfirmacao
        aberto={modalExcluirAberto}
        titulo="Excluir produto?"
        descricao={`Tem certeza que deseja excluir "${produto.nome}"? Essa ação não pode ser desfeita.`}
        textoConfirmar="Excluir"
        onCancelar={() => setModalExcluirAberto(false)}
        onConfirmar={handleConfirmarExclusao}
      />
    </ContainerApp>
  );
}
