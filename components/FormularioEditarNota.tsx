"use client";

import { useActionState } from "react";
import Link from "next/link";
import { editarNotaAction } from "@/app/notas/actions";
import { BotonUbicacion } from "@/components/BotonUbicacion";

type Props = {
  nota: {
    id: number;
    titulo: string;
    contenido: string;
    latitud: number | null;
    longitud: number | null;
  };
};

export function FormularioEditarNota({ nota }: Props) {
  const [estado, accion, pendiente] = useActionState(
    editarNotaAction.bind(null, nota.id),
    { error: null },
  );

  return (
    <form action={accion} className="mt-4 flex max-w-xl flex-col gap-4">
      {estado.error && (
        <p role="alert" className="rounded border border-red-500 p-3 text-red-500">
          {estado.error}
        </p>
      )}
      <input
        name="titulo"
        required
        maxLength={255}
        defaultValue={estado.valores?.titulo ?? nota.titulo}
        className="rounded border p-2"
      />
      <textarea
        name="contenido"
        required
        rows={5}
        defaultValue={estado.valores?.contenido ?? nota.contenido}
        className="rounded border p-2"
      />
      <BotonUbicacion
        inicial={
          nota.latitud != null && nota.longitud != null
            ? { lat: nota.latitud, lng: nota.longitud }
            : null
        }
      />
      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={pendiente}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {pendiente ? "Guardando..." : "Guardar cambios"}
        </button>
        <Link href={`/notas/${nota.id}`} className="rounded border px-4 py-2">
          Cancelar
        </Link>
      </div>
    </form>
  );
}