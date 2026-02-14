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
    <div className="flex min-h-screen flex-col items-center justify-center gap-6">
      {session.user?.image && (
        <Image
          src={session.user.image}
          alt={session.user.name ?? "Profile"}
          width={96}
          height={96}
          className="rounded-full"
        />
      )}
      <h1 className="text-2xl font-semibold">
        {session.user?.name}
      </h1>
      <SignOutButton />
      <TopContent accessToken={session.accessToken!} />
    </div>
  );
}
