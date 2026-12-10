import { ReactNode } from "react";

interface ContainerAppProps {
  children: ReactNode;
  largura?: "estreita" | "larga";
}

/**
 * Centraliza a regra de largura responsiva do app: fluxos de uma coluna só
 * (formulários, wizard, detalhe) ficam estreitos em qualquer tamanho de tela
 * — alargar um formulário em telas grandes prejudica a leitura e a precisão
 * de toque. Só a listagem do cardápio (home) usa a largura "larga", que
 * aproveita o espaço extra em tablets/desktop com uma grade de produtos.
 */
export function ContainerApp({ children, largura = "estreita" }: ContainerAppProps) {
  const larguraMaxima = largura === "larga" ? "max-w-md sm:max-w-2xl lg:max-w-5xl" : "max-w-md sm:max-w-lg";

  return (
    <main className={`mx-auto flex min-h-screen w-full flex-col gap-5 p-5 sm:gap-6 sm:p-8 ${larguraMaxima}`}>
      {children}
    </main>
  );
}
