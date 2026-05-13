export default async function BlogsPage({
    params
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    return (
        <div>
            Edit Blog: {slug}
        </div>
    );
}