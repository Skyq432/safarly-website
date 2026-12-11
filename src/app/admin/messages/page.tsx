import type { Metadata } from "next";
import { requireStaff } from "@/lib/session";
import { Shell, Card, Badge, Empty, DbProblem, StatusForm, when } from "../ui";
import Tabs from "../tabs";
import { safe, listMessages, STATUS } from "../data";
import { updateItem } from "../actions";

export const metadata: Metadata = { title: "Messages" };

export default async function Messages({ searchParams }: PageProps<"/admin/messages">) {
  const staff = await requireStaff();
  const sp = await searchParams;
  const status = typeof sp.status === "string" && (STATUS.contact_messages as readonly string[]).includes(sp.status) ? sp.status : undefined;
  const r = await safe(() => listMessages(status));
  const back = status ? `/admin/messages?status=${status}` : "/admin/messages";
  return (
    <Shell staff={staff} active="/admin/messages" title="Messages">
      <Tabs base="/admin/messages" options={STATUS.contact_messages} current={status} />
      {r.error ? <DbProblem message={r.error} /> : !r.data?.length ? <Empty>No messages{status ? ` marked “${status}”` : " yet"}.</Empty> : (
        <div className="space-y-4">
          {r.data.map((x) => (
            <Card key={x.id}>
              <div id={`m-${x.id}`} className="grid gap-6 lg:grid-cols-[1fr_320px]">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3"><b className="font-semibold">{x.name}</b><Badge value={x.status} /><span className="text-xs text-[#5f707c]">{when(x.created_at)}{x.topic && ` · ${x.topic}`}</span></div>
                  <p className="mt-1 text-sm">
                    <a className="underline" href={`mailto:${x.email}?subject=${encodeURIComponent("Re: your message to Safarly Travels")}`}>{x.email}</a>
                    {x.phone && <> · {x.phone} · <a className="underline" href={`https://wa.me/${x.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener">WhatsApp</a></>}
                  </p>
                  <p className="mt-3 whitespace-pre-wrap rounded-xl bg-[#f7f9fa] p-4 text-sm leading-relaxed">{x.message}</p>
                </div>
                <StatusForm table="contact_messages" id={x.id} status={x.status} options={STATUS.contact_messages} notes={x.staff_notes} back={back} action={updateItem} />
              </div>
            </Card>
          ))}
        </div>
      )}
    </Shell>
  );
}
