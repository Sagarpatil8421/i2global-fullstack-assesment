from django.shortcuts import render

from rest_framework import generics
from .models import Note
from .serializers import NoteSerializer

class CreateNoteView(generics.CreateAPIView):
    queryset = Note.objects.all()
    serializer_class = NoteSerializer

class ListNotesView(generics.ListAPIView):
    serializer_class = NoteSerializer

    def get_queryset(self):
        user_id = self.request.query_params.get("user_id")
        if user_id:
            return Note.objects.filter(user=user_id)
        return Note.objects.none()

class UpdateNoteView(generics.UpdateAPIView):
    queryset = Note.objects.all()
    serializer_class = NoteSerializer
    lookup_field = 'note_id'

class DeleteNoteView(generics.DestroyAPIView):
    queryset = Note.objects.all()
    serializer_class = NoteSerializer
    lookup_field = 'note_id'