// src/services/api.js
// const API_BASE_URL = 'https://tadreeby-api.onrender.com';
export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:6060";

import { getCookie, removeCookie } from "../utils/cookies";

// Shared GET cache for every role (implementation lives in ./apiCache so the
// entry bundle does not have to load this whole API client).
import {
  responseCache,
  pendingRequests,
  DEFAULT_CACHE_TTL,
  getCacheKey,
  clearApiCache,
} from "./apiCache";

export { clearApiCache };

// const apiRequest = async (endpoint, options = {}) => {
//   const token = localStorage.getItem('accessToken');

//   const headers = {
//     'Accept': 'application/json',
//     'Content-Type': 'application/json',
//     ...(token && { 'Authorization': `Bearer ${token}` }),
//     ...options.headers,
//   };

//   if (options.body instanceof FormData) {
//     delete headers['Content-Type'];
//   }

//   const config = {
//     ...options,
//     headers,
//   };

//   try {
//     const url = `${API_BASE_URL}${endpoint}`;
//     console.log(`📡 Sending ${options.method || 'GET'} request to: ${url}`);

//     const response = await fetch(url, config);

//     const isLoginRequest = endpoint.startsWith('/auth/login');

//     // ✅ Handle 401 Unauthorized – token expired/invalid
//     // Skip redirect for a failed login attempt: invalid credentials should stay on the login page.
//     if (response.status === 401 && !isLoginRequest) {

//       // Clear authentication data
//       localStorage.removeItem('accessToken');
//       localStorage.removeItem('refreshToken');
//       localStorage.removeItem('user');

//       // Redirect to login page (using window.location for non-React context)
//       window.location.href = '/login';

//       // Throw an error to stop further execution
//       throw new Error('Session expired. Please log in again.');
//     }

//     let responseData;
//     const contentType = response.headers.get('content-type');
//     if (contentType && contentType.includes('application/json')) {
//       responseData = await response.json();
//     } else {
//       responseData = await response.text();
//     }

//     if (!response.ok) {
//       throw {
//         status: response.status,
//         data: responseData,
//         message: responseData?.message || responseData?.error || `HTTP error ${response.status}`
//       };
//     }

//     return responseData;
//   } catch (error) {
//     console.error('API Error:', error);
//     throw error;
//   }
// };

export const apiRequest = async (endpoint, options = {}) => {
  const token = getCookie("accessToken");
  const method = (options.method || "GET").toUpperCase();
  const shouldCache =
    method === "GET" && !options.signal && options.cache !== false;
  const cacheKey = getCacheKey(endpoint, token);
  const cacheTtl = options.cacheTtl ?? DEFAULT_CACHE_TTL;

  if (shouldCache) {
    const cached = responseCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < cacheTtl) {
      return cached.data;
    }

    const pending = pendingRequests.get(cacheKey);
    if (pending) return pending;
  }

  const headers = {
    Accept: "application/json",
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  if (options.body instanceof FormData) {
    delete headers["Content-Type"];
  }

  const config = {
    ...options,
    headers,
  };

  const request = (async () => {
    try {
      const url = `${API_BASE_URL}${endpoint}`;
      console.log(`📡 Sending ${options.method || "GET"} request to: ${url}`);

      // =============================================
      // 👇 ADD THIS: Performance timing block
      // =============================================
      const start = performance.now();
      const response = await fetch(url, config);
      const duration = performance.now() - start;

      // Log slow endpoints (threshold: 200ms — adjust as needed)
      if (duration > 200) {
        console.warn(
          `🐢 [Slow API] ${options.method || "GET"} ${endpoint} took ${duration.toFixed(2)}ms`,
        );
        // Optional: You can send this to a logging service here
        // e.g., if (window.gtag) window.gtag('event', 'slow_api', { endpoint, duration });
      }
      // =============================================

      const isLoginRequest = endpoint.startsWith("/auth/login");

      // ✅ Handle 401 Unauthorized – token expired/invalid
      if (response.status === 401 && !isLoginRequest) {
        removeCookie("accessToken");
        removeCookie("refreshToken");
        localStorage.removeItem("user");
        window.location.href = "/login";
        throw new Error("Session expired. Please log in again.");
      }

      let responseData;
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        responseData = await response.json();
      } else {
        responseData = await response.text();
      }

      if (!response.ok) {
        throw {
          status: response.status,
          data: responseData,
          message:
            responseData?.message ||
            responseData?.error ||
            `HTTP error ${response.status}`,
        };
      }

      if (shouldCache) {
        responseCache.set(cacheKey, {
          data: responseData,
          timestamp: Date.now(),
        });
      } else if (method !== "GET") {
        // Mutations may change data used by several screens, so invalidate shared
        // role data and let the next screen obtain a fresh snapshot.
        responseCache.clear();
      }

      return responseData;
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  })();

  if (shouldCache) pendingRequests.set(cacheKey, request);

  try {
    return await request;
  } finally {
    if (shouldCache) pendingRequests.delete(cacheKey);
  }
};

