import React, { useEffect, useState } from "react";
import { getEntries, TimeEntry } from "../api/entries";
import { formatMinutes } from "../utils/time";
import { handleDeleteEntry, handleEditEntry, handleSaveEdit } from "../utils/handles";

export const EntryHistory: React.FC = () => {
  const [entries, setEntries] = useState<TimeEntry[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Partial<TimeEntry>>({});

    const fetchEntries = async () => {
        const data = await getEntries();
        setEntries(data);
    };

    useEffect(() => {
        fetchEntries();
    }, []);

    const grouped = entries.reduce<Record<string, TimeEntry[]>>((acc, entry) => {
        acc[entry.date] = acc[entry.date] || [];
        acc[entry.date].push(entry);
        return acc;
    }, {});

    return (
        <div>
            {Object.entries(grouped).map(([date, items]) => (
                <div key={date}>
                    <h3>{date}</h3>
                    <ul>
                        {items.map(e => (
                            <li key={e.id}>
                                {e.project} — {formatMinutes(e.minutes)} — {e.description}
                                <button onClick={() => handleEditEntry(e, setEditingId, setEditData)}>Edit</button>
                                <button onClick={() => handleDeleteEntry(e.id!, fetchEntries)}>Delete</button>
                            </li>
                        ))}
                    </ul>
                    <p>Total time: {formatMinutes(items.reduce((sum, e) => sum + e.minutes, 0))}</p>
                </div>
            ))}
        </div>
    );
};
