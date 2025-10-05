import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';

// ------------------------------------------------------------------
// INTERFACES ADAPTADAS
// ------------------------------------------------------------------

interface Customer {
  document: string;
  firstname: string;
  lastname: string;
  address: string;
  phone: string;
  email: string;
}

interface Order {
  customerID: string;
  orderID: string;
  status: string;
  orderDate?: string; 
}

interface CreateOrderPayload {
  customerID: string;
  orderID: string;
  status: string;
}

interface UpdateStatusPayload {
  orderID: string;
  status: string;
}

interface FindCustomerResponse {
  message: string;
  success: boolean;
  data?: Customer;
  error?: string;
}

interface OrderMicroserviceResponse {
  orderCreated?: boolean;
  orderStatusUpdated?: boolean;
  error?: string;
  message?: string;
}

// ------------------------------------------------------------------
// COMPONENTE PRINCIPAL
// ------------------------------------------------------------------

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './ordermgmt.component.html',
  styleUrls: ['./ordermgmt.component.css']
})
export class OrderComponent implements OnInit {
  private apiUrl = 'http://localhost:8080/ORDER-MICROSERVICE/order'; 
  private customerApiUrl = 'http://localhost:8080/USERMGMTMICROSERVICE';
  
  // Control de vistas
  activeSection: string = 'create';
  activeSidebarSection: 'customers' | 'orders' | 'logout' = 'orders';

  // MODELOS DE FORMULARIO
  newOrder: CreateOrderPayload = {
    customerID: '',
    orderID: '',
    status: ''
  };

  updateStatus: UpdateStatusPayload = {
    orderID: '',
    status: ''
  };
  
  searchCustomerID = '';
  foundOrders: Order[] = [];
  
