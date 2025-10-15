from django.db import models

class Persona(models.Model):
    idpersona = models.BigAutoField(primary_key=True)
    nombres = models.CharField(max_length=150)
    apellidos = models.CharField(max_length=150)
    fechanac = models.DateField(null=True, blank=True)
    email = models.EmailField(max_length=254, null=True, blank=True)
    telefono = models.CharField(max_length=50, null=True, blank=True)
    direccion = models.CharField(max_length=300, null=True, blank=True)
    genero = models.CharField(
        max_length=20,
        choices=[
            ('M', 'Masculino'),
            ('F', 'Femenino'),
            ('X', 'No especificado'),
        ],
        null=True,
        blank=True
    )

    class Meta:
        db_table = 'persona'
        ordering = ['apellidos', 'nombres']

    def __str__(self):
        return f"{self.nombres} {self.apellidos}"