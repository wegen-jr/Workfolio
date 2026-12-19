
import React from "react";
import Image from "next/image";
interface AuthLayoutProps {
    children: React.ReactNode;
    mode: "login" | "register" | "reset-password";
}

export default function AuthLayout({
    children,
    mode,
}: AuthLayoutProps) {
    return (
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-[#09090B] text-white">

            {/* Left: Authentication form */}
            <div className="flex items-center justify-center p-6 md:p-12">
                <div className="w-full max-w-md">
                    {children}
                </div>
            </div>

            {/* Right: Branding panel */}
            <div className="relative hidden md:flex flex-col justify-between overflow-hidden bg-[#09090B] p-12">

                {/* Background image */}
                <Image
                    src="/images/registration-bg.png"
                    alt=""
                    fill
                    priority
                    className="object-cover opacity-40 z-0"
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 z-0 bg-black/40" />

                {/* Brand message */}
                <div className="relative z-10 flex items-center justify-start h-full">
                   <div>
                     <h2 className="text-4xl font-semibold tracking-tight">
                        Build your work.
                        <br />
                        Make it visible.
                    </h2>

                    <p className="mt-4 max-w-md text-zinc-300 leading-relaxed">
                        Create your professional portfolio, showcase your skills,
                        and make your work speak for itself.
                    </p>
                   </div>
                </div>

                {/* Tagline */}
                <p className="relative z-10 text-sm text-zinc-400">
                    WORKFOLIO — BUILD. SHOWCASE. GROW.
                </p>
            </div>
        </div>
    );
}
