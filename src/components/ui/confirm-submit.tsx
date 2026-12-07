"use client";

import { useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { LoaderCircle, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

type ConfirmSubmitProps = {
  children: React.ReactNode;
  message: string;
  className?: string;
  title?: string;
  heading?: string;
  confirmLabel?: string;
  cancelLabel?: string;
};

export function ConfirmSubmit({
  children,
  message,
  className,
  title,
  heading = "Konfirmasi hapus",
  confirmLabel = "Hapus",
  cancelLabel = "Batal",
}: ConfirmSubmitProps) {
  const { pending } = useFormStatus();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const confirmed = useRef(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    cancelRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        type="submit"
        title={title}
        disabled={pending}
        onClick={(event) => {
          if (confirmed.current) return;
          event.preventDefault();
          setOpen(true);
        }}
        className={cn(className)}
      >
        {pending ? <LoaderCircle className="size-4 animate-spin" /> : children}
      </button>

      {open ? (
        <div
          role="presentation"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[70] grid place-items-center bg-[#281621]/55 p-4 backdrop-blur-sm"
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            aria-describedby="confirm-message"
            onClick={(event) => event.stopPropagation()}
            className="animate-fade-up w-full max-w-sm rounded-2xl border border-black/[0.06] bg-white p-5 shadow-[0_30px_80px_-30px_rgba(40,22,33,0.55)]"
          >
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-red-50 text-red-600">
                <TriangleAlert className="size-4" />
              </span>
              <div className="min-w-0">
                <h2 id="confirm-title" className="text-sm font-extrabold text-ink">
                  {heading}
                </h2>
                <p
                  id="confirm-message"
                  className="mt-1 text-xs leading-5 text-ink-soft"
                >
                  {message}
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                ref={cancelRef}
                type="button"
                onClick={() => setOpen(false)}
                className="btn-secondary px-4 py-2 text-xs"
              >
                {cancelLabel}
              </button>
              <button
                type="button"
                onClick={() => {
                  confirmed.current = true;
                  setOpen(false);
                  buttonRef.current?.form?.requestSubmit(buttonRef.current);
                }}
                className="btn bg-red-600 px-4 py-2 text-xs text-white hover:bg-red-700"
              >
                {confirmLabel}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
