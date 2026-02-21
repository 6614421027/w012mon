import Link from "next/link";
import TagTable from "@/components/tagtable";
import { Suspense } from "react";
import { Spinner } from "@/components/spinner";

export default function TagPage() {
    return (
        <div className="w-screen py-20 flex justify-center flex-col items-center">
            <div className="flex items-center justify-between gap-1 mb-5">
                <h1 className="text-4xl font-bold">Tag Management</h1>
            </div>    
            <div className="overflow-x-auto">
                <div className="mb-2 w-full text-right">
                    <Link
                        href="/tag/create"
                        className="btn btn-primary">
                        Create Tag
                    </Link>
                </div>
                <Suspense fallback={<Spinner />}>
                    <TagTable/>
                </Suspense>
            </div>  
        </div>
    );
}
