from rest_framework import generics, permissions, status
from rest_framework.views import APIView
from rest_framework.response import Response
from django.contrib.auth import get_user_model

from .models import Tarea, Asignacion
from .serializers import (
    TareaSerializer,
    CrearTareaSerializer,
    AsignacionSerializer
)

User = get_user_model()


# LISTAR & CREAR
class TareaListCreateView(generics.ListCreateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = TareaSerializer

    def get_queryset(self):
        return Tarea.objects.filter(creado_por=self.request.user).order_by("-fecha_creacion")

    def get_serializer_class(self):
        if self.request.method == "POST":
            return CrearTareaSerializer
        return TareaSerializer

    def perform_create(self, serializer):
        serializer.save(creado_por=self.request.user)


# DETALLE / EDITAR / ELIMINAR
class TareaDetailView(generics.RetrieveUpdateDestroyAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = TareaSerializer

    def get_queryset(self):
        return Tarea.objects.filter(creado_por=self.request.user)


# COMPLETAR TAREA
class CompletarTareaView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def patch(self, request, pk):
        try:
            tarea = Tarea.objects.get(pk=pk, creado_por=request.user)
            tarea.estado = "completada"
            tarea.save()
            return Response({"message": "Tarea completada"})
        except Tarea.DoesNotExist:
            return Response({"error": "Tarea no encontrada"}, status=404)


# ASIGNAR TAREA
class AsignarTareaView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def patch(self, request, pk):
        usuario_id = request.data.get("asignado")  # ID del usuario

        if not usuario_id:
            return Response({"error": "Debes enviar el ID del usuario"}, status=400)

        # Buscar la tarea del usuario autenticado
        try:
            tarea = Tarea.objects.get(pk=pk, creado_por=request.user)
        except Tarea.DoesNotExist:
            return Response({"error": "Tarea no encontrada"}, status=404)

        # Buscar el usuario por ID
        try:
            compañero = User.objects.get(id=usuario_id)
        except User.DoesNotExist:
            return Response({"error": "El usuario no existe"}, status=404)

        # Crear la asignación si no existe
        asignacion, created = Asignacion.objects.get_or_create(
            tarea=tarea,
            usuario=compañero
        )

        return Response({
            "message": "Tarea asignada correctamente",
            "asignacion": AsignacionSerializer(asignacion).data
        }, status=200)

