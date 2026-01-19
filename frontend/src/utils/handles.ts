
import { TimeEntry, deleteEntry, updateEntry } from "../api/entries";


export const handleDeleteEntry = async (id: number, refresh: () => void) => {
  if (window.confirm("Delete this entry?")) {
    await deleteEntry(id);
    refresh(); 
  }
};

export const handleEditEntry = (entry: TimeEntry, setEditingId: (id: number | null) => void, setEditData: (data: Partial<TimeEntry>) => void) => {
  setEditingId(entry.id!);
  setEditData({ ...entry });
};

export const handleSaveEdit = async (
  editingId: number | null,
  editData: Partial<TimeEntry>,
  setEditingId: (id: number | null) => void,
  setEditData: (data: Partial<TimeEntry>) => void,
  refresh: () => void
) => {
  if (editingId !== null) {
    await updateEntry({ id: editingId, ...editData } as TimeEntry);
    setEditingId(null);
    setEditData({});
    refresh();
  }
};
