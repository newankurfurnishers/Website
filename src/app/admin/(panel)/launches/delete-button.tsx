"use client";

import { useTransition } from "react";
import { deleteLaunchCard } from "./actions";

export function DeleteCardButton({ id, name }: { id: string; name: string }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (confirm(`Delete the "${name}" card? This can't be undone.`)) start(() => deleteLaunchCard(id));
      }}
      className="text-sm text-walnut hover:underline disabled:opacity-50"
    >
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}
