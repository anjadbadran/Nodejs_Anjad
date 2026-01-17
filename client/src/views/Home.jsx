import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchPersons, fetchCases, fetchPersonCases } from '../api.js';

export default function Home() {
    const [stats, setStats] = useState({ persons: 0, cases: 0, links: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadStats = async () => {
            try {
                const [persons, cases, links] = await Promise.all([
                    fetchPersons(),
                    fetchCases(),
                    fetchPersonCases(),
                ]);
                setStats({
                    persons: persons.length,
                    cases: cases.length,
                    links: links.length,
                });
            } catch (err) {
                console.error('Failed to load stats:', err);
            } finally {
                setLoading(false);
            }
        };
        loadStats();
    }, []);

    return (
        <div className="home-page">
            <div className="hero-header">
                <div className="hero-icons">
                    <span className="hero-icon-item">👥</span>
                    <span className="hero-icon-item">📋</span>
                    <span className="hero-icon-item">🔗</span>
                </div>
                <h1 className="page-title">Training - Home page</h1>
                <p className="page-subtitle">Manage your persons, cases, and relationships efficiently</p>
            </div>

            {/* Statistics Section */}
            <section className="stats-section">
                <h2>System Overview</h2>
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon">👥</div>
                        <div className="stat-content">
                            <h3>{loading ? '...' : stats.persons}</h3>
                            <p>Total Persons</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">📋</div>
                        <div className="stat-content">
                            <h3>{loading ? '...' : stats.cases}</h3>
                            <p>Total Cases</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">🔗</div>
                        <div className="stat-content">
                            <h3>{loading ? '...' : stats.links}</h3>
                            <p>Person-Case Links</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Navigation */}
            <section className="quick-nav-section">
                <h2>Quick Navigation</h2>
                <div className="quick-nav-grid">
                    <Link to="/persons" className="quick-nav-card">
                        <span className="icon">👥</span>
                        <span className="label">Persons</span>
                    </Link>
                    <Link to="/cases" className="quick-nav-card">
                        <span className="icon">📋</span>
                        <span className="label">Cases</span>
                    </Link>
                    <Link to="/links" className="quick-nav-card">
                        <span className="icon">🔗</span>
                        <span className="label">Links</span>
                    </Link>
                </div>
            </section>
        </div>
    );
}
