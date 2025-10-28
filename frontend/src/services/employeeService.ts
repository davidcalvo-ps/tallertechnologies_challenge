import { Employee } from '../types/Employee'

const API_BASE_URL = 'http://localhost:5000/api'
const AUTH_TOKEN = 'Bearer my-secure-token-12345'

class EmployeeService {
  private async fetchWithAuth(url: string, options: RequestInit = {}) {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': AUTH_TOKEN,
        ...options.headers,
      },
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'An error occurred' }))
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`)
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return null
    }

    return response.json()
  }

  async getAllEmployees(): Promise<Employee[]> {
    return this.fetchWithAuth(`${API_BASE_URL}/employees`)
  }

  async getEmployeeById(id: number): Promise<Employee> {
    return this.fetchWithAuth(`${API_BASE_URL}/employees/${id}`)
  }

  async createEmployee(employee: Omit<Employee, 'id'>): Promise<Employee> {
    return this.fetchWithAuth(`${API_BASE_URL}/employees`, {
      method: 'POST',
      body: JSON.stringify(employee),
    })
  }

  async updateEmployee(id: number, employee: Employee): Promise<void> {
    return this.fetchWithAuth(`${API_BASE_URL}/employees/${id}`, {
      method: 'PUT',
      body: JSON.stringify(employee),
    })
  }

  async deleteEmployee(id: number): Promise<void> {
    return this.fetchWithAuth(`${API_BASE_URL}/employees/${id}`, {
      method: 'DELETE',
    })
  }
}

export const employeeService = new EmployeeService()

