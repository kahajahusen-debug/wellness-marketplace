import { API_BASE_URL, ENDPOINTS } from '../../../config/apiconfig';

export const authService = {
  async login(email, password, role) {
    // Simulating MERN stack REST authentication API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          token: 'jwt_mock_token_89712398127391827391',
          user: {
            id: `usr_${Date.now()}`,
            name: email.split('@')[0],
            email,
            role
          }
        });
      }, 500);
    });
  },

  async register(userData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          message: 'Account registered successfully',
          user: {
            id: `usr_${Date.now()}`,
            ...userData
          }
        });
      }, 500);
    });
  }
};
