"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

type Tag = {
    id: number;
    tag_name: string;
};

export default function EditTagPage() {
    const params = useParams();
    const router = useRouter();
    const id = params?.id as string;

    const [tagData, setTagData] = useState<Tag | null>(null);
    const [tagName, setTagName] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const fetchTag = async () => {
            try {
                const result = await axios.get(
                    "http://127.0.0.1:3000/api/tag/" + id
                );
                setTagData(result.data);
                setTagName(result.data.tag_name);
            } catch (err) {
                console.log("Something Wrong");
            }
        };

        if (id) {
            fetchTag();
        }
    }, [id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await axios.put("http://localhost:3000/api/tag/" + id, {
                tag_name: tagName,
            });
            router.push("/tag");
        } catch (error) {
            console.error("Error updating tag:", error);
        } finally {
            setIsLoading(false);
        }
    };

    if (!tagData) {
        return <div className="text-center mt-5">Loading...</div>;
    }

    return (
        <div className="max-w-2xl mx-auto mt-5">
            <h1 className="text-2xl text-center mb-2">Edit Tag</h1>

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
                        {isLoading ? "Updating..." : "Update"}
                    </button>
                    <Link href="/tag" className="btn btn-secondary">
                        Cancel
                    </Link>
                </div>
            </form>
        </div>
    );
}
