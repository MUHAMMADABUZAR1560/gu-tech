import React from 'react';

export function TermsOfService() {
    return (
        <div className="max-w-4xl mx-auto px-6 py-20">
            <h1 className="text-4xl font-outfit font-black text-brand-navy mb-8">Terms of Service</h1>
            <div className="prose prose-brand max-w-none text-gray-600 space-y-6">
                <p>Last Updated: March 2024</p>
                <section>
                    <h2 className="text-2xl font-bold text-brand-navy mb-4">1. Acceptance of Terms</h2>
                    <p>By accessing the GUTECH website and portals, you agree to comply with our academic and digital policies. Use of our services is subject to these terms.</p>
                </section>
                <section>
                    <h2 className="text-2xl font-bold text-brand-navy mb-4">2. Academic Integrity</h2>
                    <p>Students must adhere to the highest standards of academic integrity. Any form of plagiarism or cheating will result in disciplinary action as per university regulations.</p>
                </section>
                <section>
                    <h2 className="text-2xl font-bold text-brand-navy mb-4">3. Use of Digital Resources</h2>
                    <p>University digital resources, including the IIC systems and student portals, must be used ethically and legally. Misuse of these resources leads to revoked access.</p>
                </section>
                <section>
                    <h2 className="text-2xl font-bold text-brand-navy mb-4">4. Limitation of Liability</h2>
                    <p>GUTECH is not liable for any direct or indirect damages arising from your use of this website or inability to access our online services.</p>
                </section>
            </div>
        </div>
    );
}
