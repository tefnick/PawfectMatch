import { auth } from "@/auth";
import { IoPaw } from "react-icons/io5";
import { Button } from "@nextui-org/react";
import Link from "next/link";
import React from "react";

export default async function Home() {
  const session = await auth();
  return (
    <div className="flex flex-col items-center gap-5 pt-12 text-center text-primary sm:gap-6 sm:pt-20">
      <IoPaw aria-hidden="true" className="size-20 sm:size-24" />
      <h1 className="text-3xl font-bold sm:text-4xl">Welcome to Pawfect Match</h1>
      {session ? (
        <Button
          as={Link}
          href={"/dogs"}
          size={"lg"}
          color={"primary"}
          variant={"shadow"}
        >
          Continue
        </Button>
      ) : (
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
          <Button as={Link} href="/login" size={"lg"} variant="bordered">
            Sign in
          </Button>
          <Button as={Link} href="/register" size={"lg"} variant="bordered">
            Register
          </Button>
        </div>
      )}
    </div>
  );
}
