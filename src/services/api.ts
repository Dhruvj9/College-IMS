const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  private getAuthHeaders() {
    const token = localStorage.getItem('imsToken');
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    };
  }

  async login(email: string, password: string) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    if (!response.ok) {
      throw new Error('Invalid credentials');
    }
    
    return response.json();
  }

  async logout() {
    await fetch(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: this.getAuthHeaders()
    });
  }

  async getUsers() {
    const response = await fetch(`${API_BASE_URL}/users`, {
      headers: this.getAuthHeaders()
    });
    if (!response.ok) throw new Error('Failed to fetch users');
    return response.json();
  }

  async getDepartments() {
    const response = await fetch(`${API_BASE_URL}/departments`, {
      headers: this.getAuthHeaders()
    });
    if (!response.ok) throw new Error('Failed to fetch departments');
    return response.json();
  }

  async getCIEs() {
    const response = await fetch(`${API_BASE_URL}/cies`, {
      headers: this.getAuthHeaders()
    });
    if (!response.ok) throw new Error('Failed to fetch CIEs');
    return response.json();
  }

  async createCIE(cieData: any) {
    const response = await fetch(`${API_BASE_URL}/cies`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(cieData)
    });
    if (!response.ok) throw new Error('Failed to create CIE');
    return response.json();
  }

  async getMarks(studentId?: string, cieId?: string) {
    const endpoint = studentId 
      ? `${API_BASE_URL}/marks/student/${studentId}`
      : `${API_BASE_URL}/marks/cie/${cieId}`;
    
    const response = await fetch(endpoint, {
      headers: this.getAuthHeaders()
    });
    if (!response.ok) throw new Error('Failed to fetch marks');
    return response.json();
  }
}

export const apiService = new ApiService();