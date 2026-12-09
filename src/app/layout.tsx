import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "CollabDocs — Create, Collaborate & Share Documents",
    description:
        "Create, Edit, And Collaborate On Documents In Real Time With CollabDocs. Experience a Powerful Rich-Text Editor, Live Collaboration, Threaded Comments, Mentions, Templates, And Seamless Document Management — All In One Workspace.",
    icons: {
        icon: "./logo.svg",
    },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en">
            <body className={inter.className}>
                <Toaster />
                {children}
            </body>
        </html>
    );
}
