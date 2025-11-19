from django.db import models
from django.conf import settings

class Tarea(models.Model):
    CATEGORIAS = [
        ('trabajo', 'Trabajo'),
        ('estudio', 'Estudio'),
        ('personal', 'Personal'),
    ]
    ESTADOS = [
        ('pendiente', 'Pendiente'),
        ('en_proceso', 'En proceso'),
        ('completada', 'Completada'),
    ]

    titulo = models.CharField(max_length=200)
    descripcion = models.TextField(blank=True, null=True)
    categoria = models.CharField(max_length=50, choices=CATEGORIAS, default='personal')
    estado = models.CharField(max_length=20, choices=ESTADOS, default='pendiente')
    fecha_creacion = models.DateTimeField(auto_now_add=True)
    fecha_entrega = models.DateField(blank=True, null=True)

    # usa AUTH_USER_MODEL para soportar tu Usuario personalizado
    creado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        related_name='tareas_creadas',
        on_delete=models.SET_NULL,
        null=True,
        blank=True
    )

    def __str__(self):
        return f"{self.titulo} ({self.estado})"


class Asignacion(models.Model):
    tarea = models.ForeignKey(Tarea, related_name='asignaciones', on_delete=models.CASCADE)
    usuario = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='asignaciones', on_delete=models.CASCADE)
    fecha_asignacion = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('tarea', 'usuario')


class Notificacion(models.Model):
    usuario = models.ForeignKey(settings.AUTH_USER_MODEL, related_name='notificaciones', on_delete=models.CASCADE)
    tarea = models.ForeignKey(Tarea, related_name='notificaciones', on_delete=models.CASCADE)
    mensaje = models.TextField()
    fecha_notificacion = models.DateTimeField(auto_now_add=True)
    leido = models.BooleanField(default=False)
