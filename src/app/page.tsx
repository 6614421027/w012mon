import Image from "next/image";
import Link from "next/link";
import TableData from "@/components/tabledata";
import TagTable from "@/components/tagtable";
import { Suspense } from "react";
import { Spinner } from "@/components/spinner";


export default function Home() {
  return (
    <div className="w-screen py-20 flex justify-center flex-col items-center">
      <div className="flex items-center justify-between gap-1 mb-5">
        <h1 className="text-4xl font-bold">Next.js 14 Laravel 11 CRUD Mysql (Create Read Update and Delete)| TailwindCSS DaisyUI</h1>
      </div>
    <div className="text-center">
      <h2 className="text-2xl font-semibold">W12</h2>
    </div>

      {/* Community Table */}
      <div className="overflow-x-auto w-full max-w-4xl mb-12">
        <h2 className="text-2xl font-semibold mb-4">Community Data</h2>
        <div className="mb-2 w-full text-right">
          <Link
            href="/community/create"
            className="btn btn-primary">
            Create Community
          </Link>
        </div>
        <Suspense fallback={<Spinner />}>
          <TableData/>
        </Suspense>
      </div>

      {/* Tag Table */}
      <div className="overflow-x-auto w-full max-w-4xl">
        <h2 className="text-2xl font-semibold mb-4">Tag Data</h2>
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
