"use client";

import { useRef } from "react";
import Image from "next/image";
import { Camera, RefreshCw } from "lucide-react";

interface CapturaFotoProps {
  fotoAtual: string | null;
  onFoto: (fotoUrl: string) => void;
}

/**
 * Persona Sandra: um único toque abre a câmera/galeria, sem telas
 * intermediárias técnicas. Affordance clara (ícone de câmera + borda
 * tracejada) comunica "toque aqui" sem precisar de instrução escrita.
 */
export function CapturaFoto({ fotoAtual, onFoto }: CapturaFotoProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function lidarComArquivo(arquivo: File | undefined) {
    if (!arquivo) return;
    const leitor = new FileReader();
    leitor.onload = () => {
      if (typeof leitor.result === "string") {
        onFoto(leitor.result);
      }
    };
    leitor.readAsDataURL(arquivo);
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(evento) => lidarComArquivo(evento.target.files?.[0])}
      />
      {fotoAtual ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="group relative block aspect-square w-full overflow-hidden rounded-3xl border-2 border-zinc-200"
        >
          <Image src={fotoAtual} alt="Foto do produto" fill unoptimized className="object-cover" />
          <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-zinc-900/70 py-3 text-lg font-semibold text-white">
            <RefreshCw className="h-5 w-5" aria-hidden="true" />
            Trocar foto
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex aspect-square w-full flex-col items-center justify-center gap-3 rounded-3xl border-4 border-dashed border-amber-300 bg-amber-50 text-amber-700 transition hover:bg-amber-100"
        >
          <Camera className="h-14 w-14" aria-hidden="true" />
          <span className="text-xl font-display font-bold">Tirar ou escolher foto</span>
        </button>
      )}
    </div>
  );
}
