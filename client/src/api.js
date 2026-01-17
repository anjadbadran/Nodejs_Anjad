import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3000';

const api = axios.create({
    baseURL: API_BASE,
    headers: { 'Content-Type': 'application/json' }
});

export async function fetchPersons() {
    const { data } = await api.get('/persons');
    return data;
}

export async function createPerson(body) {
    const { data } = await api.post('/persons', body);
    return data;
}

export async function updatePerson(id, body) {
    const { data } = await api.put(`/persons/${id}`, body);
    return data;
}

export async function deletePerson(id) {
    const { data } = await api.delete(`/persons/${id}`);
    return data;
}

export async function fetchCases() {
    const { data } = await api.get('/cases');
    return data;
}

export async function createCase(body) {
    const { data } = await api.post('/cases', body);
    return data;
}

export async function updateCase(id, body) {
    const { data } = await api.put(`/cases/${id}`, body);
    return data;
}

export async function deleteCase(id) {
    const { data } = await api.delete(`/cases/${id}`);
    return data;
}

export async function fetchPersonCases() {
    const { data } = await api.get('/person-cases');
    return data;
}

export async function createPersonCase(body) {
    const { data } = await api.post('/person-cases', body);
    return data;
}

export async function deletePersonCase(id) {
    const { data } = await api.delete(`/person-cases/${id}`);
    return data;
}