import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router'; // Necesario para la navegación

// Definiciones de interfaces (normalmente en un archivo customer.interface.ts aparte)
// Se incluyen aquí para que el archivo sea autocontenido y ejecutable.
interface Customer {
  document: string;
  firstname: string;
  lastname: string;
  address: string;
  phone: string;
  email: string;
}

interface CreateCustomerResponse {
  message: string;
  success: boolean;
}

interface FindCustomerResponse {
  message: string;
  customerFound: boolean;
  customer?: Customer & { id?: string }; // Añadimos 'id' para mostrarlo en la búsqueda
}


@Component({
  selector: 'app-customer',
  standalone: true,
  // Asegúrate de que los imports sean correctos
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './customermgmt.component.html',
  styleUrls: ['./customermgmt.component.css']
})
export class CustomerComponent {
  // Configuración de la URL base del microservicio
  private apiUrl = 'http://localhost:8080/USERMGMTMICROSERVICE'; 

  // Modelo para crear/actualizar
  newCustomer: Customer = {
    document: '',
    firstname: '',
    lastname: '',
    address: '',
    phone: '',
    email: ''
  };

  // Modelos para buscar
  customerId = '';
  foundCustomer: Customer | null = null;

  // Mensaje de respuesta
  message = '';

  // Control de vistas: 'create' o 'search'
  activeView: 'create' | 'search' = 'create';
  
  // PROPIEDAD AÑADIDA/CONFIRMADA: Control de la sección activa en el sidebar
  activeSidebarSection: 'customers' | 'orders' | 'logout' = 'customers'; 

  // Inyectamos HttpClient y Router
  constructor(private http: HttpClient, private router: Router) { 
    // Al ser el componente de cliente, por defecto Customers debe estar activo
    this.activeSidebarSection = 'customers';
  }

  // MÉTODO AÑADIDO/MODIFICADO PARA REDIRECCIÓN
  goToSection(section: 'customers' | 'orders' | 'logout') {
    this.activeSidebarSection = section;
    if (section === 'customers') {
      this.router.navigate(['/customer']);
    }else if( section === 'orders'){
      this.router.navigate(['/order']);
    }else {
        this.router.navigate(['/login']);
    }
  }

  // ------------------------------------------------------------------
  // RESTO DE MÉTODOS MANTENIDOS SIN CAMBIOS ESTRUCTURALES
  // ------------------------------------------------------------------
  
  /**
   * Cambia entre las vistas internas: 'create' y 'search'.
   */
  switchView(view: 'create' | 'search') {
    this.activeView = view;
    this.message = '';
    this.foundCustomer = null;
    if (view === 'create') {
      this.resetForm();
    }
  }
  
  /**
   * Limpia el formulario.
   */
  resetForm() {
    this.newCustomer = {
      document: '',
      firstname: '',
      lastname: '',
      address: '',
      phone: '',
      email: ''
    };
    this.customerId = '';
  }

  /**
   * Envía los datos del nuevo cliente al microservicio.
   */
  createCustomer() {
    this.message = 'Registrando cliente...';
    
    // Simulación del payload (ajustar si es necesario)
    const payload = this.newCustomer;

    if (!this.newCustomer.document || !this.newCustomer.firstname || !this.newCustomer.lastname || !this.newCustomer.phone || !this.newCustomer.email) {
        this.message = '⚠️ Todos los campos son obligatorios para registrar un cliente.';
        return;
    }

    this.http.post<CreateCustomerResponse>(`${this.apiUrl}/createcustomer`, payload).subscribe({
      next: (res) => {
        if (res.success) {
          this.message = '✅ Cliente registrado exitosamente';
          this.resetForm();
        } else {
          this.message = `❌ ${res.message || 'No fue posible crear el cliente.'}`;
        }
      },
      error: (err: HttpErrorResponse) => {
        this.handleError(err, 'registrar cliente');
      }
    });
  }
  
  /**
   * Busca un cliente por el ID (o documento) proporcionado.
   */
  findCustomerById() {
    const idToSearch = this.customerId.trim();
    if (!idToSearch) {
      this.message = '⚠️ Por favor ingresa el documento del cliente.';
      return;
    }

    this.message = 'Buscando cliente...';
    this.foundCustomer = null;

    this.http.get<any>(
      `${this.apiUrl}/findcustomerbyid/${idToSearch}`,
      { headers: { 'Content-Type': 'application/json' } }
    ).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.foundCustomer = res.data;
          this.message = `✅ Cliente encontrado: ${res.data.firstname} ${res.data.lastname}`;
        } else {
          this.message = `❌ ${res.message || 'Cliente no encontrado.'}`;
        }
      },
      error: (err: HttpErrorResponse) => {
        this.handleError(err, 'buscar cliente');
      }
    });
  }


  /**
   * Manejador centralizado de errores HTTP.
   */
  handleError(err: HttpErrorResponse, action: string) {
    let errorMessage = ``;
    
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