import React from "react";
import { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: {
        template: "%s | Game Search",
        default: "Home | Game Search",
    },
    description: "Search for your favorite games",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en">
        <body style={{ backgroundColor: "#d4e6d0" }}>
        {children}
        </body>
        </html>
    );
}