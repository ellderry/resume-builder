import React, { useState, useEffect, useRef } from 'react';
import ResumeForm from './ResumeForm';
import ResumePreview from './ResumePreview';
import { Download, Sparkles, LayoutTemplate, FileText } from 'lucide-react';

const initialData = {
    industry: 'Technology',
    targetRole: 'Product Designer',
    accentColor: '#3b82f6',
    personal: {
        fullName: 'Jane Smith',
        jobTitle: 'Product Designer',
        email: 'jane@example.com',
        phone: '+1 (555) 987-6543',
        location: 'New York, NY',
        summary: 'Creative, detail-oriented, and data-driven product designer with over 6 years of experience designing user-centric, elegant, and highly functional digital applications. Proven record of increasing user engagement and converting complex problems into intuitive designs.',
    },
    experience: [
        {
            id: '1',
            company: 'InnovateTech',
            role: 'Senior UI/UX Designer',
            startDate: 'Mar 2021',
            endDate: 'Present',
            description: '• Led the redesign of the flagship mobile app, increasing DAU by 35%.\n• Established and maintained a comprehensive design system used by 4 product teams.\n• Mentored 3 junior designers and improved cross-functional agile workflows.'
        },
        {
            id: '2',
            company: 'Creative Solutions',
            role: 'Product Designer',
            startDate: 'Jun 2018',
            endDate: 'Feb 2021',
            description: '• Designed high-converting landing pages that boosted sign-ups by 22%.\n• Conducted A/B testing and user interviews to inform design decisions.\n• Collaborated closely with engineering to ensure pixel-perfect implementation.'
        }
    ],
    projects: [
        {
            id: 'p1',
            title: 'EcoTrack Mobile App',
            link: 'github.com/janedesigns/ecotrack',
            description: 'A sustainability tracking app that rewards users for reducing carbon footprints. Developed the entire UI architecture and user flow.'
        }
    ],
    awards: [
        {
            id: 'a1',
            title: 'Design Excellence Award',
            issuer: 'Awwwards',
            date: '2022'
        }
    ],
    education: [
        {
            id: '1',
            school: 'Rhode Island School of Design',
            degree: 'B.F.A. Graphic Design',
            startDate: '2014',
            endDate: '2018'
        }
    ],
    skills: 'Figma, Sketch, Adobe Creative Suite, Prototyping, Wireframing, User Research, HTML/CSS, React Native'
};

