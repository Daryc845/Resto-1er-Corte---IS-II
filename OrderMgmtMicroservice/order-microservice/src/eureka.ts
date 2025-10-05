import { Eureka } from "eureka-js-client";

// Configurar el cliente
export const eurekaClient = new Eureka({
  instance: {
    app: "order-microservice",      // nombre del microservicio
    instanceId: "order-microservice", // identificador único
    hostName: "localhost",
    ipAddr: "127.0.0.1",
    statusPageUrl: "http://localhost:3002",
    port: {
      "$": 3002,
      "@enabled": true,
    },
    vipAddress: "order-microservice",
    dataCenterInfo: {
      "@class": "com.netflix.appinfo.InstanceInfo$DefaultDataCenterInfo",
      name: "MyOwn",
    },
  },
  eureka: {
    host: "localhost",   // Dirección del Eureka Server
    port: 8761,          // Puerto donde corre Eureka
    servicePath: "/eureka/apps/"
  },
});
