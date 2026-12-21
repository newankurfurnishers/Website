"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { getAdminClient } from "@/lib/supabase/admin";

// Add a new "upcoming launch" card (a home/launch-N page section) and open its
// editor. Launch cards render in the coverflow gallery on the home page.
export async function addLaunchCard() {
  const supabase = await getAdminClient();
  if (!supabase) return;

  const { data } = await supabase.from("page_sections").select("key,sort").eq("page", "home").like("key", "launch-%");
  const rows = data ?? [];
  const nums = rows.map((r) => parseInt(String(r.key).replace("launch-", ""), 10)).filter((n) => Number.isFinite(n));
  const n = (nums.length ? Math.max(...nums) : 0) + 1;
  const maxSort = Math.max(10, ...rows.map((r) => (r.sort as number) ?? 0));

  const { data: ins, error } = await supabase
    .from("page_sections")
    .insert({
      page: "home",
      key: `launch-${n}`,
      label: `Home: launch ${n}`,
      heading: "New launch",
      body: "",
      sort: maxSort + 1,
      published: true,
    })
    .select("id")
    .single();
  if (error || !ins) return;

  updateTag("content");
  revalidatePath("/admin/launches");
  redirect(`/admin/pages/${ins.id}`);
}

export async function deleteLaunchCard(id: string) {
  const supabase = await getAdminClient();
  if (!supabase) return;

  // Safety: only ever delete home/launch-* sections.
  const { data } = await supabase.from("page_sections").select("page,key").eq("id", id).maybeSingle();
  if (!data || data.page !== "home" || !String(data.key).startsWith("launch-")) return;

  await supabase.from("page_sections").delete().eq("id", id);
  updateTag("content");
  revalidatePath("/admin/launches");
}
