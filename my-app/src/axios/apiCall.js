import { api } from './axios';
export const createRegistration = async (registration) => {
    try {
        const response = await api.post('/registration', registration);
        return response.data;
    } catch (error) {
        console.error('Error creating registration:', error);
        throw error;
    }
};
export const getAllRegistrations = async (params = {}) => {
    try {
        const response = await api.get('/registration', { params });
        return response.data;
    } catch (error) {
        console.error('Error getting all registrations:', error);
        throw error;
    }
};