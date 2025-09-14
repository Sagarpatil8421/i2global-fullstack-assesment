"use client";

import { useEffect, useState, memo, useCallback } from "react";
import { useRouter } from "next/navigation";
import useNotesStore from "@/stores/useNotesStore";
import { getLoggedInUser } from "@/utils/auth";

export default function HomePage() {
  const router = useRouter();
  const { notes, fetchNotes, removeNote, editNote, addNote, loading } = useNotesStore();
  const [editingNote, setEditingNote] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newNote, setNewNote] = useState({
    note_title: "",
    note_content: "",
  });
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedInUser = getLoggedInUser();
    if (!loggedInUser) {
      router.push("/login");
    } else {
      setUser(loggedInUser);
      fetchNotes();
    }
  }, [fetchNotes, router]);

  const handleDelete = useCallback(async (id) => {
    await removeNote(id);
  }, [removeNote]);

  const handleEdit = useCallback((note) => {
    setEditingNote(note);
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (editingNote) {
      try {
        await editNote(editingNote.note_id, {
          note_title: editingNote.note_title,
          note_content: editingNote.note_content,
        });
        setEditingNote(null);
      } catch (error) {
        console.error("Update failed:", error);
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/login");
  };

  const handleNoteChange = (e) => {
    const { name, value } = e.target;
    setNewNote((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    await addNote(newNote);
    setNewNote({ note_title: "", note_content: "" });
    setShowAddForm(false);
  };

  return (
    <div className="min-h-screen bg-[#fdf9ec] relative">
      <div className="w-full h-1 bg-blue-200"></div>
      
      <div className="px-6 py-2">
        <p className="text-sm text-amber-800">Homepage / Your Notes</p>
      </div>

      <div className="px-6 pb-20">
        <h1 className="text-3xl font-bold text-amber-900 mb-6" suppressHydrationWarning>
          Good Morning {user?.name || 'User'}!
        </h1>

        {loading ? (
          <p className="text-amber-800">Loading notes...</p>
        ) : notes.length === 0 ? (
          <p className="text-gray-500">No notes yet. Create one!</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" suppressHydrationWarning>
            {notes.map((note) => (
              <div
                key={note.note_id}
                className="bg-[#fefaf3] border border-amber-200 rounded-lg shadow-sm hover:shadow-md transition-shadow relative group"
              >
                <div className="bg-gradient-to-r from-orange-200 to-pink-200 px-4 py-2 rounded-t-lg">
                  <div className="flex justify-between items-center">
                    <h3 className="text-sm font-semibold text-amber-900 truncate">
                      {note.note_title}
                    </h3>
                    <div className="flex space-x-1">
                      <button
                        onClick={() => handleEdit(note)}
                        className="w-6 h-6 bg-blue-500 hover:bg-blue-600 rounded flex items-center justify-center transition-colors"
                      >
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(note.note_id)}
                        className="w-6 h-6 bg-red-500 hover:bg-red-600 rounded flex items-center justify-center transition-colors"
                      >
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <p className="text-sm text-amber-900 mb-3 line-clamp-3">
                    {note.note_content}
                  </p>
                  
                  <div className="text-xs text-amber-700 text-right" suppressHydrationWarning>
                    Last Modified: {new Date(note.last_update).toLocaleDateString('en-US', {
                      weekday: 'short',
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="fixed bottom-6 right-6">
        <button
          onClick={() => setShowAddForm(true)}
          className="w-14 h-14 bg-gradient-to-r from-orange-200 to-pink-200 hover:from-orange-300 hover:to-pink-300 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center group"
        >
          <svg className="w-6 h-6 text-amber-900 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-[#fefaf3] p-6 rounded-lg shadow-xl w-[500px] relative">
            <button
              onClick={() => setShowAddForm(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
            
            <h2 className="text-xl font-semibold text-amber-900 mb-4">
              Add Note
            </h2>
            
            <form onSubmit={handleAddNote} className="space-y-4">
              <div>
                <input
                  type="text"
                  name="note_title"
                  value={newNote.note_title}
                  onChange={handleNoteChange}
                  placeholder="Note Title"
                  className="w-full p-3 border border-amber-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300 text-gray-900 placeholder-gray-500"
                  required
                />
              </div>
              
              <div>
                <textarea
                  name="note_content"
                  value={newNote.note_content}
                  onChange={handleNoteChange}
                  placeholder="Write your note here..."
                  rows="4"
                  className="w-full p-3 border border-amber-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300 text-gray-900 placeholder-gray-500"
                  required
                />
              </div>
              
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-md transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-orange-200 to-pink-200 hover:from-orange-300 hover:to-pink-300 text-amber-900 rounded-md transition-colors"
                >
                  Add Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {editingNote && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-[#fefaf3] p-6 rounded-lg shadow-xl w-[500px] relative">
            <button
              onClick={() => setEditingNote(null)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
            
            <h2 className="text-xl font-semibold text-amber-900 mb-4">
              Edit Note
            </h2>
            
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <input
                  type="text"
                  value={editingNote.note_title}
                  onChange={(e) =>
                    setEditingNote({ ...editingNote, note_title: e.target.value })
                  }
                  placeholder="Note Title"
                  className="w-full p-3 border border-amber-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300 text-gray-900 placeholder-gray-500"
                />
              </div>
              
              <div>
                <textarea
                  value={editingNote.note_content}
                  onChange={(e) =>
                    setEditingNote({ ...editingNote, note_content: e.target.value })
                  }
                  placeholder="Write your note here..."
                  rows="4"
                  className="w-full p-3 border border-amber-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-300 text-gray-900 placeholder-gray-500"
                />
              </div>
              
              <div className="flex justify-end space-x-2">
              <button
                  type="button"
                onClick={() => setEditingNote(null)}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-md transition-colors"
              >
                Cancel
              </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-orange-200 to-pink-200 hover:from-orange-300 hover:to-pink-300 text-amber-900 rounded-md transition-colors"
                >
                  Update Note
                </button>
            </div>
            </form>
          </div>
        </div>
      )}

      <div className="fixed top-4 right-4">
                  <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-md transition-colors text-sm"
        >
          Logout
                  </button>
                </div>
    </div>
  );
}
