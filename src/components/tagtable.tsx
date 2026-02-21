"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

type Tag = {
    id: number;
    tag_name: string;
};

export default function TagTable() {
    const [tagData, setTagData] = useState<Tag[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await axios.get("http://localhost:3000/api/tag");
                setTagData(result.data);
            } catch (err) {
                console.log("something Wrong");
            }
        };

        fetchData();
    }, []);

    const handleDelete = async (id: number) => {
        await axios.delete("http://localhost:3000/api/tag/" + id);
        setTagData((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <table className="table-auto">
            <thead className="text-sm text-gray-700 uppercase bg-gray-50">
                <tr className="text-black">
                    <th className="py-3 px-6">#</th>
                    <th className="py-3 px-6">Tag Name</th>
                    <th className="py-3 px-6 text-center">Actions</th>
                </tr>
            </thead>
            <tbody>
                {tagData.map((tag, index) => (
                    <tr key={tag.id} className="bg-white border-b text-black">
                        <td className="py-3 px-6">{index + 1}</td>
                        <td className="py-3 px-6">{tag.tag_name}</td>
                        <td className="flex justify-center gap-1 py-3">
                            <Link href={`/tag/view/${tag.id}`} className="btn btn-info">
                                View
                            </Link>
                            <Link href={`/tag/edit/${tag.id}`} className="btn btn-primary">
                                Edit
                            </Link>
                            <button
                                onClick={() => handleDelete(tag.id)}
                                className="btn btn-secondary"
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
