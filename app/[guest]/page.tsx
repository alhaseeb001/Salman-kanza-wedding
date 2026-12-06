import InvitationCard from "../../components/InvitationCard";

function formatGuestName(slug: string): string {
  return decodeURIComponent(slug)
    .split("-")
    .map((word) => {
      if (word.toLowerCase() === "and") return "&";
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

export default async function GuestInvitationPage({
  params,
}: {
  params: Promise<{ guest: string }>;
}) {
  const { guest } = await params;
  const formattedName = formatGuestName(guest);

  return <InvitationCard guestName={formattedName} />;
}
