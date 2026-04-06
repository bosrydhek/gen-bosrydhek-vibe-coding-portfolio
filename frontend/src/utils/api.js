import axios from 'axios';
import * as mock from '@/data/mock';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

/**
 * Fetches from the backend API. Falls back to mock data if the API
 * is unreachable or returns empty (no DATABASE_URL configured).
 */

async function safeFetch(url) {
  try {
    const res = await axios.get(url, { timeout: 5000 });
    return res.data;
  } catch {
    return null;
  }
}

export async function fetchProfile() {
  const data = await safeFetch(`${API}/profile`);
  return data || mock.profile;
}

export async function fetchTools() {
  const data = await safeFetch(`${API}/tools`);
  return data && data.length > 0 ? data : mock.tools;
}

export async function fetchServices() {
  const data = await safeFetch(`${API}/services`);
  return data && data.length > 0 ? data : mock.services;
}

export async function fetchCurrentWork() {
  const data = await safeFetch(`${API}/current-work`);
  return data && data.length > 0 ? data[0] : mock.currentWork;
}

export async function fetchPortfolio() {
  const data = await safeFetch(`${API}/portfolio`);
  return data && data.length > 0 ? data : mock.portfolioItems;
}

export async function fetchSupportTiers() {
  const data = await safeFetch(`${API}/support-tiers`);
  return data && data.length > 0 ? data : mock.supportTiers;
}

export async function fetchLinks() {
  const data = await safeFetch(`${API}/links`);
  return data && data.length > 0 ? data : mock.importantLinks;
}

export async function fetchPosts() {
  const data = await safeFetch(`${API}/posts`);
  return data && data.length > 0 ? data : mock.recentPosts;
}

export async function fetchSocial() {
  const data = await safeFetch(`${API}/social`);
  return data && data.length > 0 ? data : mock.socialLinks;
}

export async function submitContact(formData) {
  try {
    const res = await axios.post(`${API}/contact`, formData, { timeout: 5000 });
    return { success: true, data: res.data };
  } catch {
    // Fallback: save to localStorage
    const messages = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
    messages.push({ ...formData, timestamp: new Date().toISOString() });
    localStorage.setItem('portfolio_messages', JSON.stringify(messages));
    return { success: true, fallback: true };
  }
}

export async function seedDatabase() {
  try {
    const res = await axios.post(`${API}/seed`, {}, { timeout: 10000 });
    return res.data;
  } catch (err) {
    throw new Error(err.response?.data?.detail || 'Seed failed');
  }
}
