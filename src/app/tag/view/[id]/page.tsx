"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "next/navigation";
import Link from "next/link";

type Tag = {
    id: number;
    tag_name: string;
};

export default function ViewTagPage() {
    const params = useParams();
    const id = params?.id as string;

    const [tagData, setTagData] = useState<Tag | null>(null);

    useEffect(() => {
        const fetchTag = async () => {
            try {
                const result = await axios.get(
                    "http://127.0.0.1:3000/api/tag/" + id
                );
                setTagData(result.data);
            } catch (err) {
                console.log("Something Wrong");
            }
        };

        if (id) {
            fetchTag();
        }
    }, [id]);

    if (!tagData) {
        return <div className="text-center mt-5">Loading...</div>;
    }

    return (
        <div className="max-w-2xl mx-auto mt-5">
            <h1 className="text-2xl text-center mb-2">View Tag</h1>

            <table className="table table-zebra">
                <thead className="text-sm text-gray-700 uppercase bg-gray-50">
                    <tr>
                        <th>ID</th>
                        <th>Tag Name</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>{tagData.id}</td>
                        <td>{tagData.tag_name}</td>
                    </tr>
                </tbody>
            </table>

            <div className="mt-4">
                <Link href="/tag" className="btn btn-secondary">
                    Back to Tags
                </Link>
            </div>
        </div>
    );
}
