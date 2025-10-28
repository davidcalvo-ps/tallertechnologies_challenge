import { useState, useEffect, useCallback } from 'react'
import { Employee } from './types/Employee'
import { employeeService } from './services/employeeService'
import EmployeeList from './components/EmployeeList'
import EmployeeForm from './components/EmployeeForm'
import './App.css'

function App() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)

  const loadEmployees = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await employeeService.getAllEmployees()
      setEmployees(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error loading employees')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadEmployees()
  }, [loadEmployees])

  const handleCreateOrUpdate = async (employee: Omit<Employee, 'id'> | Employee) => {
    setError(null)
    try {
      if (editingEmployee) {
        await employeeService.updateEmployee(editingEmployee.id, employee as Employee)
      } else {
        await employeeService.createEmployee(employee as Omit<Employee, 'id'>)
      }
      await loadEmployees()
      setEditingEmployee(null)
      setShowForm(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error saving employee')
      throw err
    }
  }

  const handleEdit = (employee: Employee) => {
    setEditingEmployee(employee)
    setShowForm(true)
  }

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) {
      return
    }

    setError(null)
    try {
      await employeeService.deleteEmployee(id)
      await loadEmployees()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error deleting employee')
    }
  }

  const handleCancel = () => {
    setEditingEmployee(null)
    setShowForm(false)
  }

  const handleAddNew = () => {
    setEditingEmployee(null)
    setShowForm(true)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Employee Management System</h1>
        <p className="subtitle">Manage your organization's employee records</p>
      </header>

      <main className="app-main">
        {error && (
          <div className="alert alert-error">
            <span>❌</span>
            <span>{error}</span>
          </div>
        )}

        {!showForm && (
          <div className="action-bar">
            <button onClick={handleAddNew} className="btn btn-primary">
              ➕ Add New Employee
            </button>
          </div>
        )}

        {showForm ? (
          <div className="form-container">
            <EmployeeForm
              employee={editingEmployee}
              onSubmit={handleCreateOrUpdate}
              onCancel={handleCancel}
            />
          </div>
        ) : (
          <EmployeeList
            employees={employees}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>
    </div>
  )
}

export default App

