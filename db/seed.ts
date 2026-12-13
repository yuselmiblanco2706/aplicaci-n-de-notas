import "dotenv/config";
import { randomBytes, scryptSync } from "node:crypto";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { notas, usuarios } from "./schema";

const db = drizzle({
  connection: { connectionString: process.env.DATABASE_URL! },
});

// Mismo formato que lib/auth.ts: "sal:hash" con scrypt
function cifrar(password: string) {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
}

async function main() {
  const email = "demo@notas.com";
  let [usuario] = await db.select().from(usuarios).where(eq(usuarios.email, email));
  if (!usuario) {
    [usuario] = await db
      .insert(usuarios)
      .values({ nombre: "Usuario Demo", email, passwordHash: cifrar("demo1234") })
      .returning();
  }

  await db.insert(notas).values([
    { usuarioId: usuario.id, titulo: "Comprar café", contenido: "Granos medianos, 1 kg." },
    { usuarioId: usuario.id, titulo: "Estudiar Next.js", contenido: "Repasar layouts y rutas." },
    { usuarioId: usuario.id, titulo: "Llamar al médico", contenido: "Pedir cita para el viernes." },
  ]);
  console.log("Listo: usuario demo@notas.com (contraseña demo1234) con 3 notas");
  process.exit(0);
}

main();