export const authAPI = {
  registerStudent: async (formData) => {
    return apiRequest("/auth/register/student", {
      method: "POST",
      body: formData,
    });
  },

  login: async (credentials) => {
    return apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  },

  checkEmailAvailability: async (email, { signal } = {}) => {
    return apiRequest("/auth/check-email", {
      method: "POST",
      body: JSON.stringify({ email }),
      signal,
    });
  },

  checkNationalIdAvailability: async (personalID, { signal } = {}) => {
    return apiRequest("/auth/check-national-id", {
      method: "POST",
      body: JSON.stringify({ personalID }),
      signal,
    });
  },

  checkStudentNumberAvailability: async (studentNumber, universityId, { signal } = {}) => {
    return apiRequest("/auth/check-student-number", {
      method: "POST",
      body: JSON.stringify({ studentNumber, universityId }),
      signal,
    });
  },
};

export const universitiesAPI = {
  getAvailableUniversities: async () => {
    return apiRequest("/universities/options", {
      method: "GET",
    });
  },
  getMajors: async (universityId, isActive = true, { signal } = {}) => {
    const params = new URLSearchParams({
      universityId: String(universityId),
      isActive: String(isActive),
    });
    return apiRequest(`/majors?${params}`, { method: "GET", signal });
  },
};

export const opportunitiesAPI = {
  getAvailableOpportunities: async () => {
    return apiRequest("/student/opportunities", {
      method: "GET",
    });
  },

  getOpportunityDetails: async (opportunityId) => {
    return apiRequest(`/student/opportunities/${opportunityId}`, {
      method: "GET",
    });
  },

  applyForOpportunity: async (opportunityId) => {
    return apiRequest(`/student/opportunities/${opportunityId}/apply`, {
      method: "POST",
    });
  },

  getInternshipDetails: async (internshipId) => {
    return apiRequest(`/student/internships/${internshipId}`, {
      method: "GET",
    });
  },

  getMyInternships: async () => {
    return apiRequest("/student/internships", {
      method: "GET",
    });
  },
};

export const internshipAPI = {
  getMyInternship: async () => {
    return apiRequest("/student/internships", {
      method: "GET",
    });
  },

  getMyInternships: async () => {
    return apiRequest("/student/internships", {
      method: "GET",
    });
  },
};

export const myInternshipAPI = internshipAPI;

// ─── Helper: convert File to base64 ──────────────────────────────────
const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

