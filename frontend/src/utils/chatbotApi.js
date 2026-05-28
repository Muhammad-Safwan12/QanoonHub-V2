// src/utils/chatbotApi.js
import apiClient from '../config/axios';

const API_BASE_URL = '/api/chatbot';

/**
 * Send a message to the chatbot
 * @param {string} message - The user's message
 * @param {string|null} sessionId - The current session ID (optional)
 * @returns {Promise} Response from the chatbot
 */
export const sendMessage = async (message, sessionId = null) => {
    try {
        const response = await apiClient.post(`${API_BASE_URL}/message`, {
            message,
            sessionId
        });
        return response.data;
    } catch (error) {
        console.error('Error sending message:', error);
        throw error;
    }
};

/**
 * Get conversation history for a session
 * @param {string} sessionId - The session ID
 * @returns {Promise} Conversation history
 */
export const getConversationHistory = async (sessionId) => {
    try {
        const response = await apiClient.get(`${API_BASE_URL}/history/${sessionId}`);
        return response.data;
    } catch (error) {
        console.error('Error getting conversation history:', error);
        throw error;
    }
};

/**
 * Clear conversation history for a session
 * @param {string} sessionId - The session ID
 * @returns {Promise} Success response
 */
export const clearConversation = async (sessionId) => {
    try {
        const response = await apiClient.delete(`${API_BASE_URL}/history/${sessionId}`);
        return response.data;
    } catch (error) {
        console.error('Error clearing conversation:', error);
        throw error;
    }
};
