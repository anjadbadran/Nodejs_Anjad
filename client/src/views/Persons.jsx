import React, { useState, useEffect, useCallback } from 'react';
import { fetchPersons, createPerson, updatePerson, deletePerson } from '../api.js';

export default function Persons() {
    const [persons, setPersons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingId, setEditingId] = useState(null);

    const loadPersons = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await fetchPersons();
            setPersons(data);
        } catch (err) {
            setError(err.message || 'Failed to load persons');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadPersons();
    }, [loadPersons]);

    const handleCreate = useCallback(async (e) => {
        e.preventDefault();
        try {
            const form = e.target;
            const data = {
                full_name: form.full_name.value,
                gender: form.gender.value,
                type: form.type.value,
            };
            await createPerson(data);
            form.reset();
            await loadPersons();
        } catch (err) {
            setError(err.message || 'Failed to create person');
        }
    }, [loadPersons]);

    const handleUpdate = useCallback(async (id, e) => {
        e.preventDefault();
        try {
            const form = e.target;
            const data = {
                full_name: form.full_name.value,
                gender: form.gender.value,
                type: form.type.value,
            };
            await updatePerson(id, data);
            setEditingId(null);
            await loadPersons();
        } catch (err) {
            setError(err.message || 'Failed to update person');
        }
    }, [loadPersons]);

    const handleDelete = useCallback(async (id) => {
        if (!confirm('Delete this person?')) return;
        try {
            await deletePerson(id);
            await loadPersons();
        } catch (err) {
            setError(err.message || 'Failed to delete person');
        }
    }, [loadPersons]);

    if (loading) return <p>Loading...</p>;

    return (
        <div>
            <h2>Persons</h2>
            {error && <p className="error">{error}</p>}

            <form onSubmit={handleCreate}>
                <input name="full_name" placeholder="Full name" required />
                <select name="gender" defaultValue="M">
                    <option value="M">M</option>
                    <option value="F">F</option>
                </select>
                <select name="type" defaultValue="military">
                    <option value="military">military</option>
                    <option value="civil">civil</option>
                </select>
                <button type="submit">Create</button>
            </form>

            <ul className="list">
                {persons.map(p => (
                    <li key={p.id}>
                        {editingId === p.id ? (
                            <form onSubmit={(e) => handleUpdate(p.id, e)}>
                                <input name="full_name" defaultValue={p.full_name} required />
                                <select name="gender" defaultValue={p.gender}>
                                    <option value="M">M</option>
                                    <option value="F">F</option>
                                </select>
                                <select name="type" defaultValue={p.type}>
                                    <option value="military">military</option>
                                    <option value="civil">civil</option>
                                </select>
                                <button type="submit">Save</button>
                                <button type="button" onClick={() => setEditingId(null)}>Cancel</button>
                            </form>
                        ) : (
                            <>
                                <span className="person-label">{p.full_name} ({p.gender})</span>
                                <button onClick={() => setEditingId(p.id)} className="edit-btn">Edit</button>
                                <button onClick={() => handleDelete(p.id)} className="delete-btn">Delete</button>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
