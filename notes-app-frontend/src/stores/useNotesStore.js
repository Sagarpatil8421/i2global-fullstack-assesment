import { create } from "zustand";
import { getNotes, createNote, updateNote, deleteNote } from "@/services/api";

const useNotesStore = create((set) => ({
  notes: [],
  loading: false,

  fetchNotes: async () => {
    set({ loading: true });
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) {
        set({ loading: false });
        return;  
      }
      const res = await getNotes(user.id);
      set({ notes: res.data });
    } catch (err) {
      console.error("Error fetching notes", err);
    } finally {
      set({ loading: false });
    }
  },

  addNote: async (noteData) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) {
        console.error("User not logged in");
        return;
      }

      const payload = {
        ...noteData,
        user: user.id,   
      };

      const res = await createNote(payload);
      set((state) => ({ notes: [...state.notes, res.data] }));
    } catch (err) {
      console.error("Error creating note", err);
    }
  },

  editNote: async (id, updatedData) => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) {
        return;
      }

      const payload = {
        ...updatedData,
        user: user.id,
      };

      const res = await updateNote(id, payload);
      set((state) => ({
        notes: state.notes.map((n) =>
          n.note_id === id ? res.data : n
        ),
      }));
    } catch (err) {
      console.error("Update failed", err);
    }
  },

  removeNote: async (id) => {
    try {
      await deleteNote(id);
      set((state) => ({
        notes: state.notes.filter((n) => n.note_id !== id),
      }));
    } catch (err) {
      console.error("Error deleting note", err);
    }
  },
}));

export default useNotesStore;
