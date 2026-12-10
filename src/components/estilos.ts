/**
 * Classes compartilhadas pelos botões do app. Centralizar aqui garante que a
 * hierarquia de risco (Matriz de IHC, decisões #5 e #13) seja sempre a mesma:
 * a ação seguro é sempre maior e mais chamativa que a ação de risco.
 */

export const classesBotaoPrimario =
  "inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-amber-600 px-6 text-xl font-display font-bold text-white shadow-md shadow-amber-900/20 transition active:scale-[0.98] active:shadow-sm hover:bg-amber-700 disabled:cursor-not-allowed disabled:bg-zinc-300 disabled:text-zinc-500 disabled:shadow-none";

export const classesBotaoSecundario =
  "inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl border-2 border-zinc-300 bg-white px-6 text-lg font-display font-bold text-zinc-700 transition hover:bg-zinc-50 active:scale-[0.98]";

export const classesBotaoSeguroModal =
  "inline-flex min-h-14 flex-[2] items-center justify-center gap-2 rounded-2xl bg-zinc-800 px-6 text-lg font-display font-bold text-white shadow-md transition active:scale-[0.98] hover:bg-zinc-900";

export const classesBotaoPerigoModal =
  "inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border-2 border-red-200 bg-white px-4 text-base font-semibold text-red-700 transition hover:bg-red-50";

export const classesBotaoPerigoDiscreto =
  "inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-base font-semibold text-red-700 transition hover:bg-red-50";

export const classesCartaoSuperficie =
  "rounded-3xl border border-amber-900/10 bg-white shadow-sm";

export const classesCampo =
  "min-h-14 w-full rounded-2xl border-2 border-zinc-200 bg-white px-5 text-xl text-zinc-900 outline-none transition focus:border-amber-600";
