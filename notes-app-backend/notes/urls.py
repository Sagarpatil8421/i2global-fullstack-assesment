from django.urls import path
from .views import CreateNoteView, ListNotesView, UpdateNoteView, DeleteNoteView

urlpatterns = [
    path('create/', CreateNoteView.as_view(), name='create-note'),
    path('list/', ListNotesView.as_view(), name='list-notes'),
    path('update/<uuid:note_id>/', UpdateNoteView.as_view(), name='update-note'),
    path('delete/<uuid:note_id>/', DeleteNoteView.as_view(), name='delete-note'),
]
