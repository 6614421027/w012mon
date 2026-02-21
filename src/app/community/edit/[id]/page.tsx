"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";

type Community = {
    name: string;
    location: string;
    district: string;
    province: string;
};

export default function ViewCommunityPage() {
    const { id } = useParams();
    const router = useRouter();

    const [communityField, setCommunityField] = useState<Community>({
        name: "",
        location: "",
        district: "",
        province: ""
    });

    useEffect(() => {
        const fetchCommunity = async () => {
            try {
                const result = await axios.get(
                    "http://localhost:3000/api/community/" + id
                );
                setCommunityField(result.data);
            } catch (err) {
                console.log("Something Wrong");
            }
        };

        if (id) {
            fetchCommunity();
        }
    }, [id]);

    const changeCommunityFieldHandler = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = e.target;
        setCommunityField((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const onSubmitChange = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();
        try {
            await axios.put(
                "http://localhost:3000/api/community/" + id,
                communityField
            );
            router.push("/");
        } catch (err) {
            console.log("Something Wrong");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-5">
            <h1 className="text-2xl text-center mb-2">Edit Form</h1>

            <form onSubmit={onSubmitChange}>
                <div className="mb-3 mt-3">
                    <label className="block text-sm font-medium text-gray-900">
                        ID:
                    </label>
                    <input type="text" value={id} disabled />
                </div>

                <div className="mb-3 mt-3">
                    <label className="block text-sm font-medium text-gray-900">
                        Full Name:
                    </label>
                    <input
                        type="text"
                        className="input input-bordered input-primary w-full max-w-xs"
                        name="name"
                        value={communityField.name}
                        onChange={changeCommunityFieldHandler}
                    />
                </div>

                <div className="mb-3 mt-3">
                    <label className="block text-sm font-medium text-gray-900">
                        Location:
                    </label>
                    <input
                        type="text"
                        className="input input-bordered input-primary w-full max-w-xs"
                        name="location"
                        value={communityField.location}
                        onChange={changeCommunityFieldHandler}
                    />
                </div>

                <div className="mb-3 mt-3">
                    <label className="block text-sm font-medium text-gray-900">
                        District:
                    </label>
                    <input
                        type="text"
                        className="input input-bordered input-primary w-full max-w-xs"
                        name="district"
                        value={communityField.district}
                        onChange={changeCommunityFieldHandler}
                    />
                </div>

                <div className="mb-3 mt-3">
                    <label className="block text-sm font-medium text-gray-900">
                        Province:
                    </label>
                    <input
                        type="text"
                        className="input input-bordered input-primary w-full max-w-xs"
                        name="province"
                        value={communityField.province}
                        onChange={changeCommunityFieldHandler}
                    />
                </div>

                <button type="submit" className="btn btn-primary">
                    Update
                </button>
            </form>
        </div>
    );
}
