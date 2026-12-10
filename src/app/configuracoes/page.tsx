"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, ChevronDown, ChevronUp } from "lucide-react";
import { usePerfil } from "@/hooks/usePerfil";
import { useProdutos } from "@/hooks/useProdutos";
import { CabecalhoPagina } from "@/components/CabecalhoPagina";
import { ContainerApp } from "@/components/ContainerApp";
import { CampoTexto } from "@/components/CampoTexto";
import { FaixaFeedback } from "@/components/FaixaFeedback";
import { ModalConfirmacao } from "@/components/ModalConfirmacao";
import { classesBotaoPrimario, classesBotaoSecundario } from "@/components/estilos";

export default function PaginaConfiguracoes() {
  const router = useRouter();
  const { perfil, atualizarPerfil } = usePerfil();
  const { produtos, apagarCardapioInteiro } = useProdutos();

  const [nomeNegocio, setNomeNegocio] = useState(perfil?.nomeNegocio ?? "");
  const [whatsapp, setWhatsapp] = useState(perfil?.whatsapp ?? "");
  const [salvo, setSalvo] = useState(false);
  const [opcoesAvancadasAbertas, setOpcoesAvancadasAbertas] = useState(false);
  const [modalApagarAberto, setModalApagarAberto] = useState(false);

  if (!perfil) {
    return null;
  }

  const handleSalvarPerfil = () => {
    atualizarPerfil({ ...perfil, nomeNegocio: nomeNegocio.trim(), whatsapp: whatsapp.trim() });
    setSalvo(true);
    setTimeout(() => setSalvo(false), 4000);
  };

  const handleConfirmarApagarTudo = () => {
    apagarCardapioInteiro();
    router.push("/?excluido=cardapio");
  };

  return (
    <ContainerApp>
      <CabecalhoPagina titulo="Configurações" />

      {salvo ? <FaixaFeedback tipo="sucesso" mensagem="Dados do negócio salvos com sucesso!" /> : null}

      <section className="flex flex-col gap-4 rounded-3xl border border-amber-900/10 bg-white p-5">
        <h2 className="font-display text-xl font-bold text-zinc-900">Seu negócio</h2>
        <CampoTexto id="nome-negocio" label="Nome do negócio" value={nomeNegocio} onChange={setNomeNegocio} />
        <CampoTexto id="whatsapp" label="WhatsApp" value={whatsapp} onChange={setWhatsapp} />
        <button type="button" className={classesBotaoPrimario} onClick={handleSalvarPerfil}>
          Salvar
        </button>
      </section>

      <section className="flex flex-col gap-3">
        <button
          type="button"
          onClick={() => setOpcoesAvancadasAbertas((atual) => !atual)}
          className="flex items-center justify-between rounded-2xl border-2 border-zinc-200 bg-white px-5 py-4 text-left text-lg font-semibold text-zinc-700"
        >
          Opções avançadas
          {opcoesAvancadasAbertas ? (
            <ChevronUp className="h-5 w-5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-5 w-5" aria-hidden="true" />
          )}
        </button>

        {opcoesAvancadasAbertas ? (
          <div className="flex flex-col gap-3 rounded-2xl border-2 border-red-200 bg-red-50 p-5">
            <div className="flex items-center gap-2 text-red-700">
              <AlertTriangle className="h-5 w-5 flex-none" aria-hidden="true" />
              <p className="font-semibold">Essa ação apaga todos os produtos do cardápio.</p>
            </div>
            <button
              type="button"
              className={classesBotaoSecundario}
              onClick={() => setModalApagarAberto(true)}
            >
              Apagar cardápio inteiro
            </button>
          </div>
        ) : null}
      </section>

      <ModalConfirmacao
        aberto={modalApagarAberto}
        titulo="Apagar cardápio inteiro?"
        descricao={`Isso vai apagar os ${produtos.length} produtos do seu cardápio atual. Deseja continuar?`}
        textoConfirmar="Apagar tudo"
        onCancelar={() => setModalApagarAberto(false)}
        onConfirmar={handleConfirmarApagarTudo}
      />
    </ContainerApp>
  );
}
