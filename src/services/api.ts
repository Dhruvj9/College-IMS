const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  private getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    };
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: this.getAuthHeaders(),
      ...options
    };

    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  }

  async login(email: string, password: string) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    
    if (response.token) {
      localStorage.setItem('token', response.token);
    }
    
    return response;
  }

  async getCIEs() {
    return this.request('/cies');
  }

  async createCIE(cieData: {
    title: string;
    subject: string;
    departmentId: string;
    scheduledDate: string;
    duration: number;
    maxMarks: number;
    venue: string;
    instructions?: string;
  }) {
    return this.request('/cies', {
      method: 'POST',
      body: JSON.stringify(cieData)
    });
  }

  async getDepartments() {
    return this.request('/departments');
  }
}

export const apiService = new ApiService();