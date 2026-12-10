export type PassoCadastro = 1 | 2 | 3;

export interface RascunhoProduto {
  passo: PassoCadastro;
  fotoUrl: string | null;
  nome: string;
  preco: string;
  atualizadoEm: string;
}

export const RASCUNHO_VAZIO: RascunhoProduto = {
  passo: 1,
  fotoUrl: null,
  nome: "",
  preco: "",
  atualizadoEm: "",
};
