"use client";

import React, { useState } from "react";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CreateTagPage() {
    const [tagName, setTagName] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await axios.post("http://localhost:3000/api/tag", {
                tag_name: tagName,
            });
            router.push("/tag");
        } catch (error) {
            console.error("Error creating tag:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto mt-5">
            <h1 className="text-2xl text-center mb-2">Create Tag</h1>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="tag_name" className="block text-sm font-medium text-gray-700">
                        Tag Name
                    </label>
                    <input
                        type="text"
                        id="tag_name"
                        name="tag_name"
                        value={tagName}
                        onChange={(e) => setTagName(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        required
                    />
                </div>

                <div className="flex gap-2">
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="btn btn-primary"
                    >
                        {isLoading ? "Creating..." : "Create"}
                    </button>
                    <Link href="/tag" className="btn btn-secondary">
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    );
}