// ─── Profile API ──────────────────────────────────────────────────────
export const profileAPI = {
  getDocumentUrl: (document) => {
    if (!document) return null;

    // Newly uploaded files are stored as data URLs. Existing registrations
    // store a filename in the pending uploads directory.
    if (/^(data:|blob:|https?:\/\/)/i.test(document)) return document;
    return `${API_BASE_URL}/uploads/pending/${encodeURIComponent(document)}`;
  },

  // Get profile – convert university object to string
  getProfile: async () => {
    const response = await apiRequest("/student/profile", { method: "GET" });
    const data = response.data;
    // Convert university from { id, name, shortCode } to just the name
    if (data.university && typeof data.university === "object") {
      data.university = data.university.name || "Not provided";
    }
    return data;
  },

  // Update profile (text fields)
  updateProfile: async (data) => {
    const response = await apiRequest("/student/profile", {
      method: "PATCH",
      body: JSON.stringify(data),
    });
    return response.data;
  },

  // Upload avatar – simulate progress (since backend expects base64 via PATCH)
  uploadAvatar: async (file, onProgress) => {
    if (onProgress) onProgress(0);
    const base64 = await fileToBase64(file);
    if (onProgress) onProgress(50);
    const result = await profileAPI.updateProfile({ profileImage: base64 });
    if (onProgress) onProgress(100);
    return result;
  },

  // Upload CV as multipart form data to avoid JSON/base64 request-size limits.
  uploadCV: async (file, onProgress) => {
    if (onProgress) onProgress(0);
    const formData = new FormData();
    formData.append("cvFile", file);
    if (onProgress) onProgress(50);
    const response = await apiRequest("/student/profile/cv", {
      method: "PATCH",
      body: formData,
    });
    if (onProgress) onProgress(100);
    return response.data;
  },

  removeCV: async () => {
    const response = await apiRequest("/student/profile/cv", {
      method: "DELETE",
    });
    return response.data;
  },

  // Replacing a rejected document makes the verification pending again.
  reuploadVerificationDocument: async (file) => {
    const verificationDocument = await fileToBase64(file);
    return apiRequest("/student/profile/reupload-document", {
      method: "PATCH",
      body: JSON.stringify({ verificationDocument }),
    });
  },

  // Skills
  getSkills: async () => {
    const response = await apiRequest("/student/skills", { method: "GET" });
    return response.data;
  },
  updateSkills: async (skills) => {
    const response = await apiRequest("/student/skills", {
      method: "PATCH",
      body: JSON.stringify({ skills }),
    });
    return response.data;
  },
  addSkill: async (skill) => {
    const response = await apiRequest("/student/skills/add", {
      method: "POST",
      body: JSON.stringify({ skill }),
    });
    return response.data;
  },
  removeSkill: async (skill) => {
    const response = await apiRequest(
      `/student/skills/${encodeURIComponent(skill)}`,
      {
        method: "DELETE",
      },
    );
    return response.data;
  },
};

// ─── Attendance API ────────────────────────────────────────────────────
export const attendanceAPI = {
  getAttendance: async () => {
    const response = await apiRequest("/student/attendance", { method: "GET" });
    return response.data;
  },

  checkIn: async (internshipId) => {
    const response = await apiRequest("/student/attendance/check-in", {
      method: "POST",
      body: JSON.stringify({ internshipId }),
    });
    return response.data;
  },

  checkOut: async () => {
    const response = await apiRequest("/student/attendance/check-out", {
      method: "PATCH",
      body: JSON.stringify({}),
    });
    return response.data;
  },
};

// ─── Chat API ─────────────────────────────────────────────────────────
export const chatAPI = {
  // Get all active/past chats for the student
  getChats: async () => {
    return apiRequest("/student/chats", {
      method: "GET",
    });
  },

  // Get messages for a specific chat conversation
  getChatMessages: async (chatId) => {
    return apiRequest(`/student/chats/${chatId}/messages`, {
      method: "GET",
    });
  },

  // Send a new message in a specific chat
  sendMessage: async (chatId, messageData) => {
    return apiRequest(`/student/chats/${chatId}/messages`, {
      method: "POST",
      // If handling file uploads (images/audio), you might need to use FormData here instead of JSON
      body: JSON.stringify(messageData),
    });
  },

  // Mark a chat as closed
  markAsClosed: async (chatId) => {
    return apiRequest(`/student/chats/${chatId}/close`, {
      method: "PATCH",
    });
  },
};
// ─── Dashboard API ────────────────────────────────────────────────────
export const dashboardAPI = {
  getDashboard: async () => {
    const response = await apiRequest("/student/dashboard", { method: "GET" });
    return response.data; // { success: true, data: {...} }
  },
};

// ─── Tasks API ─────────────────────────────────────────────────────────
export const tasksAPI = {
  // Get all tasks for the student
  getTasks: async () => {
    const response = await apiRequest("/student/tasks", { method: "GET" });
    return response.data; // { success: true, data: [...] }
  },

  // Get a single task by ID
  getTask: async (taskId) => {
    const response = await apiRequest(`/student/tasks/${taskId}`, {
      method: "GET",
    });
    return response.data;
  },

  // Submit a task (file upload)
  submitTask: async (taskId, file) => {
    const formData = new FormData();
    formData.append("file", file);
    const response = await apiRequest(`/student/tasks/${taskId}/submission`, {
      method: "POST",
      body: formData,
    });
    return response.data;
  },

  // Get submission for a task
  getTaskSubmission: async (taskId) => {
    const response = await apiRequest(`/student/tasks/${taskId}/submission`, {
      method: "GET",
    });
    return response.data;
  },
};

