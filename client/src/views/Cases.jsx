import React, { useState, useEffect, useCallback } from 'react';
import { fetchCases, createCase, updateCase, deleteCase } from '../api.js';

export default function Cases() {
    const [cases, setCases] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingId, setEditingId] = useState(null);

    const loadCases = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await fetchCases();
            setCases(data);
        } catch (err) {
            setError(err.message || 'Failed to load cases');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadCases();
    }, [loadCases]);

    const handleCreate = useCallback(async (e) => {
        e.preventDefault();
        try {
            const form = e.target;
            const data = {
                title: form.title.value,
                description: form.description.value,
            };
            await createCase(data);
            form.reset();
            await loadCases();
        } catch (err) {
            setError(err.message || 'Failed to create case');
        }
    }, [loadCases]);

    const handleUpdate = useCallback(async (id, e) => {
        e.preventDefault();
        try {
            const form = e.target;
            const data = {
                title: form.title.value,
                description: form.description.value,
            };
            await updateCase(id, data);
            setEditingId(null);
            await loadCases();
        } catch (err) {
            setError(err.message || 'Failed to update case');
        }
    }, [loadCases]);

    const handleDelete = useCallback(async (id) => {
        if (!confirm('Delete this case?')) return;
        try {
            await deleteCase(id);
            await loadCases();
        } catch (err) {
            setError(err.message || 'Failed to delete case');
        }
    }, [loadCases]);

    if (loading) return <p>Loading...</p>;

    return (
        <div>
            <h2>Cases</h2>
            {error && <p className="error">{error}</p>}

            <form onSubmit={handleCreate}>
                <input name="title" placeholder="Title" required />
                <textarea name="description" placeholder="Description"></textarea>
                <button type="submit">Create</button>
            </form>

            <ul className="list">
                {cases.map(c => (
                    <li key={c.id}>
                        {editingId === c.id ? (
                            <form onSubmit={(e) => handleUpdate(c.id, e)}>
                                <input name="title" defaultValue={c.title} required />
                                <textarea name="description" defaultValue={c.description || ''}></textarea>
                                <button type="submit">Save</button>
                                <button type="button" onClick={() => setEditingId(null)}>Cancel</button>
                            </form>
                        ) : (
                            <>
                                <span className="case-label"><strong>{c.title}</strong> — {c.description || ''}</span>
                                <button onClick={() => setEditingId(c.id)} className="edit-btn">Edit</button>
                                <button onClick={() => handleDelete(c.id)} className="delete-btn">Delete</button>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
