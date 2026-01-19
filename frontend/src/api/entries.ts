import axios from "axios";

const API_URL = "http://localhost:4000";

export interface TimeEntry {
  id?: number;
  date: string;
  project: string;
  minutes: number;
  description: string;
}

export const getEntries = async (): Promise<TimeEntry[]> => {
  const res = await axios.get(`${API_URL}/entries`);
  return res.data;
};

export const createEntry = async (entry: TimeEntry): Promise<TimeEntry> => {
  const res = await axios.post(`${API_URL}/entries`, entry);
  return res.data;
};

export const updateEntry = async (entry: TimeEntry): Promise<TimeEntry> => {
  if (!entry.id) throw new Error("Missing entry id");
  const res = await axios.put(`${API_URL}/entries/${entry.id}`, entry);
  return res.data;
};

export const deleteEntry = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/entries/${id}`);
};
