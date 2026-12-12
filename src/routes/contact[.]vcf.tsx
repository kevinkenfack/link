import { createFileRoute } from "@tanstack/react-router";
import { profile } from "@/data/profile";
import { buildVCard } from "@/lib/vcard";

// Served inline as text/vcard so phones open the native contact preview.
export const Route = createFileRoute("/contact.vcf")({
  server: {
    handlers: {
      GET: () =>
        new Response(buildVCard(), {
          headers: {
            "Content-Type": "text/vcard; charset=utf-8",
            "Content-Disposition": `inline; filename="${profile.firstName.toLowerCase()}-${profile.lastName.toLowerCase()}.vcf"`,
            "Cache-Control": "public, max-age=300",
          },
        }),
    },
  },
});
