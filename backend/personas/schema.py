import graphene
from graphene_django import DjangoObjectType
from graphene import Mutation, Field, String, Int, Boolean
from graphene.types.datetime import Date
from .models import Persona


# Tipo para GraphQL
class PersonaType(DjangoObjectType):
    class Meta:
        model = Persona
        fields = '__all__'


# Consultas
class Query(graphene.ObjectType):
    personas = graphene.List(
        PersonaType,
        search=String(),
        limit=Int(),
        offset=Int()
    )
    persona = graphene.Field(PersonaType, idpersona=Int(required=True))

    def resolve_personas(root, info, search=None, limit=None, offset=None):
        qs = Persona.objects.all()
        
        if search:
            qs = qs.filter(nombres__icontains=search) | qs.filter(apellidos__icontains=search)
        
        if offset:
            qs = qs[offset:]
        
        if limit:
            qs = qs[:limit]
        
        return qs

    def resolve_persona(root, info, idpersona):
        try:
            return Persona.objects.get(pk=idpersona)
        except Persona.DoesNotExist:
            return None


# Mutaciones
class CreatePersona(Mutation):
    class Arguments:
        nombres = String(required=True)
        apellidos = String(required=True)
        fechanac = Date()
        email = String()
        telefono = String()
        direccion = String()
        genero = String() 

    ok = Boolean()
    message = String()
    persona = Field(PersonaType)

    def mutate(root, info, nombres, apellidos, fechanac=None, email=None, telefono=None, direccion=None, genero=None):
        try:
            persona = Persona(
                nombres=nombres,
                apellidos=apellidos,
                fechanac=fechanac,
                email=email,
                telefono=telefono,
                direccion=direccion,
                genero=genero
            )
            persona.save()
            return CreatePersona(ok=True, message="Persona creada exitosamente", persona=persona)
        except Exception as e:
            return CreatePersona(ok=False, message=str(e), persona=None)


class UpdatePersona(Mutation):
    class Arguments:
        idpersona = Int(required=True)
        nombres = String()
        apellidos = String()
        fechanac = Date()
        email = String()
        telefono = String()
        direccion = String()
        genero = String()

    ok = Boolean()
    message = String()
    persona = Field(PersonaType)

    def mutate(root, info, idpersona, **kwargs):
        try:
            persona = Persona.objects.get(pk=idpersona)
            
            for key, value in kwargs.items():
                if value is not None:
                    setattr(persona, key, value)
            
            persona.save()
            return UpdatePersona(ok=True, message="Persona actualizada", persona=persona)
        except Persona.DoesNotExist:
            return UpdatePersona(ok=False, message="Persona no encontrada", persona=None)
        except Exception as e:
            return UpdatePersona(ok=False, message=str(e), persona=None)


class DeletePersona(Mutation):
    class Arguments:
        idpersona = Int(required=True)

    ok = Boolean()
    message = String()

    def mutate(root, info, idpersona):
        try:
            persona = Persona.objects.get(pk=idpersona)
            persona.delete()
            return DeletePersona(ok=True, message="Persona eliminada")
        except Persona.DoesNotExist:
            return DeletePersona(ok=False, message="Persona no encontrada")
        except Exception as e:
            return DeletePersona(ok=False, message=str(e))


# Registro de mutaciones
class Mutation(graphene.ObjectType):
    create_persona = CreatePersona.Field()
    update_persona = UpdatePersona.Field()
    delete_persona = DeletePersona.Field()


# Esquema final
schema = graphene.Schema(query=Query, mutation=Mutation)