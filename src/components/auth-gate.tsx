"use client";

import { ReactNode } from "react";
import { Authenticated, AuthLoading, Unauthenticated } from "convex/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { FullscreenLoader } from "@/components/fullscreen-loader";

const RedirectToSignIn = () => {
    const router = useRouter();

    useEffect(() => {
        router.replace("/sign-in");
    }, [router]);

    return <FullscreenLoader label="Redirecting..." />;
};

export const AuthGate = ({ children }: { children: ReactNode }) => {
    return (
        <>
            <AuthLoading>
                <FullscreenLoader label="Auth Loading..." />
            </AuthLoading>
            <Unauthenticated>
                <RedirectToSignIn />
            </Unauthenticated>
            <Authenticated>{children}</Authenticated>
        </>
    );
};
