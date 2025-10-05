from rest_framework import serializers

# 1. DTO de Solicitud (Input DTO)
class UserCredentialsDTO(serializers.Serializer):
    """
    Define el formato de datos para la entrada (Login y Registro).
    Asegura que solo 'userid' y 'password' sean aceptados.
    """
    userid = serializers.CharField(max_length=50)
    password = serializers.CharField(max_length=50, write_only=True) # write_only previene que se muestre en la respuesta

# 2. DTO de Respuesta (Output DTO)
class UserCreationResponseDTO(serializers.Serializer):
    """
    Define el formato de la respuesta para el endpoint de registro.
    """
    userCreated = serializers.BooleanField()
    message = serializers.CharField(required=False, allow_null=True)

class AuthResponseDTO(serializers.Serializer):
    """
    Define el formato de la respuesta para el endpoint de autenticación.
    """
    userCreated = serializers.BooleanField()
    message = serializers.CharField(required=False, allow_null=True)