"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useCadastroProduto } from "@/hooks/useCadastroProduto";
import { useProdutos } from "@/hooks/useProdutos";
import { CabecalhoPagina } from "@/components/CabecalhoPagina";
import { ContainerApp } from "@/components/ContainerApp";
import { IndicadorPasso } from "@/components/IndicadorPasso";
import { FaixaFeedback } from "@/components/FaixaFeedback";
import { CapturaFoto } from "@/components/CapturaFoto";
import { CampoTexto } from "@/components/CampoTexto";
import { CampoPreco } from "@/components/CampoPreco";
import { classesBotaoPrimario, classesBotaoSecundario } from "@/components/estilos";
import { converterPrecoParaNumero } from "@/services/produtoService";

export default function PaginaNovoProduto() {
  const { rascunho, totalPassos, podeAvancar, definirFoto, definirNome, definirPreco, avancarPasso, voltarPasso, reiniciar } =
    useCadastroProduto();
  const { adicionarProduto } = useProdutos();

  const [erro, setErro] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [produtoCriado, setProdutoCriado] = useState<string | null>(null);

  function handleSalvar() {
    setEnviando(true);
    setErro(null);
    const nomeDigitado = rascunho.nome.trim();
    const resultado = adicionarProduto({
      nome: nomeDigitado,
      preco: converterPrecoParaNumero(rascunho.preco),
      fotoUrl: rascunho.fotoUrl ?? "",
    });
    setEnviando(false);

    if (resultado.sucesso) {
      reiniciar();
      setProdutoCriado(nomeDigitado);
    } else {
      setErro(resultado.mensagem);
    }
  }

  if (produtoCriado) {
    return (
      <ContainerApp>
        <div className="flex flex-1 flex-col items-center justify-center gap-5 text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100">
            <CheckCircle2 className="h-14 w-14 text-emerald-600" aria-hidden="true" />
          </div>
          <h1 className="font-display text-2xl font-bold text-zinc-900">Pronto!</h1>
          <p className="text-xl text-zinc-700">
            Seu <strong>{produtoCriado}</strong> já está no cardápio!
          </p>
          <div className="flex w-full flex-col gap-3">
            <Link href="/" className={classesBotaoPrimario}>
              Ver meu cardápio
            </Link>
            <button type="button" className={classesBotaoSecundario} onClick={() => setProdutoCriado(null)}>
              Adicionar outro
            </button>
          </div>
        </div>
      </ContainerApp>
    );
  }

  return (
    <ContainerApp>
      <CabecalhoPagina titulo="Adicionar Bolo ou Doce" />
      <IndicadorPasso passoAtual={rascunho.passo} totalPassos={totalPassos} />

      {erro ? <FaixaFeedback tipo="erro" mensagem={erro} /> : null}

      {rascunho.passo === 1 ? <CapturaFoto fotoAtual={rascunho.fotoUrl} onFoto={definirFoto} /> : null}

      {rascunho.passo === 2 ? (
        <CampoTexto
          id="nome-produto"
          label="Qual é o nome do bolo ou doce?"
          value={rascunho.nome}
          placeholder="Ex.: Bolo de Laranja"
          onChange={definirNome}
        />
      ) : null}

      {rascunho.passo === 3 ? (
        <CampoPreco id="preco-produto" label="Qual é o preço?" value={rascunho.preco} onChange={definirPreco} />
      ) : null}

      <div className="mt-auto flex gap-3">
        {rascunho.passo > 1 ? (
          <button type="button" className={classesBotaoSecundario} onClick={voltarPasso}>
            Voltar
          </button>
        ) : null}

        {rascunho.passo < totalPassos ? (
          <button type="button" className={classesBotaoPrimario} disabled={!podeAvancar} onClick={avancarPasso}>
            Avançar
          </button>
        ) : (
          <button type="button" className={classesBotaoPrimario} disabled={!podeAvancar || enviando} onClick={handleSalvar}>
            Salvar
          </button>
        )}
      </div>
    </ContainerApp>
  );
}
