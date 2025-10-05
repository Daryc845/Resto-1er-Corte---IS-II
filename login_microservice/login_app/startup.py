import requests
import json
import time

EUREKA_SERVER = 'http://localhost:8761/eureka/v2/apps/'
SERVICE_NAME = 'LoginMicroservice' # ESTE es el identificador para Eureka y el Gateway
HOST_IP = '127.0.0.1'
PORT = 8000
HEARTBEAT_INTERVAL = 30

def register_with_eureka():
    registration_data = {
        "instance": {
            "instanceId": f"{SERVICE_NAME}-{HOST_IP}-{PORT}",
            "hostName": HOST_IP,
            "app": SERVICE_NAME,
            "ipAddr": HOST_IP,
            "status": "UP",
            "port": {"$": PORT, "@enabled": "true"},
            "homePageUrl": f"http://{HOST_IP}:{PORT}/",
            "healthCheckUrl": f"http://{HOST_IP}:{PORT}/health",
            "dataCenterInfo": {
                "@class": "com.netflix.appinfo.InstanceInfo$DefaultDataCenterInfo",
                "name": "MyOwn"
            }
        }
    }
    
    headers = {'Content-Type': 'application/json'}
    
    try:
        url = EUREKA_SERVER + SERVICE_NAME
        response = requests.post(url, data=json.dumps(registration_data), headers=headers)
        
        if response.status_code == 204:
            print(f"✅ Microservicio '{SERVICE_NAME}' registrado exitosamente en Eureka.")
        else:
            print(f"❌ Error al registrar en Eureka. Código: {response.status_code}")
            print(response.text)
            
    except requests.exceptions.RequestException as e:
        print(f"❌ No se pudo conectar a Eureka: {e}")

def send_heartbeat():
    """Envía un latido (PUT request) a Eureka para mantener el servicio UP."""
    try:
        url = f"{EUREKA_SERVER}{SERVICE_NAME}/{SERVICE_NAME}-{HOST_IP}-{PORT}"
        response = requests.put(url)
        
        if response.status_code == 200:
            print(f"❤️ Latido enviado. Servicio '{SERVICE_NAME}' en UP.")
        else:
            print(f"⚠️ Error al enviar latido. Código: {response.status_code}")
            # Si falla el latido, intenta registrar de nuevo
            register_with_eureka() 
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Error de conexión al enviar latido: {e}")
        # Si la conexión falla, esperar e intentar reconectar
        time.sleep(HEARTBEAT_INTERVAL)

def run_eureka_client():
    """Ejecuta el registro inicial y luego el bucle de latidos."""
    # 1. Registro inicial
    register_with_eureka()
    
    # 2. Bucle de latidos
    while True:
        send_heartbeat()
        time.sleep(HEARTBEAT_INTERVAL)
register_with_eureka()
# Ejecutar el registro al iniciar
# Nota: En un entorno de producción, esto debería ejecutarse en un proceso separado o usar una señal de Django.
# Para el reto, basta con llamarla al inicio.
# register_with_eureka()