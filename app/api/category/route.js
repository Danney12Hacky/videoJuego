import { NextResponse } from "next/server";
//Importamos el cliente de prisma para poder interactuar con la base de datos
import { PrismaClient } from "@/app/generated/prisma";

const prisma = new PrismaClient();
//Para listar los datos que estan en la base de datos

export async function GET(){
    const category= await prisma.Category.findMany();
    return NextResponse.json(category);

}
//Para insertar un nuevo juego en la base de datos
export async function POST(request){
    let json=await request.json();
    const category = await prisma.Category.create(
        {
            data: {
                name: json.name
            }
        }
);
    return NextResponse.json(category);
}
             