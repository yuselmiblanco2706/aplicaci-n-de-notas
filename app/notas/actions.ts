"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { actualizarNota, borrarNota, crearNota, obtenerNota } from "@/lib/notas";

const esquemaNota = z.object({
  titulo: z.string().trim().min(1, "El título es obligatorio").max(255),
  contenido: z.string().trim().min(1, "El contenido es obligatorio"),
});

const esquemaId = z.coerce.number().int().positive();

export type EstadoFormulario = {
  error: string | null;
  valores?: { titulo: string; contenido: string };
};

export async function crearNotaAction(
  _estado: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const valores = {
    titulo: String(formData.get("titulo") ?? ""),
    contenido: String(formData.get("contenido") ?? ""),
  };
  const resultado = esquemaNota.safeParse(valores);
  if (!resultado.success) {
    return { error: resultado.error.issues[0].message, valores };
  }
  await crearNota(resultado.data);
  revalidatePath("/notas");
  redirect("/notas");
}

export async function editarNotaAction(
  id: number,
  _estado: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const idValido = esquemaId.parse(id);
  if (!(await obtenerNota(idValido))) {
    throw new Error("Nota no encontrada");
  }
  const valores = {
    titulo: String(formData.get("titulo") ?? ""),
    contenido: String(formData.get("contenido") ?? ""),
  };
  const resultado = esquemaNota.safeParse(valores);
  if (!resultado.success) {
    return { error: resultado.error.issues[0].message, valores };
  }
  await actualizarNota(idValido, resultado.data);
  revalidatePath("/notas");
  revalidatePath(`/notas/${idValido}`);
  redirect(`/notas/${idValido}`);
}

export async function borrarNotaAction(id: number) {
  const idValido = esquemaId.parse(id);
  await borrarNota(idValido);
  revalidatePath("/notas");
  redirect("/notas");
}
