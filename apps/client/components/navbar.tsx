"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Menu,
  ChevronDown,
  LayoutDashboard,
  User,
  LogOut,
  Stethoscope,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { authClient, useSession } from "@/lib/auth-client";
// VisuallyHidden component for accessibility
const VisuallyHidden = ({ children }: { children: React.ReactNode }) => (
  <span className="sr-only">{children}</span>
);

interface NavItem {
  name: string;
  href: string;
}

const navItems: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { data: session, isPending } = useSession();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 mr-8 transition-opacity hover:opacity-80"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Stethoscope className="h-5 w-5" />
          </div>
          <span className="font-semibold text-lg hidden sm:inline-block">
            MyClinic
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 flex-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground rounded-md hover:bg-accent"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Auth Section - Desktop */}
        <div className="hidden md:flex items-center gap-3 ml-auto">
          {isPending ? (
            <div className="h-9 w-20 animate-pulse rounded-md bg-muted" />
          ) : session?.user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center gap-2 px-2 data-[state=open]:bg-accent"
                >
                  <Avatar className="h-8 w-8 border-2 border-border">
                    {session.user.image ? (
                      <AvatarImage
                        src={session.user.image}
                        alt={session.user.name}
                      />
                    ) : (
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {session.user.name?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    )}
                  </Avatar>
                  <span className="hidden lg:inline-block text-sm font-medium max-w-[120px] truncate">
                    {session.user.name}
                  </span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="flex items-center gap-2 p-2">
                  <Avatar className="h-10 w-10">
                    {session.user.image ? (
                      <AvatarImage
                        src={session.user.image}
                        alt={session.user.name}
                      />
                    ) : (
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {session.user.name?.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    )}
                  </Avatar>
                  <div className="flex flex-col space-y-1 flex-1 min-w-0">
                    <p className="text-sm font-medium leading-none truncate">
                      {session.user.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {session.user.email}
                    </p>
                  </div>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/dashboard" className="cursor-pointer">
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    Dashboard
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="text-destructive focus:text-destructive cursor-pointer"
                  onClick={async () => {
                    await authClient.signOut();
                  }}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/signin">Sign In</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/signup">Sign Up</Link>
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden ml-auto">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 sm:w-96">
              <VisuallyHidden>
                <SheetTitle>Navigation Menu</SheetTitle>
              </VisuallyHidden>

              <div className="flex flex-col h-full">
                {/* Mobile Logo */}
                <Link
                  href="/"
                  className="flex items-center gap-2 pb-6"
                  onClick={() => setOpen(false)}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Stethoscope className="h-6 w-6" />
                  </div>
                  <span className="font-semibold text-xl">MyClinic</span>
                </Link>

                {/* Mobile User Section */}
                {session?.user && (
                  <div className="flex items-center gap-3 p-4 rounded-lg bg-accent/50 mb-6">
                    <Avatar className="h-12 w-12 border-2 border-border">
                      {session.user.image ? (
                        <AvatarImage
                          src={session.user.image}
                          alt={session.user.name}
                        />
                      ) : (
                        <AvatarFallback className="bg-primary/10 text-primary text-lg font-semibold">
                          {session.user.name?.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      )}
                    </Avatar>
                    <div className="flex flex-col flex-1 min-w-0">
                      <p className="text-sm font-semibold truncate">
                        {session.user.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {session.user.email}
                      </p>
                    </div>
                  </div>
                )}

                {/* Mobile Navigation */}
                <nav className="flex flex-col gap-1 flex-1">
                  {navItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="flex items-center px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent rounded-md"
                      onClick={() => setOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}

                  {isPending ? (
                    <div className="h-10 w-full animate-pulse rounded-md bg-muted mt-2" />
                  ) : session?.user ? (
                    <>
                      <div className="h-px bg-border my-2" />
                      <Link
                        href="/dashboard"
                        className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent rounded-md"
                        onClick={() => setOpen(false)}
                      >
                        <LayoutDashboard className="h-5 w-5 text-muted-foreground" />
                        Dashboard
                      </Link>
                      <Link
                        href="/profile"
                        className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent rounded-md"
                        onClick={() => setOpen(false)}
                      >
                        <User className="h-5 w-5 text-muted-foreground" />
                        Profile
                      </Link>
                      <button
                        className="flex items-center gap-3 px-3 py-3 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10 rounded-md mt-auto"
                        onClick={async () => {
                          await authClient.signOut();
                          setOpen(false);
                        }}
                      >
                        <LogOut className="h-5 w-5" />
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <div className="flex flex-col gap-2 mt-auto pt-4 border-t">
                      <Button className="w-full" size="lg" asChild>
                        <Link href="/signin" onClick={() => setOpen(false)}>
                          Sign In
                        </Link>
                      </Button>
                      <Button variant="outline" size="lg" asChild>
                        <Link href="/signup" onClick={() => setOpen(false)}>
                          Sign Up
                        </Link>
                      </Button>
                    </div>
                  )}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
