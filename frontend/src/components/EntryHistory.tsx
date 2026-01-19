import React, { useEffect, useState } from "react";
import { getEntries, TimeEntry } from "../api/entries";
import { formatMinutes } from "../utils/time";
import { handleDeleteEntry } from "../utils/handles";

export const EntryHistory: React.FC = () => {
  const [entries, setEntries] = useState<TimeEntry[]>([]);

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
<div className="max-w-3xl mx-auto mt-10 space-y-8">
  {Object.entries(grouped).map(([date, items]) => (
    <div key={date} className="bg-white shadow-md rounded-lg p-6">
      <h3 className="text-lg font-semibold text-gray-700 mb-4">
        {new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
      </h3>

      <ul className="space-y-3">
        {items.map(e => (
          <li
            key={e.id}
            className="flex items-center justify-between bg-gray-50 px-4 py-2 rounded-md shadow-sm hover:bg-gray-100"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4">
              <span className="font-medium text-gray-800">{e.project}</span>
              <span className="text-gray-600">{formatMinutes(e.minutes)}</span>
              <span className="text-gray-600">{e.description}</span>
            </div>
            <button
              onClick={() => handleDeleteEntry(e.id!, fetchEntries)}
              className="text-sm text-red-500 hover:text-red-700 font-semibold"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <p className="mt-4 text-gray-700 font-medium">
        Total time: {formatMinutes(items.reduce((sum, e) => sum + e.minutes, 0))}
      </p>
    </div>
  ))}
</div>

    );
};
