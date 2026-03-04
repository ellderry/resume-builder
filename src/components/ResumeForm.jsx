import React, { useState } from 'react';
import { Plus, Trash2, ArrowUp, ArrowDown, Briefcase, GraduationCap, Trophy, Folder, User, Sparkles } from 'lucide-react';

const ResumeForm = ({ data, setData, provideAISuggestion }) => {
    const [activeSuggestion, setActiveSuggestion] = useState(null); // { type: string, fieldId: string, content: string, onAccept: function }

    const updatePersonal = (field, value) => {
        setData(prev => ({
            ...prev,
            personal: { ...prev.personal, [field]: value }
        }));
    };

    const updateTopLevel = (field, value) => {
        setData(prev => ({ ...prev, [field]: value }));
    };

    const updateArray = (section, index, field, value) => {
        setData(prev => {
            const newArray = [...prev[section]];
            newArray[index] = { ...newArray[index], [field]: value };
            return { ...prev, [section]: newArray };
        });
    };

    const addArrayItem = (section, template) => {
        setData(prev => ({
            ...prev,
            [section]: [...prev[section], { id: Date.now().toString(), ...template }]
        }));
    };

    const removeArrayItem = (section, id) => {
        setData(prev => ({
            ...prev,
            [section]: prev[section].filter(item => item.id !== id)
        }));
    };

    const moveItem = (section, index, direction) => {
        setData(prev => {
            const newArray = [...prev[section]];
            const newIndex = direction === 'up' ? index - 1 : index + 1;
            if (newIndex < 0 || newIndex >= newArray.length) return prev;
            [newArray[index], newArray[newIndex]] = [newArray[newIndex], newArray[index]];
            return { ...prev, [section]: newArray };
        });
    };

    const handleRequestSuggestion = (type, fieldId, onAccept) => {
        // If clicking same field, clear first to show reactive update
        if (activeSuggestion?.fieldId === fieldId) {
            setActiveSuggestion(null);
            setTimeout(() => {
                const content = provideAISuggestion(type);
                setActiveSuggestion({ type, fieldId, content, onAccept });
            }, 50);
        } else {
            const content = provideAISuggestion(type);
            setActiveSuggestion({ type, fieldId, content, onAccept });
        }
    };

    const FieldAISuggestion = ({ suggestion, onAccept, onDiscard }) => (
        <div className="animate-fade-in" style={{
            marginTop: '12px',
            padding: '16px',
            borderRadius: '12px',
            backgroundColor: 'rgba(139, 92, 246, 0.1)',
            border: '1px solid rgba(139, 92, 246, 0.2)',
            position: 'relative'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '0.75rem', color: '#a78bfa', fontWeight: 'bold', textTransform: 'uppercase' }}>
                <Sparkles size={14} /> AI Suggestion
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', lineHeight: '1.6', margin: '0 0 16px 0', fontStyle: 'italic' }}>
                {suggestion}
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
                <button
                    className="btn btn-primary"
                    style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                    onClick={() => {
                        onAccept(suggestion);
                        onDiscard();
                    }}
                >
                    Keep this
                </button>
                <button
                    className="btn btn-secondary"
                    style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                    onClick={onDiscard}
                >
                    Discard
                </button>
            </div>
        </div>
    );

    return (
        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>

            {/* AI Context Card */}
            <div className="card" style={{ padding: '24px', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
                <h3 style={{ marginBottom: '16px', color: '#a78bfa', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Briefcase size={20} /> AI Target Context
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div className="form-group">
                        <label className="form-label">Target Industry</label>
                        <select
                            className="form-input"
                            value={data.industry}
                            onChange={e => updateTopLevel('industry', e.target.value)}
                            style={{ backgroundColor: 'rgba(15, 23, 42, 0.8)' }}
                        >
                            <option>Technology</option>
                            <option>Finance & Banking</option>
                            <option>Healthcare</option>
                            <option>Creative & Arts</option>
                            <option>Marketing</option>
                            <option>Engineering</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Desired Role</label>
                        <input className="form-input" value={data.targetRole} onChange={e => updateTopLevel('targetRole', e.target.value)} placeholder="e.g. Senior Frontend Engineer" />
                    </div>
                </div>
            </div>

            {/* Personal Info */}
            <div className="card" style={{ padding: '24px' }}>
                <h3 style={{ marginBottom: '16px', color: 'var(--brand-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <User size={20} /> Personal Information
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input className="form-input" value={data.personal.fullName} onChange={e => updatePersonal('fullName', e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Current Job Title</label>
                        <input className="form-input" value={data.personal.jobTitle} onChange={e => updatePersonal('jobTitle', e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input className="form-input" value={data.personal.email} onChange={e => updatePersonal('email', e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Phone</label>
                        <input className="form-input" value={data.personal.phone} onChange={e => updatePersonal('phone', e.target.value)} />
                    </div>
                    <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                        <label className="form-label">Location</label>
                        <input className="form-input" value={data.personal.location} onChange={e => updatePersonal('location', e.target.value)} />
                    </div>
                    <div className="form-group" style={{ gridColumn: '1 / -1', marginBottom: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                            <label className="form-label" style={{ marginBottom: 0 }}>Professional Summary</label>
                            <button
                                className="btn btn-ghost"
                                style={{ padding: '0 8px', fontSize: '0.7rem', height: '24px' }}
                                onClick={() => handleRequestSuggestion('summary', 'summary', (val) => updatePersonal('summary', val))}
                            >
                                <Sparkles size={12} /> Suggest
                            </button>
                        </div>
                        <textarea className="form-textarea" value={data.personal.summary} onChange={e => updatePersonal('summary', e.target.value)} />
                        {activeSuggestion?.fieldId === 'summary' && (
                            <FieldAISuggestion
                                suggestion={activeSuggestion.content}
                                onAccept={activeSuggestion.onAccept}
                                onDiscard={() => setActiveSuggestion(null)}
                            />
                        )}
                    </div>
                </div>
            </div>

            {/* Experience */}
            <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h3 style={{ color: 'var(--brand-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Briefcase size={20} /> Work Experience
                    </h3>
                    <button className="btn btn-ghost" onClick={() => addArrayItem('experience', { company: '', role: '', startDate: '', endDate: '', description: '' })}>
                        <Plus size={16} /> Add Experience
                    </button>
                </div>

                {data.experience.map((exp, index) => (
                    <div key={exp.id} className="card" style={{ padding: '24px', marginBottom: '16px', position: 'relative' }}>
                        <div style={{ position: 'absolute', top: '16px', right: '16px', display: 'flex', gap: '4px' }}>
                            <button className="btn btn-ghost" style={{ padding: '4px' }} disabled={index === 0} onClick={() => moveItem('experience', index, 'up')}><ArrowUp size={14} /></button>
                            <button className="btn btn-ghost" style={{ padding: '4px' }} disabled={index === data.experience.length - 1} onClick={() => moveItem('experience', index, 'down')}><ArrowDown size={14} /></button>
                            <button className="btn btn-ghost" style={{ color: 'var(--danger)', padding: '4px' }} onClick={() => removeArrayItem('experience', exp.id)}><Trash2 size={16} /></button>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '8px' }}>
                            <div className="form-group">
                                <label className="form-label">Company</label>
                                <input className="form-input" value={exp.company} onChange={e => updateArray('experience', index, 'company', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Role</label>
                                <input className="form-input" value={exp.role} onChange={e => updateArray('experience', index, 'role', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Start Date</label>
                                <input className="form-input" placeholder="e.g. Jan 2020" value={exp.startDate} onChange={e => updateArray('experience', index, 'startDate', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">End Date</label>
                                <input className="form-input" placeholder="e.g. Present" value={exp.endDate} onChange={e => updateArray('experience', index, 'endDate', e.target.value)} />
                            </div>
                            <div className="form-group" style={{ gridColumn: '1 / -1', marginBottom: 0 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                                    <label className="form-label" style={{ marginBottom: 0 }}>Description (Achievements)</label>
                                    <button
                                        className="btn btn-ghost"
                                        style={{ padding: '0 8px', fontSize: '0.7rem', height: '24px' }}
                                        onClick={() => handleRequestSuggestion('experience', `exp-${exp.id}`, (val) => updateArray('experience', index, 'description', val))}
                                    >
                                        <Sparkles size={12} /> Suggest
                                    </button>
                                </div>
                                <textarea className="form-textarea" value={exp.description} onChange={e => updateArray('experience', index, 'description', e.target.value)} />
                                {activeSuggestion?.fieldId === `exp-${exp.id}` && (
                                    <FieldAISuggestion
                                        suggestion={activeSuggestion.content}
                                        onAccept={activeSuggestion.onAccept}
                                        onDiscard={() => setActiveSuggestion(null)}
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Projects */}
            <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h3 style={{ color: 'var(--brand-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Plus size={20} /> Projects
                    </h3>
                    <button className="btn btn-ghost" onClick={() => addArrayItem('projects', { title: '', link: '', description: '' })}>
                        <Plus size={16} /> Add Project
                    </button>
                </div>

                {data.projects.map((proj, index) => (
                    <div key={proj.id} className="card" style={{ padding: '24px', marginBottom: '16px', position: 'relative' }}>
                        <div style={{ position: 'absolute', top: '16px', right: '16px', display: 'flex', gap: '4px' }}>
                            <button className="btn btn-ghost" style={{ padding: '4px' }} disabled={index === 0} onClick={() => moveItem('projects', index, 'up')}><ArrowUp size={14} /></button>
                            <button className="btn btn-ghost" style={{ padding: '4px' }} disabled={index === data.projects.length - 1} onClick={() => moveItem('projects', index, 'down')}><ArrowDown size={14} /></button>
                            <button className="btn btn-ghost" style={{ color: 'var(--danger)', padding: '4px' }} onClick={() => removeArrayItem('projects', proj.id)}><Trash2 size={16} /></button>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '8px' }}>
                            <div className="form-group">
                                <label className="form-label">Project Title</label>
                                <input className="form-input" value={proj.title} onChange={e => updateArray('projects', index, 'title', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Link (optional)</label>
                                <input className="form-input" value={proj.link} onChange={e => updateArray('projects', index, 'link', e.target.value)} />
                            </div>
                            <div className="form-group" style={{ gridColumn: '1 / -1', marginBottom: 0 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                                    <label className="form-label" style={{ marginBottom: 0 }}>Key Achievements / Description</label>
                                    <button
                                        className="btn btn-ghost"
                                        style={{ padding: '0 8px', fontSize: '0.7rem', height: '24px' }}
                                        onClick={() => handleRequestSuggestion('project', `proj-${proj.id}`, (val) => updateArray('projects', index, 'description', val))}
                                    >
                                        <Sparkles size={12} /> Suggest
                                    </button>
                                </div>
                                <textarea className="form-textarea" value={proj.description} onChange={e => updateArray('projects', index, 'description', e.target.value)} />
                                {activeSuggestion?.fieldId === `proj-${proj.id}` && (
                                    <FieldAISuggestion
                                        suggestion={activeSuggestion.content}
                                        onAccept={activeSuggestion.onAccept}
                                        onDiscard={() => setActiveSuggestion(null)}
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Education */}
            <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h3 style={{ color: 'var(--brand-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <GraduationCap size={20} /> Education
                    </h3>
                    <button className="btn btn-ghost" onClick={() => addArrayItem('education', { school: '', degree: '', startDate: '', endDate: '' })}>
                        <Plus size={16} /> Add Education
                    </button>
                </div>

                {data.education.map((edu, index) => (
                    <div key={edu.id} className="card" style={{ padding: '24px', marginBottom: '16px', position: 'relative' }}>
                        <div style={{ position: 'absolute', top: '16px', right: '16px', display: 'flex', gap: '4px' }}>
                            <button className="btn btn-ghost" style={{ padding: '4px' }} disabled={index === 0} onClick={() => moveItem('education', index, 'up')}><ArrowUp size={14} /></button>
                            <button className="btn btn-ghost" style={{ padding: '4px' }} disabled={index === data.education.length - 1} onClick={() => moveItem('education', index, 'down')}><ArrowDown size={14} /></button>
                            <button className="btn btn-ghost" style={{ color: 'var(--danger)', padding: '4px' }} onClick={() => removeArrayItem('education', edu.id)}><Trash2 size={16} /></button>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '8px' }}>
                            <div className="form-group">
                                <label className="form-label">School / University</label>
                                <input className="form-input" value={edu.school} onChange={e => updateArray('education', index, 'school', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Degree</label>
                                <input className="form-input" value={edu.degree} onChange={e => updateArray('education', index, 'degree', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Start Year</label>
                                <input className="form-input" value={edu.startDate} onChange={e => updateArray('education', index, 'startDate', e.target.value)} />
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label">End Year</label>
                                <input className="form-input" value={edu.endDate} onChange={e => updateArray('education', index, 'endDate', e.target.value)} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Awards */}
            <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                    <h3 style={{ color: 'var(--brand-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Trophy size={20} /> Awards & Certifications
                    </h3>
                    <button className="btn btn-ghost" onClick={() => addArrayItem('awards', { title: '', issuer: '', date: '' })}>
                        <Plus size={16} /> Add Award
                    </button>
                </div>

                {data.awards.map((award, index) => (
                    <div key={award.id} className="card" style={{ padding: '24px', marginBottom: '16px', position: 'relative' }}>
                        <div style={{ position: 'absolute', top: '16px', right: '16px', display: 'flex', gap: '4px' }}>
                            <button className="btn btn-ghost" style={{ padding: '4px' }} disabled={index === 0} onClick={() => moveItem('awards', index, 'up')}><ArrowUp size={14} /></button>
                            <button className="btn btn-ghost" style={{ padding: '4px' }} disabled={index === data.awards.length - 1} onClick={() => moveItem('awards', index, 'down')}><ArrowDown size={14} /></button>
                            <button className="btn btn-ghost" style={{ color: 'var(--danger)', padding: '4px' }} onClick={() => removeArrayItem('awards', award.id)}><Trash2 size={16} /></button>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '8px' }}>
                            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                                <label className="form-label">Award / Certificate Title</label>
                                <input className="form-input" value={award.title} onChange={e => updateArray('awards', index, 'title', e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Issuer</label>
                                <input className="form-input" value={award.issuer} onChange={e => updateArray('awards', index, 'issuer', e.target.value)} />
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label">Date</label>
                                <input className="form-input" value={award.date} onChange={e => updateArray('awards', index, 'date', e.target.value)} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Skills */}
            <div className="card" style={{ padding: '24px', marginBottom: '40px' }}>
                <h3 style={{ marginBottom: '16px', color: 'var(--brand-primary)' }}>Skills</h3>
                <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label">Top Skills (comma separated)</label>
                    <textarea className="form-textarea" style={{ minHeight: '80px' }} value={data.skills} onChange={e => setData(prev => ({ ...prev, skills: e.target.value }))} />
                </div>
            </div>

        </div>
    );
};

export default ResumeForm;
