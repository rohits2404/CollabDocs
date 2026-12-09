import Link from "next/link";
import React from "react";

const Home = () => {
    return (
        <div className="flex justify-center items-center min-h-screen">
            Click
            <Link href="/documents/123">
                <span className="text-blue-500 underline">
                    &nbsp;Here&nbsp;
                </span>
            </Link>
            To Go To Document ID
        </div>
    );
};

export default Home;
