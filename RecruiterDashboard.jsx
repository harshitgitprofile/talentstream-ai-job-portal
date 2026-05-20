import React, { useState, useEffect } from 'react';

export default function RecruiterDashboard({ jobId = 1 }) {
    const [applicants, setApplicants] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:5000/api/jobs/${jobId}/applicants`)
            .then((res) => {
                if (!res.ok) throw new Error('Failed to retrieve structured pipeline.');
                return res.json();
            })
            .then((data) => {
                setApplicants(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, [jobId]);

    const getBadgeStyle = (score) => {
        if (score >= 80) return 'bg-green-100 text-green-800 border-green-300';
        if (score >= 50) return 'bg-yellow-100 text-yellow-800 border-yellow-300';
        return 'bg-red-100 text-red-800 border-red-300';
    };

    if (loading) return <div className="p-8 text-center text-gray-600 font-semibold">Parsing Candidate Metrics...</div>;
    if (error) return <div className="p-8 text-center text-red-600 font-semibold">Error: {error}</div>;

    return (
        <div className="max-w-6xl mx-auto p-6 bg-gray-50 rounded-xl shadow-md mt-6">
            <div className="border-b border-gray-200 pb-4 mb-6">
                <h2 className="text-2xl font-bold text-gray-800">TalentStream Pipeline</h2>
                <p className="text-sm text-gray-500 mt-1">Applications sorted automatically by AI match accuracy</p>
            </div>

            {applicants.length === 0 ? (
                <div className="text-center py-12 text-gray-400">No candidate documents received for this profile yet.</div>
            ) : (
                <div className="overflow-x-auto rounded-lg border border-gray-200 shadow bg-white">
                    <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                        <thead className="bg-gray-100 text-xs uppercase font-semibold text-gray-700 tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Applicant Name</th>
                                <th className="px-6 py-4">Email Coordinates</th>
                                <th className="px-6 py-4 text-center">AI Match Score</th>
                                <th className="px-6 py-4">File Source</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 text-gray-700">
                            {applicants.map((candidate) => (
                                <tr key={candidate.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-gray-900">{candidate.name}</td>
                                    <td className="px-6 py-4 text-gray-600">{candidate.email}</td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`px-3 py-1.5 rounded-full text-xs font-bold border ${getBadgeStyle(candidate.ai_match_score)}`}>
                                            {candidate.ai_match_score}% Match
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <a 
                                            href={`http://localhost:5000/${candidate.resume_url}`} 
                                            target="_blank" 
                                            rel="noreferrer"
                                            className="text-blue-600 hover:text-blue-800 underline font-medium"
                                        >
                                            View Resume (PDF)
                                        </a>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}