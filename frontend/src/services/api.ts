import axios from 'axios';

// In development, use empty string to leverage Vite's proxy
// In production, use the full API URL from environment variable
const API_BASE_URL = import.meta.env.VITE_API_URL || '';

export interface GenerationStatus {
  status: 'parsing' | 'extracting' | 'generating' | 'building' | 'complete' | 'error';
  progress: number;
  message: string;
}

export interface GenerationResult {
  jobId: string;
  userId: string;
  message: string;
  previewUrl: string;
  downloadUrl: string;
  portfolioData: any;
  summary: {
    name: string;
    title: string;
    experienceCount: number;
    projectsCount: number;
    skillsCount: number;
    certificatesCount: number;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}

class ApiService {
  private axiosInstance;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: API_BASE_URL,
      timeout: 600000, // 10 minutes for build process
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  async uploadResume(file: File, onProgress?: (progress: number) => void): Promise<GenerationResult> {
    const formData = new FormData();
    formData.append('resume', file);

    const response = await this.axiosInstance.post<ApiResponse<GenerationResult>>(
      '/api/upload',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total && onProgress) {
            const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            onProgress(percentCompleted);
          }
        },
      }
    );

    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error?.message || 'Upload failed');
    }

    return response.data.data;
  }

  async getJobStatus(jobId: string): Promise<GenerationStatus> {
    const response = await this.axiosInstance.get<ApiResponse<GenerationStatus>>(
      `/api/status/${jobId}`
    );

    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error?.message || 'Failed to get status');
    }

    return response.data.data;
  }

  getPreviewUrl(userId: string): string {
    return `${API_BASE_URL}/api/preview/${userId}`;
  }

  getDownloadUrl(userId: string): string {
    return `${API_BASE_URL}/api/download/${userId}`;
  }

  async downloadPortfolio(userId: string): Promise<void> {
    const link = document.createElement('a');
    link.href = this.getDownloadUrl(userId);
    link.download = `portfolio-${userId}.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

export const apiService = new ApiService();
