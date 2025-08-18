import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
//Para listar los datos que estan en la base de datos

export async function GET(){
    const platform= await prisma.Platform.findMany();
    return NextResponse.json(platform);

}
//Para insertar un nuevo juego en la base de datos
export async function POST(request){
    let json=await request.json();
    const platform = await prisma.Platform.create(
        {
            data: {
                name: json.name
            }
        }
);
    return NextResponse.json(platform);
}
             