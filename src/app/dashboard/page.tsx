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
    <div className="relative mx-auto min-h-screen max-w-5xl px-4 pb-24 pt-12">
      {/* Sign out — top right */}
      <div className="absolute right-4 top-12">
        <SignOutButton />
      </div>

      {/* Profile header — centered */}
      <div className="mb-10 flex flex-col items-center gap-3">
        {session.user?.image && (
          <Image
            src={session.user.image}
            alt={session.user.name ?? "Profile"}
            width={80}
            height={80}
            className="rounded-full"
          />
        )}
        <h1 className="text-xl font-bold text-white">
          {session.user?.name}
        </h1>
      </div>

      {/* Main content */}
      <TopContent
          accessToken={session.accessToken!}
          userName={session.user?.name}
          userImage={session.user?.image}
        />
    </div>
  );
}
