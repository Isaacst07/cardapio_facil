import { Produto } from "@/models/produto";
import { PerfilConfeitaria } from "@/models/perfil";

function fotoPlaceholder(emoji: string, corFundo: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><rect width="240" height="240" fill="${corFundo}" rx="28"/><text x="50%" y="56%" font-size="104" text-anchor="middle" dominant-baseline="middle">${emoji}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export const PRODUTOS_SEED: Produto[] = [
  {
    id: "prod_seed_1",
    nome: "Bolo de Laranja",
    preco: 45,
    fotoUrl: fotoPlaceholder("🍰", "#fde7c7"),
    criadoEm: "2026-12-01T10:00:00.000Z",
    atualizadoEm: "2026-12-01T10:00:00.000Z",
  },
  {
    id: "prod_seed_2",
    nome: "Docinhos de Festa (cento)",
    preco: 90,
    fotoUrl: fotoPlaceholder("🍬", "#fbd6e3"),
    criadoEm: "2026-12-02T09:30:00.000Z",
    atualizadoEm: "2026-12-07T14:10:00.000Z",
  },
  {
    id: "prod_seed_3",
    nome: "Bolo de Pote Ninho com Nutella",
    preco: 18,
    fotoUrl: fotoPlaceholder("🍮", "#e4cdb7"),
    criadoEm: "2026-12-03T11:15:00.000Z",
    atualizadoEm: "2026-12-03T11:15:00.000Z",
  },
  {
    id: "prod_seed_4",
    nome: "Torta de Limão",
    preco: 60,
    fotoUrl: fotoPlaceholder("🥧", "#eaf2c8"),
    criadoEm: "2026-12-04T16:45:00.000Z",
    atualizadoEm: "2026-12-04T16:45:00.000Z",
  },
  {
    id: "prod_seed_5",
    nome: "Brigadeiro Gourmet (unidade)",
    preco: 3.5,
    fotoUrl: fotoPlaceholder("🍫", "#dcc6b4"),
    criadoEm: "2026-12-05T08:20:00.000Z",
    atualizadoEm: "2026-12-05T08:20:00.000Z",
  },
  {
    id: "prod_seed_6",
    nome: "Bolo de Chocolate com Morango",
    preco: 70,
    fotoUrl: fotoPlaceholder("🎂", "#f6cdd0"),
    criadoEm: "2026-12-06T13:00:00.000Z",
    atualizadoEm: "2026-12-06T13:00:00.000Z",
  },
];

export const PERFIL_SEED: PerfilConfeitaria = {
  nomeNegocio: "Doces da Sandra",
  nomeResponsavel: "Sandra Mourão",
  whatsapp: "(86) 99999-0000",
  fotoCapaUrl: fotoPlaceholder("🧁", "#fde7d0"),
  viuBoasVindas: false,
};
