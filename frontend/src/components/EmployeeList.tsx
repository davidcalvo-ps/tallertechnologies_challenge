import { Employee } from '../types/Employee'

interface EmployeeListProps {
  employees: Employee[]
  loading: boolean
  onEdit: (employee: Employee) => void
  onDelete: (id: number) => void
}

function EmployeeList({ employees, loading, onEdit, onDelete }: EmployeeListProps) {
  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading employees...</p>
      </div>
    )
  }

  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">👥</div>
        <h2>No employees registered</h2>
        <p>Start by adding a new employee to your system.</p>
      </div>
    )
  }

  return (
    <div className="employee-list">
      <h2>Employee List ({employees.length})</h2>
      <div className="table-container">
        <table className="employee-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Position</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>{employee.firstName}</td>
                <td>{employee.lastName}</td>
                <td>{employee.email}</td>
                <td>
                  <span className="badge">{employee.position}</span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button
                      onClick={() => onEdit(employee)}
                      className="btn btn-sm btn-secondary"
                      title="Edit employee"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => onDelete(employee.id)}
                      className="btn btn-sm btn-danger"
                      title="Delete employee"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default EmployeeList