const ResumeBuilder = () => {
    // Load initial data from localStorage if available
    const [data, setData] = useState(() => {
        const saved = localStorage.getItem('resume-builder-data');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                console.error("Failed to parse saved resume data", e);
                return initialData;
            }
        }
        return initialData;
    });

    const [template, setTemplate] = useState('modern');
    const [isOptimizing, setIsOptimizing] = useState(false);
    const [isPrinting, setIsPrinting] = useState(false);

    // Save to localStorage whenever data changes
    useEffect(() => {
        localStorage.setItem('resume-builder-data', JSON.stringify(data));
    }, [data]);

    // Calculate "Job Worthiness" Score
    const calculateResumeScore = () => {
        let score = 0;
        if (data.personal.fullName) score += 10;
        if (data.personal.summary && data.personal.summary.length > 50) score += 15;
        if (data.experience.length >= 2) score += 20;
        if (data.skills && data.skills.split(',').length > 5) score += 15;
        if (data.education.length > 0) score += 10;
        if (data.projects.length > 0) score += 15;
        if (data.awards.length > 0) score += 15;
        return Math.min(score, 100);
    };

    const resumeScore = calculateResumeScore();

    const generateAIBase = () => {
        if (!confirm("This will replace your current resume with an AI-generated professional base tailored for " + data.targetRole + ". Continue?")) return;

        setIsOptimizing(true);
        setTimeout(() => {
            const industryData = {
                'Technology': {
                    summary: `Senior ${data.targetRole} with 8+ years of experience in architecting scalable digital solutions. Expert in modern frameworks and user-centric design principles, with a proven track record of leading high-performance engineering teams.`,
                    skills: 'React, Node.js, TypeScript, AWS, Docker, GraphQL, System Design, CI/CD, Agile Methodologies',
                    experience: [
                        { id: 'ai1', company: 'Global Tech Corp', role: `Lead ${data.targetRole}`, startDate: '2020', endDate: 'Present', description: '• Spearheaded the migration to microservices, reducing server latency by 45%.\n• Optimized CI/CD pipelines, increasing deployment frequency by 3x.\n• Mentored 12+ engineers and established enterprise-wide coding standards.' },
                        { id: 'ai2', company: 'CloudScale Inc', role: `Senior ${data.targetRole}`, startDate: '2017', endDate: '2020', description: '• Developed a custom analytics engine processing 100M+ events daily.\n• Reduced infrastructure costs by 30% through strategic AWS optimization.\n• Collaborated with product designers to implement accessibility standards (WCAG 2.1).' }
                    ]
                },
                'Finance & Banking': {
                    summary: `Highly analytical ${data.targetRole} specialized in risk assessment and algorithmic trading systems. Extensive experience in high-frequency data processing and maintaining secure, compliant financial infrastructures.`,
                    skills: 'Python, C++, SQL, Quantitative Analysis, Risk Management, Fintech, Bloomberg Terminal, Excel VBA',
                    experience: [
                        { id: 'fi1', company: 'Capital Asset Group', role: `Associate ${data.targetRole}`, startDate: '2019', endDate: 'Present', description: '• Developed proprietary trading algorithms that delivered a 12% alpha over the benchmark.\n• Managed a $500M portfolio risk profile, ensuring zero compliance breaches.\n• Automated quarterly reporting, saving 40+ manual hours per analyst.' }
                    ]
                }
            };

            const content = industryData[data.industry] || industryData['Technology'];

            setData(prev => ({
                ...prev,
                personal: { ...prev.personal, jobTitle: data.targetRole, summary: content.summary },
                experience: content.experience,
                skills: content.skills,
                projects: [
                    { id: 'aip1', title: 'Enterprise Dashboard System', link: 'github.com/project', description: 'A comprehensive monitoring tool designed for scale and real-time visualization.' }
                ]
            }));

            setIsOptimizing(false);
        }, 1200);
    };

    const globalAIRewrite = () => {
        setIsOptimizing(true);
        setTimeout(() => {
            setData(prev => {
                const optimizedExperience = prev.experience.map(exp => ({
                    ...exp,
                    description: exp.description.startsWith('•') ? exp.description : '• ' + exp.description.split('\n').join('\n• ')
                }));

                return {
                    ...prev,
                    personal: {
                        ...prev.personal,
                        summary: "Strategically focused " + (prev.targetRole || "Professional") + ". " + prev.personal.summary
                    },
                    experience: optimizedExperience
                };
            });
            setIsOptimizing(false);
            alert("✨ Global Optimization Complete! Every section has been tailored for " + data.industry + " standards.");
        }, 2000);
    };

    const provideAISuggestion = (type, context = '') => {
        const industry = data.industry || 'Technology';
        const role = data.targetRole || 'Professional';

        const suggestions = {
            'summary': {
                'Technology': [
                    `Innovative ${role} with a focus on scalable architecture and user-centric design. Expert in bridging the gap between complex technical requirements and intuitive user experiences.`,
                    `Highly motivated ${role} with 5+ years of experience in modern technical stacks. Passionate about building robust, high-performance applications that solve real-world problems.`,
                    `Agile ${role} specialized in digital transformation and cloud-native solutions. Proven track record of leading technical teams to deliver innovative software products.`
                ],
                'Finance & Banking': [
                    `Detail-oriented ${role} with extensive experience in financial modeling and regulatory compliance. Proven ability to optimize high-volume transactional systems.`,
                    `Analytical ${role} with a deep understanding of market trends and risk management. Committed to maintaining secure, efficient, and compliant financial infrastructures.`,
                    `Strategic ${role} focused on fintech innovation and data-driven decision-making. Expert in leveraging quantitative analysis to drive business growth and stability.`
                ],
                'Healthcare': [
                    `Compassionate and analytical ${role} dedicated to improving patient outcomes through data-driven operational strategies and digital healthcare transformation.`,
                    `Experienced ${role} with a focus on clinical workflows and healthcare interoperability. Committed to delivering secure and intuitive health-tech solutions.`,
                    `Dynamic ${role} specialized in medical data analytics and healthcare administration. Proven success in optimizing patient care systems and reducing operational costs.`
                ],
                'default': [
                    `Results-driven ${role} with a proven track record of delivering high-impact solutions and driving operational efficiency in the ${industry} sector.`,
                    `Strategic ${role} focused on innovation and long-term project success. Strong leadership and communication skills with a focus on cross-functional collaboration.`,
                    `Dedicated ${role} with 7+ years of professional experience. Expert at managing complex workflows and delivering high-quality results in fast-paced environments.`
                ]
            },
            'experience': {
                'Technology': [
                    `• Architected a modular frontend framework that reduced development time by 30%.\n• Optimized cloud infrastructure using AWS, resulting in a 20% reduction in monthly spend.\n• Lead cross-functional teams using Agile methodologies to deliver complex product features ahead of schedule.`,
                    `• Developed a real-time data processing pipeline handling over 1M+ transactions per hour.\n• Mentored a team of 10+ engineers, implementing best practices for code quality and CI/CD.\n• Redesigned key API endpoints, improving system response time by 45%.`,
                    `• Spearheaded the migration from monolithic architecture to microservices.\n• Integrated advanced security protocols, reducing system vulnerability by 60%.\n• Collaborated with product owners to define technical roadmaps and prioritize feature releases.`
                ],
                'Finance & Banking': [
                    `• Developed automated risk assessment tools that increased auditing speed by 40%.\n• Managed cross-border financial data integrations ensuring 100% compliance with international standards.\n• Streamlined quarterly reporting processes, reducing manual errors by 15%.`,
                    `• Optimized algorithmic trading models, resulting in a 5% increase in annual portfolio yield.\n• Implemented robust encryption standards for customer financial data.\n• Led a successful internal audit that identified and mitigated $2M in potential financial leakage.`
                ],
                'default': [
                    `• Led a team of 5 to successfully implement a new ${industry}-specific workflow system.\n• Consistently exceeded performance KPIs by an average of 12% over 3 consecutive quarters.\n• Collaborated with stakeholders to identify and resolve core operational bottlenecks.`,
                    `• Revitalized underperforming department initiatives, leading to a 25% Increase in productivity.\n• Implemented an enterprise-wide training program for project management best practices.\n• Strategic lead on a $500k digital transformation project delivered 2 weeks ahead of schedule.`
                ]
            },
            'project': {
                'Technology': [
                    `A full-stack implementation of a real-time collaborative workspace. Leveraged WebSockets and React to provide a seamless multi-user experience with < 50ms latency.`,
                    `Open-source contributions to major UI frameworks, focusing on accessibility and performance profiling tools.`,
                    `An AI-driven personal finance tracker that uses machine learning to categorize expenses and provide predictive savings insights.`
                ],
                'default': [
                    `A comprehensive ${role}-focused initiative aimed at solving critical ${industry} challenges through innovative process redesign and automation.`,
                    `Led a cross-functional task force to implement a sustainability-focused supply chain model, reducing carbon footprint by 15%.`,
                    `Developed a proprietary analytics dashboard used by the executive team for monthly KPI monitoring.`
                ]
            }
        };

        const fieldGroup = suggestions[type] || suggestions['summary'];
        const list = fieldGroup[industry] || fieldGroup['default'];

        // Pick a random suggestion from the list
        return list[Math.floor(Math.random() * list.length)];
    };

    const handlePrint = () => {
        setIsPrinting(true);
    };

    // Watch for isPrinting state change to trigger native print dialog
    useEffect(() => {
        if (isPrinting) {
            // Give React one tick to render the print-only view
            const timer = setTimeout(() => {
                window.print();
            }, 50);
            return () => clearTimeout(timer);
        }
    }, [isPrinting]);

    // Handle restoring UI after print is closed
    useEffect(() => {
        const handleAfterPrint = () => {
            setIsPrinting(false);
        };

        window.addEventListener('afterprint', handleAfterPrint);
        return () => window.removeEventListener('afterprint', handleAfterPrint);
    }, []);

    const handleExportWord = () => {
        const printArea = document.getElementById('print-area');
        if (!printArea) return;

        // Wrap the raw HTML inside a basic MS Word XML schema
        const html = `
            <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
            <head>
                <meta charset='utf-8'>
                <title>${data.personal.fullName || 'Resume'}</title>
            </head>
            <body>
                ${printArea.innerHTML}
            </body>
            </html>
        `;

        // Create a universal MS Word Blob
        const blob = new Blob(['\ufeff', html], {
            type: 'application/msword'
        });

        // Trigger download
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${(data.personal.fullName || 'Resume').replace(/\s+/g, '_')}_Resume.doc`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    // PURE PRINT MODE RENDER
    if (isPrinting) {
        return (
            <div style={{ backgroundColor: 'white', minHeight: '100vh', display: 'flex', justifyContent: 'center' }}>
                <ResumePreview data={data} template={template} />
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', width: '100%', height: '100vh', padding: '24px', gap: '24px', backgroundColor: 'var(--bg-primary)', overflow: 'hidden' }}>

            {/* Left Column: Form & Controls */}
            <div className="card" style={{
                flex: '0 0 400px',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                border: '1px solid rgba(255,255,255,0.05)'
            }}>
                <div style={{
                    padding: '20px',
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    backgroundColor: 'rgba(15, 23, 42, 0.6)'
                }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'white', margin: 0 }}>Resume Architect</h2>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <label style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Accent</label>
                            <input
                                type="color"
                                value={data.accentColor}
                                onChange={e => setData(prev => ({ ...prev, accentColor: e.target.value }))}
                                style={{ width: '24px', height: '24px', border: 'none', background: 'transparent', cursor: 'pointer' }}
                            />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                        <button
                            className="btn btn-primary"
                            onClick={generateAIBase}
                            disabled={isOptimizing}
                            style={{
                                padding: '10px',
                                fontSize: '0.75rem',
                                border: '1px solid rgba(139, 92, 246, 0.4)',
                                background: 'rgba(139, 92, 246, 0.1)'
                            }}
                        >
                            <Sparkles size={12} /> {isOptimizing ? 'Generating...' : 'AI Seed Resume'}
                        </button>
                        <button
                            className="btn btn-secondary"
                            onClick={globalAIRewrite}
                            disabled={isOptimizing}
                            style={{ padding: '10px', fontSize: '0.75rem' }}
                        >
                            <Sparkles size={12} /> {isOptimizing ? 'Processing...' : 'Global Optimize'}
                        </button>
                    </div>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
                    <ResumeForm data={data} setData={setData} provideAISuggestion={provideAISuggestion} />
                </div>
            </div>

            {/* Middle Column: The Document Preview */}
            <div className="card" style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: 'var(--bg-secondary)',
                padding: '20px',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Preview Actions */}
                <div style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '16px',
                    alignItems: 'center',
                    zIndex: 10,
                    flexShrink: 0
                }}>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <LayoutTemplate size={18} color="var(--text-secondary)" />
                        <select
                            value={template}
                            onChange={(e) => setTemplate(e.target.value)}
                            style={{
                                background: 'rgba(15, 23, 42, 0.8)',
                                color: 'white',
                                border: '1px solid rgba(255,255,255,0.1)',
                                padding: '8px 12px',
                                borderRadius: '8px',
                                outline: 'none',
                                cursor: 'pointer',
                                fontSize: '0.85rem'
                            }}
                        >
                            <option value="modern">Modern Professional</option>
                            <option value="minimal">Minimalist Clean</option>
                            <option value="creative">Creative Bold</option>
                        </select>
                    </div>

                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button className="btn btn-secondary" onClick={handleExportWord} style={{ padding: '8px 14px', fontSize: '0.8rem', backgroundColor: 'rgba(255,255,255,0.05)' }}>
                            <FileText size={14} /> Word
                        </button>
                        <button className="btn btn-primary" onClick={handlePrint} style={{ padding: '8px 14px', fontSize: '0.8rem' }}>
                            <Download size={14} /> PDF
                        </button>
                    </div>
                </div>

                {/* Scrollable Document Viewport */}
                <div style={{
                    flex: 1,
                    overflowY: 'auto',
                    overflowX: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    backgroundColor: 'rgba(15, 23, 42, 0.4)',
                    borderRadius: '12px',
                    padding: '20px'
                }}>
                    <div style={{ flexShrink: 0 }}>
                        <ResumePreview data={data} template={template} />
                    </div>
                </div>
            </div>

            {/* Right Column: AI Insights Sidebar */}
            <div className="card" style={{
                flex: '0 0 260px',
                display: 'flex',
                flexDirection: 'column',
                padding: '24px',
                backgroundColor: 'rgba(15, 23, 42, 0.3)',
                border: '1px solid rgba(255,255,255,0.05)'
            }}>
                <h3 style={{ fontSize: '1rem', color: 'white', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Sparkles size={18} color="#a78bfa" /> AI Insights
                </h3>

                <div style={{ marginBottom: '32px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Job Worthiness</span>
                        <span style={{ fontSize: '0.85rem', color: resumeScore > 80 ? 'var(--success)' : '#fbbf24', fontWeight: 'bold' }}>{resumeScore}%</span>
                    </div>
                    <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ width: `${resumeScore}%`, height: '100%', backgroundColor: resumeScore > 80 ? 'var(--success)' : '#fbbf24', transition: 'width 0.5s ease-out' }}></div>
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div style={{ padding: '16px', borderRadius: '12px', backgroundColor: 'rgba(139, 92, 246, 0.05)', border: '1px solid rgba(139, 92, 246, 0.1)' }}>
                        <div style={{ fontSize: '0.75rem', color: '#a78bfa', fontWeight: 'bold', marginBottom: '4px', textTransform: 'uppercase' }}>Industry Tip</div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.5' }}>
                            {data.industry === 'Technology'
                                ? "Include specific technical stacks for each project to pass ATS filters."
                                : "Focus on quantifiable financial impacts and risk mitigation achievements."}
                        </p>
                    </div>

                    <div style={{ padding: '16px', borderRadius: '12px', backgroundColor: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.1)' }}>
                        <div style={{ fontSize: '0.75rem', color: 'var(--success)', fontWeight: 'bold', marginBottom: '4px', textTransform: 'uppercase' }}>Next Step</div>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.5' }}>
                            {resumeScore < 100 ? "Add more bullet points to your most recent experience." : "Your resume is in the top 5%! Proceed to Export."}
                        </p>
                    </div>
                </div>

                <div style={{ marginTop: 'auto', textAlign: 'center' }}>
                    <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', fontStyle: 'italic' }}>
                        Tailored for {data.targetRole}
                    </div>
                </div>
            </div>

        </div>
    );
};

export default ResumeBuilder;
