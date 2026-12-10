const isBrowser = () => typeof window !== "undefined";
const PREFIXO_EVENTO = "cardapio-facil:mudou:";

export function lerStorage<T>(chave: string, valorPadrao: T): T {
  if (!isBrowser()) return valorPadrao;
  try {
    const bruto = window.localStorage.getItem(chave);
    if (!bruto) return valorPadrao;
    return JSON.parse(bruto) as T;
  } catch {
    return valorPadrao;
  }
}

export function escreverStorage<T>(chave: string, valor: T): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(chave, JSON.stringify(valor));
    window.dispatchEvent(new Event(PREFIXO_EVENTO + chave));
  } catch {
    // modo privado, cota excedida etc. — a usuária não deve ver um erro técnico por isso
  }
}

export function removerStorage(chave: string): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(chave);
    window.dispatchEvent(new Event(PREFIXO_EVENTO + chave));
  } catch {
    // ignorado pelo mesmo motivo de escreverStorage
  }
}

/**
 * Permite que hooks React assinem mudanças em uma chave via useSyncExternalStore,
 * tratando o localStorage como o "sistema externo" que ele realmente é.
 */
export function inscreverStorage(chave: string, ouvinte: () => void): () => void {
  if (!isBrowser()) return () => {};
  const nomeEvento = PREFIXO_EVENTO + chave;
  window.addEventListener(nomeEvento, ouvinte);
  window.addEventListener("storage", ouvinte);
  return () => {
    window.removeEventListener(nomeEvento, ouvinte);
    window.removeEventListener("storage", ouvinte);
  };
}
