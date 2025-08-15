import { PrismaClient } from "@/app/generated/prisma";
const prisma = new PrismaClient();

export async function GET() {
  try {
    // Consulta incluyendo relaciones
    const games = await prisma.game.findMany({
      include: {
        platform: true,   // Incluye la plataforma completa
        category: true,   // Incluye la categoría completa
      },
    });

    return new Response(JSON.stringify(games), { status: 200 });
  } catch (error) {
    console.error("Error cargando juegos con relaciones:", error);
    return new Response(
      JSON.stringify({ error: "Error al cargar juegos con relaciones" }),
      { status: 500 }
    );
  }
}
