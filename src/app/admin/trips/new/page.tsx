import type { Metadata } from "next";
import { requireStaff } from "@/lib/session";
import { Shell } from "../../ui";
import TripForm from "../TripForm";
import { mediaImages } from "../images";

export const metadata: Metadata = { title: "Add a trip" };

export default async function NewTrip() {
  const staff = await requireStaff();
  return (
    <Shell staff={staff} active="/admin/trips" title="Add a trip" action={<a href="/admin/trips" className="text-sm text-[#5f707c] hover:text-[#0b1c28]">← All trips</a>}>
      <TripForm images={await mediaImages()} />
    </Shell>
  );
}
