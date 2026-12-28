import { Suspense } from "react";
import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
    title: "Admin | Aanya Enterprises",
    robots: { index: false, follow: false },
};

// data-admin hides the website menu and footer (see globals.css). Suspense is
// needed because admin screens read the current date and URL.
export default function Layout({ children }) {
    return (
        <div data-admin>
            <Suspense fallback={<div className="min-h-screen bg-surface" />}>
                <AdminLayout>{children}</AdminLayout>
            </Suspense>
        </div>
    );
}
