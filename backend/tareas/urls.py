from django.urls import path
from .views import TareaListCreateView, TareaDetailView

from .views import (
    TareaListCreateView,
    TareaDetailView,
    CompletarTareaView,
    AsignarTareaView,
)

urlpatterns = [
    path('', TareaListCreateView.as_view(), name='tarea-list-create'),
    path('<int:pk>/', TareaDetailView.as_view(), name='tarea-detail'),
    path('<int:pk>/completar/', CompletarTareaView.as_view(), name='tarea-completar'),
    path('<int:pk>/asignar/', AsignarTareaView.as_view(), name='tarea-asignar'),
]