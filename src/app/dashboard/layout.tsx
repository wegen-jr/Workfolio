import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import DashboardShell from "@/components/dashboard/dashboardShell"
export default async function layout({children}: {children: React.ReactNode}) {
    const session = await auth.api.getSession({headers:await headers()})
    if(!session?.user){
        redirect("/login")
    }
    return (
        <DashboardShell
            user={{
                name: session.user.name || " ",
                email: session.user.email || " ",
            }}
        >
            {children}
        </DashboardShell>
    );

}
