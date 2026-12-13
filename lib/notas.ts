import { and, eq, ilike, or } from "drizzle-orm";
import { db } from "@/db";
import { notas } from "@/db/schema";

export type Nota = typeof notas.$inferSelect;

// % y _ son comodines de LIKE: se escapan para buscarlos literalmente
function escaparLike(texto: string) {
  return texto.replace(/[\\%_]/g, (c) => `\\${c}`);
}

export async function obtenerNotas(busqueda = ""): Promise<Nota[]> {
  const q = busqueda.trim();
  const base = eq(notas.archivada, false);
  const patron = `%${escaparLike(q)}%`;
  const filtro = q
    ? and(base, or(ilike(notas.titulo, patron), ilike(notas.contenido, patron)))
    : base;
  return db.select().from(notas).where(filtro).orderBy(notas.id);
}

export async function obtenerNota(id: number): Promise<Nota | undefined> {
  if (!Number.isInteger(id)) return undefined;
  const [nota] = await db.select().from(notas).where(eq(notas.id, id));
  return nota;
}

export async function crearNota(datos: {
  titulo: string;
  contenido: string;
  latitud?: number;
  longitud?: number;
}) {
  await db.insert(notas).values(datos);
}

export async function actualizarNota(
  id: number,
  datos: {
    titulo: string;
    contenido: string;
    latitud: number | null;
    longitud: number | null;
  },
) {
  // sin el where se actualizarían TODAS las notas
  await db.update(notas).set(datos).where(eq(notas.id, id));
}

export async function borrarNota(id: number) {
  await db.delete(notas).where(eq(notas.id, id));
}
