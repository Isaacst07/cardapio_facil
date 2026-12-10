export interface Produto {
  id: string;
  nome: string;
  preco: number;
  fotoUrl: string;
  criadoEm: string;
  atualizadoEm: string;
}

export type NovoProdutoInput = Pick<Produto, "nome" | "preco" | "fotoUrl">;
