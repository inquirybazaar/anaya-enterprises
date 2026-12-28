import { Suspense } from "react";
import BlogForm from "@/components/admin/BlogForm";

async function EditBlog({ params }) {
    const { id } = await params;

    return <BlogForm key={id} blogId={id} />;
}

export default function EditBlogPage({ params }) {
    return (
        <Suspense fallback={<div className="min-h-screen bg-surface" />}>
            <EditBlog params={params} />
        </Suspense>
    );
}
