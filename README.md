# Notes App

A simple notes-taking application built with Next.js and Django. Users can create, edit, and delete their personal notes with a clean interface.

## Setup

### Backend
```bash
cd notes-app-backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend
```bash
cd notes-app-frontend
npm install
npm run dev
```

The app will be available at http://localhost:3000

## Tech Stack

**Frontend:**
- Next.js
- Zustand for state management
- Axios for API calls
- Tailwind CSS for styling

**Backend:**
- Django
- SQLite database
- Django REST Framework

## Features

- User registration and login
- Create, edit, and delete notes
- Responsive design
- Clean card-based layout

## API Endpoints

- `POST /api/users/signup/` - User registration
- `POST /api/users/login/` - User login
- `POST /api/notes/create/` - Create note
- `GET /api/notes/list/?user_id={id}` - List user notes
- `PUT /api/notes/update/{note_id}/` - Update note
- `DELETE /api/notes/delete/{note_id}/` - Delete note

## Project Structure

```
notes-app-frontend/
├── src/app/
├── src/components/
├── src/stores/
└── src/services/

notes-app-backend/
├── backend/
├── notes/
├── users/
└── manage.py
```
