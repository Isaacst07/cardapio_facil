const isBrowser = () => typeof window !== "undefined";
const PREFIXO_EVENTO = "cardapio-facil:mudou:";

// useSyncExternalStore exige que getSnapshot devolva a MESMA referência
// enquanto nada mudou — JSON.parse a cada leitura quebraria essa regra e
// causaria o aviso "getSnapshot should be cached" (loop de re-render). Por
// isso mantemos um cache por chave, só invalidado quando a própria chave é
// escrita, removida, ou alterada em outra aba.
const cache = new Map<string, unknown>();

if (isBrowser()) {
  window.addEventListener("storage", (evento) => {
    if (evento.key) cache.delete(evento.key);
  });
}

export function lerStorage<T>(chave: string, valorPadrao: T): T {
  if (!isBrowser()) return valorPadrao;
  if (cache.has(chave)) return cache.get(chave) as T;
  try {
    const bruto = window.localStorage.getItem(chave);
    const valor = bruto ? (JSON.parse(bruto) as T) : valorPadrao;
    cache.set(chave, valor);
    return valor;
  } catch {
    return valorPadrao;
  }
}

export function escreverStorage<T>(chave: string, valor: T): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(chave, JSON.stringify(valor));
    cache.set(chave, valor);
    window.dispatchEvent(new Event(PREFIXO_EVENTO + chave));
  } catch {
    // modo privado, cota excedida etc. — a usuária não deve ver um erro técnico por isso
  }
}

export function removerStorage(chave: string): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(chave);
    cache.delete(chave);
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
  const ouvinteCrossTab = (evento: StorageEvent) => {
    if (evento.key === null || evento.key === chave) ouvinte();
  };
  window.addEventListener(nomeEvento, ouvinte);
  window.addEventListener("storage", ouvinteCrossTab);
  return () => {
    window.removeEventListener(nomeEvento, ouvinte);
    window.removeEventListener("storage", ouvinteCrossTab);
  };
}
