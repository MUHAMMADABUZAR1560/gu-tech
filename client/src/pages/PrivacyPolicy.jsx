import React from 'react';

export function PrivacyPolicy() {
    return (
        <div className="max-w-4xl mx-auto px-6 py-20">
            <h1 className="text-4xl font-outfit font-black text-brand-navy mb-8">Privacy Policy</h1>
            <div className="prose prose-brand max-w-none text-gray-600 space-y-6">
                <p>Last Updated: March 2024</p>
                <section>
                    <h2 className="text-2xl font-bold text-brand-navy mb-4">1. Information We Collect</h2>
                    <p>GUTECH collects personal information when you apply for admission, use our online portals, or contact us. This may include your name, contact details, academic history, and financial information for fee processing.</p>
                </section>
                <section>
                    <h2 className="text-2xl font-bold text-brand-navy mb-4">2. How We Use Your Information</h2>
                    <p>We use your information to provide educational services, process admissions, maintain academic records, and communicate university updates. We do not sell your personal data to third parties.</p>
                </section>
                <section>
                    <h2 className="text-2xl font-bold text-brand-navy mb-4">3. Security</h2>
                    <p>We implement industry-standard security measures to protect your data. However, no method of transmission over the internet is 100% secure.</p>
                </section>
                <section>
                    <h2 className="text-2xl font-bold text-brand-navy mb-4">4. Contact Us</h2>
                    <p>If you have questions about this policy, please contact us at <a href="mailto:privacy@gutech.edu.pk" className="text-brand-gold hover:underline">privacy@gutech.edu.pk</a>.</p>
                </section>
            </div>
        </div>
    );
}
