import { Button } from "@nextui-org/react";
import Link from "next/link";
import { GiSittingDog } from "react-icons/gi";
import { auth } from "@/auth";
import { getUserInfoForNav } from "@/app/actions/userActions";
import NavLink from "./NavLink";
import UserMenu from "./UserMenu";
import FiltersWrapper from "./FiltersWrapper";

const basicUserLinks = [
  { href: "/dogs", label: "Matches" },
  { href: "/lists", label: "Lists" },
  { href: "/messages", label: "Messages" },
];

const adminLinks = [{ href: "/admin/moderation", label: "Photo Moderation" }];

export default async function TopNav() {
  const session = await auth();
  const userInfo = session?.user && (await getUserInfoForNav());
  const links = session?.user.role === "ADMIN" ? adminLinks : basicUserLinks;

  return (
    <>
      <header className="z-40 bg-gradient-to-r from-green-500 to-orange-400 lg:sticky lg:top-0">
        <nav
          aria-label="Main navigation"
          className="mx-auto grid max-w-screen-xl grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr]"
        >
          <Link
            href="/"
            className="flex min-h-16 items-center gap-1 whitespace-nowrap font-bold text-gray-900 sm:text-2xl lg:text-3xl"
          >
            <GiSittingDog aria-hidden="true" className="size-6 shrink-0 sm:size-10" />
            <span>
              Pawfect<span className="text-gray-200">Match</span>
            </span>
          </Link>

          {session && (
            <ul className="col-span-2 row-start-2 flex flex-wrap justify-center gap-x-2 border-t border-black/10 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:gap-x-4 lg:border-0">
              {links.map((link) => (
                <NavLink key={link.href} href={link.href} label={link.label} />
              ))}
            </ul>
          )}

          <div className="col-start-2 row-start-1 flex items-center justify-end gap-1 sm:gap-2 lg:col-start-3">
            {userInfo ? (
              <UserMenu userInfo={userInfo} />
            ) : (
              <>
                <Button
                  variant="bordered"
                  className="min-w-0 px-2 text-gray-900 sm:px-4"
                  as={Link}
                  href="/login"
                >
                  Login
                </Button>
                <Button
                  variant="bordered"
                  className="min-w-0 px-2 text-gray-900 sm:px-4"
                  as={Link}
                  href="/register"
                >
                  Register
                </Button>
              </>
            )}
          </div>
        </nav>
      </header>
      <FiltersWrapper />
    </>
  );
}
