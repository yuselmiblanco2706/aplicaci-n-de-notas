import { eq } from "drizzle-orm";
import { db } from "@/db";
import { notas } from "@/db/schema";

export type Nota = typeof notas.$inferSelect;

export async function obtenerNotas(): Promise<Nota[]> {
  return db.select().from(notas).where(eq(notas.archivada, false)).orderBy(notas.id);
}

export async function obtenerNota(id: number): Promise<Nota | undefined> {
  if (!Number.isInteger(id)) return undefined;
  const [nota] = await db.select().from(notas).where(eq(notas.id, id));
  return nota;
}

export async function crearNota(datos: { titulo: string; contenido: string }) {
  await db.insert(notas).values(datos);
}

export async function actualizarNota(id: number, datos: { titulo: string; contenido: string }) {
  // sin el where se actualizarían TODAS las notas
  await db.update(notas).set(datos).where(eq(notas.id, id));
}

export async function borrarNota(id: number) {
  await db.delete(notas).where(eq(notas.id, id));
}
