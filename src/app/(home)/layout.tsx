import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { AuthGate } from "@/components/auth-gate";
import React from "react";

const HomeLayout = async ({ children }: { children: React.ReactNode }) => {
    const { userId } = await auth();

    if (!userId) {
        redirect("/sign-in");
    }

    return <AuthGate>{children}</AuthGate>;
};

export default HomeLayout;
