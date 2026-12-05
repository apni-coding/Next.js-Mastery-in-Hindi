import { NextResponse } from "next/server";



export function middleware(request){
    

    console.log("Middlware executed", request?.nextUrl.pathname)
    // if(request?.nextUrl.pathname == "/blog"){
    //     return NextResponse.rewrite(new URL("/product", request.url))
    // }
    return NextResponse.next()

}

export const config = {
    matcher:["/product", "/blog"]
}