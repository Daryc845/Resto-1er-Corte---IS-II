// src/app/interfaces/customer.interface.ts

export interface Customer {
  document: string;
  firstname: string;
  lastname: string;
  address: string;
  phone: string;
  email: string;
}

export interface CreateCustomerResponse {
  message: string;
  success: boolean;
}

export interface FindCustomerResponse {
  message: string;
  customerFound: boolean;
  customer?: Customer;
}