"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "@/components/ui/icons";
import { Popover, panelCls } from "@/components/ui/popover";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/format";

/** The avatar in the top bar; who is signed in, and sign-out, open in a popover. */
export function AccountMenu() {
  const { user } = useStore();
  const { logout } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLButtonElement>(null);
  const initials = user.name.split(" ").map((p) => p[0]).join("");

  return (
    <>
      <button
        ref={anchor}
        type="button"
        className="grid size-11 cursor-pointer place-items-center rounded-full bg-[#f2cdb8] text-[14px] font-semibold text-[#5b2f19]"
        aria-label={`Compte de ${user.name}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {initials}
      </button>
      <Popover open={open} anchor={anchor} onDismiss={() => setOpen(false)} align="end" role="dialog" aria-label="Compte">
        <div className={cn(panelCls, "w-[min(260px,calc(100vw-16px))] p-1.5")}>
          <div className="px-3 pt-2 pb-2.5">
            <p className="truncate text-[15px] font-medium">{user.name}</p>
            <p className="truncate text-[13px] text-muted">{user.email}</p>
          </div>
          <div aria-hidden className="-mx-1.5 h-px bg-line" />
          <p className="px-3 py-2.5 text-[13px] text-muted">Rôle : {user.role}</p>
          <div aria-hidden className="-mx-1.5 mb-1.5 h-px bg-line" />
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              logout();
              router.replace("/connexion");
            }}
            className="flex h-10 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-[14px] hover:bg-board"
          >
            <LogOut className="size-[18px] text-muted" strokeWidth={1.7} />
            Déconnexion
          </button>
        </div>
      </Popover>
    </>
  );
}
