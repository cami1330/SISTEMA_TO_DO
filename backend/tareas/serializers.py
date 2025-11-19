from rest_framework import serializers
from .models import Tarea, Asignacion, Notificacion
from django.conf import settings
from usuarios.serializers import RegistroSerializer  # opcional, si quieres anidar usuario

class TareaSerializer(serializers.ModelSerializer):
    creado_por = serializers.ReadOnlyField(source='creado_por.email')  # muestra email del creador

    class Meta:
        model = Tarea
        fields = ['id', 'titulo', 'descripcion', 'categoria', 'estado', 'fecha_creacion', 'fecha_entrega', 'creado_por']


class CrearTareaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Tarea
        fields = ['titulo', 'descripcion', 'categoria', 'fecha_entrega']  # no permitimos crear estado ni creado_por desde frontend
class AsignacionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Asignacion
        fields = ['id', 'tarea', 'usuario', 'fecha_asignacion']
