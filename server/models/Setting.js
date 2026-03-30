const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema({
    // Site Identity
    siteName: { type: String, default: 'GUTECH' },
    siteTagline: { type: String, default: 'Ghazali University School of Technology' },
    seoDescription: { type: String, default: 'GUTECH offers BS Computer Science, BBA, and MS Islamic Banking & Finance programs in Karachi.' },

    // Contact Info
    contactEmail: { type: String, default: 'info@gutech.edu.pk' },
    admissionsEmail: { type: String, default: 'admissions@gutech.edu.pk' },
    contactPhone: { type: String, default: '+92 3114 488324' },
    whatsappNumber: { type: String, default: '923114488324' },
    address: { type: String, default: 'Plot #16, Sector 47, Korangi Creek Rd, Karachi 75190' },

    // Social Links
    socialLinks: {
        linkedin: { type: String, default: 'https://www.linkedin.com/company/gu-tech-ghazali-university-school-of-technology' },
        facebook: { type: String, default: 'https://www.facebook.com/gutech.official/' },
        instagram: { type: String, default: 'https://www.instagram.com/gutech.official/' },
        twitter: { type: String, default: '' },
    },

    // Site Controls
    maintenanceMode: { type: Boolean, default: false },
    alertBanner: {
        active: { type: Boolean, default: false },
        text: { type: String, default: '' },
        color: { type: String, default: 'bg-red-600' }
    },
    newsletterSyndication: { type: Boolean, default: true },
    staffEntryKey: { type: String, default: 'gutech2024' },

    // Admissions
    admissionsOpen: { type: Boolean, default: true },
    admissionsDeadline: { type: String, default: '' },
    applyUrl: { type: String, default: 'https://alghazaliuniversity.arpl.pk/registration_form.php' },

}, { timestamps: true });

module.exports = mongoose.model('Setting', settingSchema);