// ─── Company Admin API ─────────────────────────────────────────────────
export const companyAdminAPI = {
  // Dashboard
  getDashboard: async () => {
    const response = await apiRequest("/company/admin/dashboard", {
      method: "GET",
    });
    return response.data;
  },

  // Opportunities
  getOpportunities: async (page = 1, limit = 10) => {
    const response = await apiRequest(
      `/company/admin/opportunities?page=${page}&limit=${limit}`,
      { method: "GET" },
    );
    return response.data;
  },
  createOpportunity: async (data) => {
    const response = await apiRequest("/company/admin/opportunities", {
      method: "POST",
      body: JSON.stringify(data),
    });
    return response.data;
  },
  updateOpportunity: async (id, data) => {
    const response = await apiRequest(`/company/admin/opportunities/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
    return response.data;
  },
  deleteOpportunity: async (id) => {
    const response = await apiRequest(`/company/admin/opportunities/${id}`, {
      method: "DELETE",
    });
    return response.data;
  },

  // Trainers
  getTrainers: async (page = 1, limit = 10) => {
    const response = await apiRequest(
      `/company/admin/trainers?page=${page}&limit=${limit}`,
      { method: "GET" },
    );
    return response.data;
  },
  createTrainer: async (data) => {
    const response = await apiRequest("/company/admin/trainers", {
      method: "POST",
      body: JSON.stringify(data),
    });
    return response.data;
  },
  updateTrainer: async (id, data) => {
    const response = await apiRequest(`/company/admin/trainers/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
    return response.data;
  },
  deleteTrainer: async (id) => {
    const response = await apiRequest(`/company/admin/trainers/${id}`, {
      method: "DELETE",
    });
    return response.data;
  },
};

export const trainerAPI = {
  getInternship: async (internshipId, signal) => {
    const response = await apiRequest(
      `/company/trainer/internships/${internshipId}`,
      { method: "GET", signal },
    );
    return response.data ?? response;
  },
  // Overview: assigned company, active interns, pending applications, task stats
  getDashboard: async () => {
    const response = await apiRequest("/company/trainer/dashboard", {
      method: "GET",
    });
    return response.data;
  },

  // Students/interns currently assigned to this trainer
  getMyStudents: async (page = 1, limit = 20) => {
    const response = await apiRequest(
      `/company/trainer/students?page=${page}&limit=${limit}`,
      { method: "GET" },
    );
    return response.data;
  },

  // Applications waiting for this trainer's review
  getPendingApplications: async (page = 1, limit = 20) => {
    const response = await apiRequest(
      `/company/trainer/applications?page=${page}&limit=${limit}`,
      { method: "GET" },
    );
    return response.data;
  },
  approveApplication: async (applicationId) => {
    const response = await apiRequest(
      `/company/trainer/applications/${applicationId}/approve`,
      { method: "POST" },
    );
    return response.data;
  },
  rejectApplication: async (applicationId, reason) => {
    const response = await apiRequest(
      `/company/trainer/applications/${applicationId}/reject`,
      {
        method: "POST",
        body: JSON.stringify({ reason: reason || "" }),
      },
    );
    return response.data;
  },

  // Tasks (created next iteration — dashboard just needs counts/recent list)
  getTasks: async (page = 1, limit = 20) => {
    const response = await apiRequest(
      `/company/trainer/tasks?page=${page}&limit=${limit}`,
      { method: "GET" },
    );
    return response.data;
  },
  createTask: async (payload) => {
    const response = await apiRequest("/company/trainer/tasks", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    return response.data;
  },
};

// // src/services/api.js

// const API_BASE_URL = 'http://localhost:6060';

// const apiRequest = async (endpoint, options = {}) => {
//   const token = localStorage.getItem('accessToken');

//   // For FormData, do NOT set Content-Type – browser will set it with boundary
//   const headers = {
//     'Accept': 'application/json',
//     'Content-Type': 'application/json',
//     ...(token && { 'Authorization': `Bearer ${token}` }),
//     ...options.headers,
//   };

//   // If body is FormData, remove any 'Content-Type' that may have been set
//   if (options.body instanceof FormData) {
//     delete headers['Content-Type'];
//   }

//   const config = {
//     ...options,
//     headers,
//   };

//   try {
//     const url = `${API_BASE_URL}${endpoint}`;
//     console.log(`📡 Sending ${options.method || 'GET'} request to: ${url}`);

//     const response = await fetch(url, config);

//     let responseData;
//     const contentType = response.headers.get('content-type');
//     if (contentType && contentType.includes('application/json')) {
//       responseData = await response.json();
//     } else {
//       responseData = await response.text();
//     }

//     if (!response.ok) {
//       throw {
//         status: response.status,
//         data: responseData,
//         message: responseData?.message || responseData?.error || `HTTP error ${response.status}`
//       };
//     }

//     return responseData;
//   } catch (error) {
//     console.error('API Error:', error);
//     throw error;
//   }
// };

// export const authAPI = {
//   registerStudent: async (formData) => {
//     // formData is already a FormData object
//     return apiRequest('/auth/register/student', {
//       method: 'POST',
//       body: formData,
//       // no extra headers – we want multipart/form-data
//     });
//   },

//   login: async (credentials) => {
//     return apiRequest('/auth/login', {
//       method: 'POST',
//       body: JSON.stringify(credentials),
//     });
//   },

//   // ... other methods remain unchanged
// };

// // ─── Helper: convert File to base64 ──────────────────────────────────
// const fileToBase64 = (file) => {
//   return new Promise((resolve, reject) => {
//     const reader = new FileReader();
//     reader.readAsDataURL(file);
//     reader.onload = () => resolve(reader.result);
//     reader.onerror = (error) => reject(error);
//   });
// };

// // ─── Profile API (matches your backend) ──────────────────────────────
// export const profileAPI = {
//   // Get profile
//   getProfile: async () => {
//     const response = await apiRequest('/student/profile', { method: 'GET' });
//     return response.data; // your backend returns { success: true, data: {...} }
//   },

//   // Update profile (JSON) – used for text fields like phone, recoveryEmail, gpa
//   updateProfile: async (data) => {
//     const response = await apiRequest('/student/profile', {
//       method: 'PATCH',
//       body: JSON.stringify(data),
//     });
//     return response.data;
//   },

//   // Upload avatar – convert file to base64, then send it via updateProfile
//   uploadAvatar: async (file, onProgress) => {
//     // First, convert file to base64 (we'll simulate progress since we can't track upload progress with JSON)
//     // If you have a separate upload endpoint, you'd use XMLHttpRequest here.
//     // For now, we convert to base64 and send via updateProfile.
//     if (onProgress) onProgress(0);
//     const base64 = await fileToBase64(file);
//     if (onProgress) onProgress(50);
//     const result = await profileAPI.updateProfile({ profileImage: base64 });
//     if (onProgress) onProgress(100);
//     return result;
//   },

//   // Upload CV – convert file to base64, then send via updateProfile
//   uploadCV: async (file, onProgress) => {
//     if (onProgress) onProgress(0);
//     const base64 = await fileToBase64(file);
//     if (onProgress) onProgress(50);
//     const result = await profileAPI.updateProfile({ cvFile: base64 });
//     if (onProgress) onProgress(100);
//     return result;
//   },

//   // Skills endpoints (if you need them)
//   getSkills: async () => {
//     const response = await apiRequest('/student/skills', { method: 'GET' });
//     return response.data;
//   },
//   updateSkills: async (skills) => {
//     const response = await apiRequest('/student/skills', {
//       method: 'PATCH',
//       body: JSON.stringify({ skills }),
//     });
//     return response.data;
//   },
//   addSkill: async (skill) => {
//     const response = await apiRequest('/student/skills/add', {
//       method: 'POST',
//       body: JSON.stringify({ skill }),
//     });
//     return response.data;
//   },
//   removeSkill: async (skill) => {
//     const response = await apiRequest(`/student/skills/${encodeURIComponent(skill)}`, {
//       method: 'DELETE',
//     });
//     return response.data;
//   },
// };
