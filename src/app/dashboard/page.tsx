import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import { authOptions } from "@/lib/auth";
import { SignOutButton } from "@/components/sign-out-button";
import { TopContent } from "@/components/top-content";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/");
  }

  return (
    <div className="mx-auto min-h-screen max-w-3xl px-4 pb-24 pt-12">
      {/* Profile header */}
      <div className="mb-10 flex items-center gap-4">
        {session.user?.image && (
          <Image
            src={session.user.image}
            alt={session.user.name ?? "Profile"}
            width={48}
            height={48}
            className="rounded-full"
          />
        )}
        <div className="flex-1">
          <h1 className="text-xl font-bold text-white">
            {session.user?.name}
          </h1>
        </div>
        <SignOutButton />
      </div>

      {/* Main content */}
      <TopContent accessToken={session.accessToken!} />
    </div>
  );
}
