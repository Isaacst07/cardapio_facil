import { NovoProdutoInput, Produto } from "@/models/produto";
import { escreverStorage, inscreverStorage, lerStorage } from "./storage";
import { PRODUTOS_SEED } from "./mock/seedData";

const CHAVE_PRODUTOS = "cardapio-facil:produtos";

export function assinarProdutos(ouvinte: () => void): () => void {
  return inscreverStorage(CHAVE_PRODUTOS, ouvinte);
}

function gerarId(): string {
  return `prod_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function normalizarPreco(preco: number): number {
  return Math.round(preco * 100) / 100;
}

/** Aceita tanto "25,00" (formato brasileiro) quanto "25.00" digitados pela usuária. */
export function converterPrecoParaNumero(preco: string): number {
  return Number(preco.replace(",", "."));
}

export function listarProdutos(): Produto[] {
  const produtos = lerStorage<Produto[] | null>(CHAVE_PRODUTOS, null);
  if (produtos === null) {
    escreverStorage(CHAVE_PRODUTOS, PRODUTOS_SEED);
    return PRODUTOS_SEED;
  }
  return produtos;
}

export function obterProduto(id: string): Produto | undefined {
  return listarProdutos().find((produto) => produto.id === id);
}

export function criarProduto(input: NovoProdutoInput): Produto {
  const nome = input.nome.trim();
  if (!nome) {
    throw new Error("Informe o nome do bolo ou doce.");
  }
  if (!Number.isFinite(input.preco) || input.preco <= 0) {
    throw new Error("Informe um preço válido, maior que zero.");
  }
  if (!input.fotoUrl) {
    throw new Error("Adicione uma foto do produto.");
  }

  const agora = new Date().toISOString();
  const novoProduto: Produto = {
    id: gerarId(),
    nome,
    preco: normalizarPreco(input.preco),
    fotoUrl: input.fotoUrl,
    criadoEm: agora,
    atualizadoEm: agora,
  };

  const produtosAtuais = listarProdutos();
  escreverStorage(CHAVE_PRODUTOS, [novoProduto, ...produtosAtuais]);
  return novoProduto;
}

export function atualizarPreco(id: string, novoPreco: number): Produto {
  if (!Number.isFinite(novoPreco) || novoPreco <= 0) {
    throw new Error("Informe um preço válido, maior que zero.");
  }

  const produtos = listarProdutos();
  const indice = produtos.findIndex((produto) => produto.id === id);
  if (indice === -1) {
    throw new Error("Produto não encontrado.");
  }

  const produtoAtualizado: Produto = {
    ...produtos[indice],
    preco: normalizarPreco(novoPreco),
    atualizadoEm: new Date().toISOString(),
  };

  const produtosAtualizados = [...produtos];
  produtosAtualizados[indice] = produtoAtualizado;
  escreverStorage(CHAVE_PRODUTOS, produtosAtualizados);
  return produtoAtualizado;
}

export function excluirProduto(id: string): void {
  const produtosRestantes = listarProdutos().filter((produto) => produto.id !== id);
  escreverStorage(CHAVE_PRODUTOS, produtosRestantes);
}

export function excluirTodosProdutos(): void {
  escreverStorage(CHAVE_PRODUTOS, []);
}
