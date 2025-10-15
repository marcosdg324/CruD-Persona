from django.contrib import admin
from .models import Persona

@admin.register(Persona)
class PersonaAdmin(admin.ModelAdmin):
    list_display = ('idpersona', 'nombres', 'apellidos', 'fechanac', 'email', 'genero')
    search_fields = ('nombres', 'apellidos', 'email')
    list_filter = ('genero', 'fechanac')