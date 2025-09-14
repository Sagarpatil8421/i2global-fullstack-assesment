"use client";

import { useState } from "react";
import useNotesStore from "@/stores/useNotesStore";

export default function AddNoteForm() {
  const { addNote } = useNotesStore();
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    note_title: "",
    note_content: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addNote(formData);
    setFormData({ note_title: "", note_content: "" });
    setIsOpen(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="mb-6">
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-orange-300 hover:bg-orange-400 text-white rounded-md shadow-sm transition-colors"
      >
        Add Notes
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-[#fdf9ec] p-6 rounded-lg shadow-xl w-[500px] relative">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
            
            <h2 className="text-xl font-semibold text-amber-900 mb-4">
              Add Notes
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="text"
                  name="note_title"
                  value={formData.note_title}
                  onChange={handleChange}
                  placeholder="Title"
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-orange-300 focus:text-black"
                  required
                />
              </div>
              
              <div>
                <textarea
                  name="note_content"
                  value={formData.note_content}
                  onChange={handleChange}
                  placeholder="Note content..."
                  rows="4"
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-orange-300"
                  required
                />
              </div>
              
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-md transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-md transition-colors"
                >
                  Add
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}