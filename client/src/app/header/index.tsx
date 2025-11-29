"use client"

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import Image from 'next/image';
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
const NAV_ITEMS: { label: string; href: string }[] = [
  { label: "Trang chủ", href: "/" },
  { label: "Học theo cấp", href: "/hoc-theo-cap" },
  { label: "Ôn tập", href: "/on-tap" },
  { label: "Trò chơi", href: "/tro-choi" },
];

const Header: React.FC = () => {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  return (
    <header>
      <div className="w-full flex justify-center py-6 gap-4">
        <div className="w-full max-w-6xl bg-card text-card-foreground rounded-xl shadow-sm px-4 py-3 flex items-center gap-4">
          {/* Logo (left) */}
          <div className="flex items-center">
            <p className="font-bold text-lg text-pink-700 ">Hight English</p>
          </div>

          {/* Centered nav for md+ */}
          <nav className="hidden md:flex flex-1 justify-center" aria-label="Main navigation">
            <ul className="flex gap-8 items-center">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm font-medium hover:text-primary transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button aria-label="Open menu" className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-border text-muted-foreground hover:bg-muted/20 transition">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 6h16" />
                    <path d="M4 12h16" />
                    <path d="M4 18h16" />
                  </svg>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="start">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuGroup>
                  <DropdownMenuItem>
                    Profile
                  </DropdownMenuItem>
                  <a href="/dashboard">
                    <DropdownMenuItem>
                      Dashboard
                    </DropdownMenuItem>
                  </a>
                  <a href="">
                    <DropdownMenuItem>
                      Settings
                    </DropdownMenuItem>
                  </a>
                  <DropdownMenuItem>
                    Keyboard shortcuts
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <a href="/login">
                    Đăng nhập
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          {/* <div
            onClick={() => { router.push("/login"); }}
            className=" cursor-pointer hover:text-pink-700 hover:bg-gray-100 bg-card text-card-foreground rounded-xl shadow-sm px-4 py-3 flex items-center gap-4">
            <p className="text-sm font-medium transition-colors">Đăng Nhập</p>
          </div> */}

          {/* Mobile menu button */}
          {/* <div className="ml-auto md:hidden">
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((s) => !s)}
            className="p-2 rounded-md hover:bg-muted/30 transition"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              {open ? (
                <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div> */}

          {/* Desktop spacer to keep layout balanced */}
          {/* <div className="hidden md:block" style={{ width: 48 }} /> */}
        </div>
        {/* <div
          onClick={() => { router.push("/login"); }}
          className=" cursor-pointer hover:text-pink-700 hover:bg-gray-100 bg-card text-card-foreground rounded-xl shadow-sm px-4 py-3 flex items-center gap-4">
          <p className="text-sm font-medium transition-colors">Đăng Nhập</p>
        </div> */}
        {/* Mobile dropdown menu */}
        {/* {open && (
          <div className="w-full max-w-5xl mt-3 px-4 md:hidden">
            <div className="bg-card text-card-foreground rounded-lg shadow-sm p-3">
              <nav aria-label="Mobile navigation">
                <ul className="flex flex-col gap-2">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="block px-3 py-2 rounded hover:bg-muted/20 transition text-sm"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        )} */}
      </div>
      {/* Banner */}
      <div>
        <div className="w-full flex justify-center gap-4">
          <div className="max-w-6xl w-full bg-card text-card-foreground rounded-xl shadow-sm">
            <div className="flex py-10 px-8">
              <div className="w-full flex justify-center">
                <div>
                  <p className="text-5xl font-bold ">Học tiếng Anh</p>
                  <p className="text-5xl font-bold pt-2 ">vui mỗi ngày </p>
                  <p className="text-lg text-gray-400 font-normal py-4">Học từ vựng và ngữ pháp dễ dàng</p>
                  <Button className="bg-pink-700 cursor-pointer hover:bg-pink-600">Bắt đầu học ngay</Button>
                </div>
              </div>
              <div className="w-full">
                <div className="flex justify-center">
                  <Image
                    src="/images/logo_banner.png"
                    alt="Logo cửa hàng"
                    width={300}
                    height={300}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header >
  );
};

export default Header;