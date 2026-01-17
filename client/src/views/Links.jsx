import React, { useState, useEffect, useCallback } from 'react';
import { fetchPersons, fetchCases, fetchPersonCases, createPersonCase, deletePersonCase } from '../api.js';

export default function Links() {
    const [persons, setPersons] = useState([]);
    const [cases, setCases] = useState([]);
    const [links, setLinks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const loadData = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const [personsData, casesData, linksData] = await Promise.all([
                fetchPersons(),
                fetchCases(),
                fetchPersonCases(),
            ]);
            setPersons(personsData);
            setCases(casesData);
            setLinks(linksData);
        } catch (err) {
            setError(err.message || 'Failed to load data');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadData();
    }, [loadData]);

    const handleCreateLink = useCallback(async (e) => {
        e.preventDefault();
        try {
            const form = e.target;
            const data = {
                person_id: Number(form.person_id.value),
                case_id: Number(form.case_id.value),
                role_in_case: form.role_in_case.value || null,
            };
            await createPersonCase(data);
            form.reset();
            await loadData();
        } catch (err) {
            setError(err.message || 'Failed to create link');
        }
    }, [loadData]);

    const handleDeleteLink = useCallback(async (id) => {
        if (!confirm('Delete link?')) return;
        try {
            await deletePersonCase(id);
            await loadData();
        } catch (err) {
            setError(err.message || 'Failed to delete link');
        }
    }, [loadData]);

    if (loading) return <p>Loading...</p>;

    return (
        <div>
            <h2>Person - Case Links</h2>
            {error && <p className="error">{error}</p>}

            <form onSubmit={handleCreateLink}>
                <select name="person_id" required>
                    <option value="">Select a person</option>
                    {persons.map(p => (
                        <option key={p.id} value={p.id}>{p.full_name}</option>
                    ))}
                </select>
                <select name="case_id" required>
                    <option value="">Select a case</option>
                    {cases.map(c => (
                        <option key={c.id} value={c.id}>{c.title}</option>
                    ))}
                </select>
                <input name="role_in_case" placeholder="Role (optional)" />
                <button type="submit">Link</button>
            </form>

            <ul className="list">
                {links.map(l => {
                    const person = persons.find(p => p.id === l.person_id);
                    const caseItem = cases.find(x => x.id === l.case_id);
                    return (
                        <li key={l.id}>
                            <span>
                                {person ? person.full_name : l.person_id} — {caseItem ? caseItem.title : l.case_id}
                                {l.role_in_case && ` — ${l.role_in_case}`}
                            </span>
                            <button onClick={() => handleDeleteLink(l.id)} className="delete-btn">Delete</button>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