  message = '';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.activeSidebarSection = 'orders';
  }

  // ------------------------------------------------------------------
  // NAVEGACIÓN Y VISTAS
  // ------------------------------------------------------------------

  goToSection(section: 'customers' | 'orders' | 'logout') {
    this.activeSidebarSection = section;
    if (section === 'customers') {
      this.router.navigate(['/customer']);
    } else if (section === 'orders') {
      this.router.navigate(['/order']);
    } else {
      this.router.navigate(['/login']);
    }
  }

  setActiveSection(section: string) {
    this.activeSection = section;
    this.message = '';
    this.foundOrders = [];
    this.resetForms();
  }
  
  resetForms() {
    this.newOrder = { customerID: '', orderID: '', status: '' };
    this.updateStatus = { orderID: '', status: '' };
    this.searchCustomerID = '';
    this.foundOrders = [];
  }

  // ------------------------------------------------------------------
  // CREACIÓN DE ORDEN
  // ------------------------------------------------------------------

  createOrder() {
    this.message = 'Registrando orden...';
    
    if (!this.newOrder.customerID || !this.newOrder.orderID) {
      this.message = '⚠️ Todos los campos son obligatorios para crear una orden.';
      return;
    }

    const payload: CreateOrderPayload = {
      customerID: this.newOrder.customerID,
      orderID: this.newOrder.orderID,
      status: this.newOrder.status
    };
    console.log('Payload enviado al backend:', payload);
    this.http.post<OrderMicroserviceResponse>(`${this.apiUrl}/createorder`, payload).subscribe({
      next: (res) => {
        console.log('Respuesta exitosa del backend:', res);
        if (res.orderCreated) {
          this.message = `✅ Orden ${this.newOrder.orderID} registrada exitosamente`;
          this.resetForms();
        } else {
          this.message = `❌ ${res.error || 'No fue posible crear la orden.'}`;
        }
      },
      error: (err: HttpErrorResponse) => {
        console.log('Error completo:', err);
        console.log('err.error:', err.error);
        
        // El backend devuelve el mensaje en err.error.message
        if (err.error?.error) {
          this.message = `❌ ${err.error.error}`;
        } else if (err.status === 0) {
          this.message = '❌ Error de red: El microservicio no está disponible.';
        } else {
          this.message = `❌ Error al registrar orden. Código: ${err.status}`;
        }
      }
    });
  }

  // ------------------------------------------------------------------
  // ACTUALIZACIÓN DE ESTADO
  // ------------------------------------------------------------------
  
  updateOrderStatus() {
    this.message = 'Actualizando estado de la orden...';

    if (!this.updateStatus.orderID || !this.updateStatus.status) {
      this.message = '⚠️ El ID de la Orden y el Estado son obligatorios para actualizar.';
      return;
    }

    const payload: UpdateStatusPayload = {
      orderID: this.updateStatus.orderID,
      status: this.updateStatus.status
    };

    this.http.put<OrderMicroserviceResponse>(`${this.apiUrl}/updateorderstatus`, payload).subscribe({
      next: (res) => {
        console.log('Respuesta del backend (updateOrderStatus):', res);
        if (res.orderStatusUpdated) {
          this.message = `✅ Estado de la orden ${this.updateStatus.orderID} actualizado a ${this.updateStatus.status}`;
          this.resetForms();
        } else {
          this.message = `❌ ${res.error || 'No fue posible actualizar el estado de la orden.'}`;
        }
      },
      error: (err: HttpErrorResponse) => {
        console.log('Error completo (updateOrderStatus):', err);
        console.log('err.error:', err.error);
        
        if (err.error?.error) {
          this.message = `❌ ${err.error.error}`;
        } else if (err.status === 0) {
          this.message = '❌ Error de red: El microservicio no está disponible.';
        } else {
          this.message = `❌ Error al actualizar estado. Código: ${err.status}`;
        }
      }
    });
  }

  // ------------------------------------------------------------------
  // BÚSQUEDA DE ÓRDENES
  // ------------------------------------------------------------------

  findOrdersByCustomerId() {
    this.getOrdersByCustomer();
  }

  private async checkCustomerExists(customerID: string): Promise<void> {
    return new Promise(async (resolve, reject) => {
      this.message = 'Verificando cliente...';
      try {
        const customerUrl = `${this.customerApiUrl}/findcustomerbyid/${customerID}`;
        const customerRes = await this.http.get<FindCustomerResponse>(customerUrl).toPromise();

        if (customerRes?.success && customerRes.data) {
          resolve();
        } else {
          reject({ message: `❌ ${customerRes?.error}`});
        }
      } catch (err: any) {
        if (err.error) {
          reject({ message: `❌ ${err.error.message}` });
        } else {
          this.handleError(err, 'verificar cliente');
          reject({ message: '❌ Ha ocurrido un error.' });
        }
      }
    });
  }

  async getOrdersByCustomer() {
    const customerID = this.searchCustomerID.trim();
    if (!customerID) {
      this.message = '⚠️ Por favor ingresa el ID del cliente.';
      return;
    }

    this.foundOrders = [];
    this.message = 'Buscando órdenes...';

    try {
      await this.checkCustomerExists(customerID);
      this.message = 'Cliente verificado. Buscando órdenes...';
      
      const findUrl = `${this.apiUrl}/findorderbycustomerid/${customerID}`;

      this.http.get<Order[]>(findUrl).subscribe({
        next: (res) => {
          if (Array.isArray(res) && res.length > 0) {
            this.foundOrders = res;
            this.message = `✅ Se encontraron ${res.length} órdenes para el cliente ${customerID}`;
          } else {
            this.foundOrders = []; 
            this.message = 'ℹ️ El cliente no tiene órdenes registradas';
          }
        },
        error: (err: HttpErrorResponse) => {
          this.handleError(err, 'obtener órdenes del cliente');
        }
      });
      
    } catch (error: any) {
      this.message = error.message;
    }
  }

  // ------------------------------------------------------------------
  // MANEJO DE ERRORES
  // ------------------------------------------------------------------

  handleError(err: HttpErrorResponse, action: string) {
    let errorMessage = `Error al ${action}. `;
    
    if (err.error && typeof err.error === 'object' && 'message' in err.error) {
      errorMessage += err.error.message;
    } else if (err.status === 0) {
      errorMessage += 'Error de red: El microservicio no está disponible (Conexión rechazada).';
    } else {
      errorMessage += `Error ${err.status}: ${err.statusText}`;
    }
    this.message = `❌ ${errorMessage}`;
    console.error(`Error en la acción de ${action}:`, err);
  }
}