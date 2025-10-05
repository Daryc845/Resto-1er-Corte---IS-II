declare module "eureka-js-client" {
  export interface EurekaClientOptions {
    instance: any;
    eureka: any;
  }

  export class Eureka {
    constructor(config: EurekaClientOptions);
    start(callback?: (err?: Error) => void): void;
    stop(callback?: () => void): void;
  }
}
