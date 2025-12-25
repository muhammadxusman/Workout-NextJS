import User from "@/app/models/User"
import { NextResponse } from "next/server"

export async function POST(req:Request){
    const {userId} = await req.json()

    await User.update(
        {approved:true},
        {where: {id:userId}}
    )
    return NextResponse.json({message:"User approved"})
}