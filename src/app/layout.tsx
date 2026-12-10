import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "@liveblocks/react-ui/styles.css";
import "@liveblocks/react-tiptap/styles.css";
import { Toaster } from "@/components/ui/sonner";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { ConvexClientProvider } from "@/provider/convex-client-provider";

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
                <NuqsAdapter>
                    <ConvexClientProvider>
                        <Toaster />
                        {children}
                    </ConvexClientProvider>
                </NuqsAdapter>
            </body>
        </html>
    );
}
