# login_microservice/views.py
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator

# Importar los Service y DTOs
from .services import UserService
from .dtos import UserCredentialsDTO, UserCreationResponseDTO, AuthResponseDTO

@method_decorator(csrf_exempt, name='dispatch')
class UserRegistrationView(APIView):
    """
    Controller para el registro de usuarios.
    """
    def post(self, request):
        # 1. Usar el DTO de Solicitud (Input DTO) para validar
        request_dto = UserCredentialsDTO(data=request.data)
        
        if not request_dto.is_valid():
            # Si la validación falla (ej. campos faltantes), devuelve el error del DTO
            return Response(request_dto.errors, status=status.HTTP_400_BAD_REQUEST)
        
        # 2. Llamar al Service con los datos validados
        service_result = UserService.create_user(request_dto.validated_data)
        
        # 3. Usar el DTO de Respuesta (Output DTO) para formatear
        response_dto = UserCreationResponseDTO(service_result)
        
        # Determinar el código de estado (201 si fue creado, 409 si ya existe)
        http_status = status.HTTP_201_CREATED if service_result.get("userCreated") else status.HTTP_409_CONFLICT
        
        # 4. Devolver la respuesta formateada por el DTO
        return Response(response_dto.data, status=http_status)


@method_decorator(csrf_exempt, name='dispatch')
class UserAuthView(APIView):
    """
    Controller para la autenticación de usuarios.
    """
    def post(self, request):
        # 1. Usar el DTO de Solicitud (Input DTO) para validar
        request_dto = UserCredentialsDTO(data=request.data)
        
        if not request_dto.is_valid():
            return Response(request_dto.errors, status=status.HTTP_400_BAD_REQUEST)

        # 2. Llamar al Service con los datos validados
        service_result = UserService.authenticate_user(request_dto.validated_data)
        
        # 3. Usar el DTO de Respuesta (Output DTO) para formatear
        response_dto = AuthResponseDTO(service_result)
        
        # Determinar el código de estado (200 si es exitoso, 401 si falla)
        http_status = status.HTTP_200_OK if service_result.get("userCreated") else status.HTTP_401_UNAUTHORIZED
        
        # 4. Devolver la respuesta formateada por el DTO
        return Response(response_dto.data, status=http_status)