import React, { useState } from "react";
import { createEntry } from "../api/entries";

const projects = ["Viso Internal", "Client A", "Client B", "Personal Development"];

export const TimeEntryForm: React.FC<{ onSaved: () => void }> = ({ onSaved }) => {
    const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
    const [project, setProject] = useState(projects[0]);
    const [minutesStr, setMinutesStr] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const minutes = parseInt(minutesStr, 10);
        if (isNaN(minutes) || minutes <= 0) {
            alert("Enter a valid number of minutes");
            return;
        }

        await createEntry({ date, project, minutes, description });
        onSaved();

        setMinutesStr("");
        setDescription("");
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="mx-auto mb-16 max-w-5xl p-6 bg-white rounded-xl shadow-lg flex flex-row gap-5"
        >
            <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                required
                className="block w-full rounded-md bg-gray-50 px-3.5 py-2 text-base text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <select
                value={project}
                onChange={e => setProject(e.target.value)}
                className="block w-full rounded-md bg-gray-50 px-3.5 py-2 text-base text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
                {projects.map(p => <option key={p}>{p}</option>)}
            </select>

            <input
                type="number"
                value={minutesStr}
                onChange={e => setMinutesStr(e.target.value)}
                min={0}
                placeholder="Minutes"
                required
                className="block w-full rounded-md bg-gray-50 px-3.5 py-2 text-base text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                required
                placeholder="Description"
                className="block w-full rounded-md bg-gray-50 px-3.5 py-2.5 text-base text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />

            <button
                type="submit"
                className="w-xl rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow hover:bg-indigo-500 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
                Save
            </button>
        </form>

    );
};
