"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { actualizarNota, borrarNota, crearNota } from "@/lib/notas";

const esquemaNota = z.object({
  titulo: z.string().trim().min(1, "El título es obligatorio").max(255),
  contenido: z.string().trim().min(1, "El contenido es obligatorio"),
});

const esquemaId = z.coerce.number().int().positive();

export async function crearNotaAction(formData: FormData) {
  const resultado = esquemaNota.safeParse({
    titulo: formData.get("titulo"),
    contenido: formData.get("contenido"),
  });
  if (!resultado.success) {
    throw new Error(resultado.error.issues[0].message);
  }
  await crearNota(resultado.data);
  revalidatePath("/notas");
  redirect("/notas");
}

// Se usa con .bind(null, id): el id llega antes que el FormData
export async function editarNotaAction(id: number, formData: FormData) {
  const idValido = esquemaId.parse(id);
  const resultado = esquemaNota.safeParse({
    titulo: formData.get("titulo"),
    contenido: formData.get("contenido"),
  });
  if (!resultado.success) {
    throw new Error(resultado.error.issues[0].message);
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
