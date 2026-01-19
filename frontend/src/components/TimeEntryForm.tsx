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
    <form onSubmit={handleSubmit}>
      <input
        type="date"
        value={date}
        onChange={e => setDate(e.target.value)}
        required
      />

      <select value={project} onChange={e => setProject(e.target.value)}>
        {projects.map(p => <option key={p}>{p}</option>)}
      </select>

      <input
        type="number"
        value={minutesStr}
        onChange={e => setMinutesStr(e.target.value)}
        min={0}
        placeholder="Minutes"
        required
      />

      <textarea
        value={description}
        onChange={e => setDescription(e.target.value)}
        required
        placeholder="Description"
      />

      <button type="submit">Save</button>
    </form>
  );
};
