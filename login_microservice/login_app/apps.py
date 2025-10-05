from django.apps import AppConfig


class LoginAppConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'login_app'
    
    def ready(self):
        # Importar aquí para evitar problemas de importación circular
        from . import startup
        startup.register_with_eureka()
