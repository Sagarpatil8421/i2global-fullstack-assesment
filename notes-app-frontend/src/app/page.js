"use client"

import { useEffect } from 'react'
import useNotesStore from '../stores/useNotesStore'
import api from '../services/api'

export default function Home() {
  const { notes, setNotes } = useNotesStore()

  useEffect(() => {
    async function fetchNotes() {
      try {
        const response = await api.get('/notes')
        setNotes(response.data)
      } catch (error) {
        console.error('Error fetching notes:', error)
      }
    }
    fetchNotes()
  }, [setNotes])

  return (
    <div>
      <h1>Notes</h1>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>{note.title}</li>
        ))}
      </ul>
    </div>
  )
}
