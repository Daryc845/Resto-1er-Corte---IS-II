from .models import Users
from django.core.exceptions import ObjectDoesNotExist

class UserService:
    
    # ----------------------------------------------------
    # La responsabilidad del Service es tomar el DTO (los datos ya validados)
    # y realizar la lógica de negocio, incluyendo la conversión a Modelo.
    # ----------------------------------------------------
    
    @staticmethod
    def create_user(data: dict) -> dict:
        """
        Registra un nuevo usuario.
        :param data: Datos ya validados del UserCredentialsDTO.
        :return: Un diccionario con el resultado para el ResponseDTO.
        """
        userid = data.get("userid")
        password = data.get("password")
        
        # 1. Lógica: Verificar existencia (Persistencia)
        if Users.objects.filter(userid=userid).exists():
            # Devuelve un diccionario que mapea al UserCreationResponseDTO
            return {"userCreated": False, "message": "El usuario ya existe"}

        # 2. Lógica: Crear usuario y persistir (Conversión DTO a Modelo)
        # ⚠️ En producción, la contraseña debe ser hasheada aquí
        Users.objects.create(userid=userid, password=password)
        
        # Devuelve un diccionario que mapea al UserCreationResponseDTO
        return {"userCreated": True, "message": "Usuario registrado exitosamente"}

    @staticmethod
    def authenticate_user(data: dict) -> dict:
        """
        Autentica un usuario.
        :param data: Datos ya validados del UserCredentialsDTO.
        :return: Un diccionario con el resultado para el ResponseDTO.
        """
        userid = data.get("userid")
        password = data.get("password")
        
        # Lógica: Buscar usuario (Persistencia)
        # ⚠️ Debe usarse un método de verificación de hash en producción
        user = Users.objects.filter(userid=userid, password=password).first()
        
        if user:
            # Devuelve un diccionario que mapea al AuthResponseDTO
            return {"userCreated": True, "message": "Autenticación exitosa"}
        else:
            # Devuelve un diccionario que mapea al AuthResponseDTO
            return {"userCreated": False, "message": "Credenciales inválidas, el usuario o la contraseña son incorrectos."}