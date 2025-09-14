from django.shortcuts import render

from rest_framework import generics
from .models import Note
from .serializers import NoteSerializer

class CreateNoteView(generics.CreateAPIView):
    queryset = Note.objects.all()
    serializer_class = NoteSerializer

class ListNotesView(generics.ListAPIView):
    queryset = Note.objects.all()
    serializer_class = NoteSerializer

class UpdateNoteView(generics.UpdateAPIView):
    queryset = Note.objects.all()
    serializer_class = NoteSerializer
    lookup_field = 'note_id'

class DeleteNoteView(generics.DestroyAPIView):
    queryset = Note.objects.all()
    serializer_class = NoteSerializer
    lookup_field = 'note_id'