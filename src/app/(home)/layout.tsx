import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import React from "react";
import { AuthGate } from "@/components/auth-gate";

const HomeLayout = async ({ children }: { children: React.ReactNode }) => {
    const { userId } = await auth();

    if (!userId) {
        redirect("/sign-in");
    }

    return <AuthGate>{children}</AuthGate>;
};

export default HomeLayout;
