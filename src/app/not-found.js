import Link from "next/link";

export default function NotFound(){

    return(
        <>
        <h1>This page is not available</h1>
        <Link href={"/"}>Go To Home</Link>
        </>
    )
}