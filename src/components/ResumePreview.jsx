const ResumePreview = ({ data, template = 'modern' }) => {

    // Style configurations based on template
    const styles = {
        modern: {
            fontFamily: "'Inter', sans-serif",
            headerBg: 'transparent',
            headerColor: '#0f172a',
            accent: data.accentColor || '#3b82f6',
            border: '#e2e8f0',
            headerLayout: 'flex-start',
            headerAlign: 'left',
            nameSize: '28px',
            pillBg: '#f1f5f9'
        },
        minimal: {
            fontFamily: "system-ui, -apple-system, sans-serif",
            headerBg: 'transparent',
            headerColor: '#111827',
            accent: data.accentColor || '#111827',
            border: '#e5e7eb',
            headerLayout: 'center',
            headerAlign: 'center',
            nameSize: '32px',
            pillBg: 'transparent',
            pillBorder: '1px solid #d1d5db'
        },
        creative: {
            fontFamily: "'Outfit', 'Inter', sans-serif",
            headerBg: data.accentColor || '#8b5cf6',
            headerColor: 'white',
            accent: data.accentColor || '#8b5cf6',
            border: 'transparent',
            headerLayout: 'flex-start',
            headerAlign: 'left',
            nameSize: '36px',
            pillBg: '#ede9fe'
        }
    };

    const currentStyle = styles[template] || styles.modern;

    return (
        <div
            id="print-area"
            style={{
                width: '100%',
                maxWidth: '210mm',
                minHeight: '297mm',
                backgroundColor: 'white',
                boxShadow: 'var(--shadow-lg)',
                color: '#1e293b',
                fontFamily: currentStyle.fontFamily,
                position: 'relative',
                margin: '0 auto',
                textAlign: 'left' // Reset alignment for preview
            }}
        >
            {/* Header Area */}
            <header style={{
                backgroundColor: currentStyle.headerBg,
                padding: template === 'creative' ? '40px 40px 32px 40px' : '40px 40px 24px 40px',
                borderBottom: template === 'modern' ? `4px solid ${currentStyle.accent}` : template === 'minimal' ? `1px solid ${currentStyle.border}` : 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: currentStyle.headerLayout
            }}>
                <h1 style={{
                    fontSize: template === 'creative' ? '48px' : template === 'minimal' ? '42px' : '36px',
                    margin: '0 0 12px 0',
                    color: currentStyle.headerColor,
                    fontWeight: '700',
                    letterSpacing: template === 'creative' ? '-0.02em' : 'normal',
                    lineHeight: '1.1'
                }}>
                    {data.personal.fullName || 'Your Name'}
                </h1>
                <div style={{
                    fontSize: '20px',
                    color: template === 'creative' ? 'rgba(255,255,255,0.9)' : currentStyle.accent,
                    fontWeight: '500',
                    marginBottom: '20px'
                }}>
                    {data.personal.jobTitle || 'Job Title'}
                </div>

                <div style={{
                    display: 'flex',
                    gap: '16px',
                    fontSize: '15px',
                    color: template === 'creative' ? 'rgba(255,255,255,0.8)' : '#64748b',
                    flexWrap: 'wrap',
                    justifyContent: currentStyle.headerAlign
                }}>
                    {data.personal.email && <span>{data.personal.email}</span>}
                    {data.personal.phone && <span>• {data.personal.phone}</span>}
                    {data.personal.location && <span>• {data.personal.location}</span>}
                </div>
            </header>

            {/* Content Area */}
            <div style={{ padding: template === 'creative' ? '32px 40px' : '24px 40px' }}>

                {/* Summary */}
                {data.personal.summary && (
                    <section style={{ marginBottom: '32px' }}>
                        <h2 style={{ fontSize: '18px', textTransform: 'uppercase', color: currentStyle.accent, letterSpacing: '2px', fontWeight: '700', marginBottom: '12px', borderBottom: template !== 'creative' ? `2px solid ${currentStyle.border}` : 'none', paddingBottom: '6px' }}>
                            Profile
                        </h2>
                        <p style={{ fontSize: '16px', lineHeight: '1.7', color: '#1e293b' }}>
                            {data.personal.summary}
                        </p>
                    </section>
                )}

                {/* Experience */}
                {data.experience.length > 0 && (
                    <section style={{ marginBottom: '32px' }}>
                        <h2 style={{ fontSize: '18px', textTransform: 'uppercase', color: currentStyle.accent, letterSpacing: '2px', fontWeight: '700', marginBottom: '20px', borderBottom: template !== 'creative' ? `2px solid ${currentStyle.border}` : 'none', paddingBottom: '6px' }}>
                            Professional Experience
                        </h2>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                            {data.experience.map(exp => (
                                <div key={exp.id} style={{ pageBreakInside: 'avoid' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px' }}>
                                        <h3 style={{ fontSize: '18px', fontWeight: '700', margin: 0, color: '#0f172a' }}>{exp.role}</h3>
                                        <span style={{ fontSize: '15px', color: '#475569', fontWeight: '600' }}>
                                            {exp.startDate} {exp.endDate ? `- ${exp.endDate}` : ''}
                                        </span>
                                    </div>
                                    <div style={{ fontSize: '16px', fontWeight: '700', color: template === 'creative' ? '#475569' : currentStyle.accent, marginBottom: '12px' }}>
                                        {exp.company}
                                    </div>
                                    {exp.description && (
                                        <div style={{ fontSize: '16px', lineHeight: '1.7', color: '#1e293b', whiteSpace: 'pre-line' }}>
                                            {exp.description}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Projects */}
                {data.projects && data.projects.length > 0 && (
                    <section style={{ marginBottom: '32px' }}>
                        <h2 style={{ fontSize: '18px', textTransform: 'uppercase', color: currentStyle.accent, letterSpacing: '2px', fontWeight: '700', marginBottom: '20px', borderBottom: template !== 'creative' ? `2px solid ${currentStyle.border}` : 'none', paddingBottom: '6px' }}>
                            Featured Projects
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            {data.projects.map(proj => (
                                <div key={proj.id} style={{ pageBreakInside: 'avoid' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px' }}>
                                        <h3 style={{ fontSize: '18px', fontWeight: '700', margin: 0, color: '#0f172a' }}>{proj.title}</h3>
                                        {proj.link && <span style={{ fontSize: '14px', color: currentStyle.accent, fontWeight: '500' }}>{proj.link}</span>}
                                    </div>
                                    <p style={{ fontSize: '16px', lineHeight: '1.7', color: '#1e293b', margin: 0 }}>
                                        {proj.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Education */}
                {data.education.length > 0 && (
                    <section style={{ marginBottom: '32px' }}>
                        <h2 style={{ fontSize: '18px', textTransform: 'uppercase', color: currentStyle.accent, letterSpacing: '2px', fontWeight: '700', marginBottom: '20px', borderBottom: template !== 'creative' ? `2px solid ${currentStyle.border}` : 'none', paddingBottom: '6px' }}>
                            Education
                        </h2>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {data.education.map(edu => (
                                <div key={edu.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', pageBreakInside: 'avoid' }}>
                                    <div>
                                        <h3 style={{ fontSize: '18px', fontWeight: '700', margin: '0 0 6px 0', color: '#0f172a' }}>{edu.degree}</h3>
                                        <div style={{ fontSize: '16px', color: '#1e293b', fontWeight: '500' }}>{edu.school}</div>
                                    </div>
                                    <span style={{ fontSize: '15px', color: '#475569', fontWeight: '600' }}>
                                        {edu.startDate} {edu.endDate ? `- ${edu.endDate}` : ''}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Awards */}
                {data.awards && data.awards.length > 0 && (
                    <section style={{ marginBottom: '32px' }}>
                        <h2 style={{ fontSize: '18px', textTransform: 'uppercase', color: currentStyle.accent, letterSpacing: '2px', fontWeight: '700', marginBottom: '20px', borderBottom: template !== 'creative' ? `2px solid ${currentStyle.border}` : 'none', paddingBottom: '6px' }}>
                            Awards & Honors
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {data.awards.map(award => (
                                <div key={award.id} style={{ display: 'flex', justifyContent: 'space-between', pageBreakInside: 'avoid' }}>
                                    <div>
                                        <h3 style={{ fontSize: '17px', fontWeight: '700', margin: '0 0 4px 0', color: '#0f172a' }}>{award.title}</h3>
                                        <div style={{ fontSize: '15px', color: '#475569' }}>{award.issuer}</div>
                                    </div>
                                    <span style={{ fontSize: '15px', color: '#475569', fontWeight: '600' }}>{award.date}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills */}
                {data.skills && (
                    <section>
                        <h2 style={{ fontSize: '18px', textTransform: 'uppercase', color: currentStyle.accent, letterSpacing: '2px', fontWeight: '700', marginBottom: '20px', borderBottom: template !== 'creative' ? `2px solid ${currentStyle.border}` : 'none', paddingBottom: '6px' }}>
                            Skills & Expertise
                        </h2>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                            {data.skills.split(',').map((skill, index) => {
                                const trimmed = skill.trim();
                                if (!trimmed) return null;
                                return (
                                    <span key={index} style={{
                                        backgroundColor: template === 'creative' ? 'rgba(0,0,0,0.05)' : currentStyle.pillBg,
                                        border: currentStyle.pillBorder || `1px solid ${currentStyle.border}`,
                                        color: '#334155',
                                        padding: '6px 16px',
                                        borderRadius: '6px',
                                        fontSize: '15px',
                                        fontWeight: '600'
                                    }}>
                                        {trimmed}
                                    </span>
                                );
                            })}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default ResumePreview;
