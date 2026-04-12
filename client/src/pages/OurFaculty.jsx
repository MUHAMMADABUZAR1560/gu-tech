import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { User, GraduationCap, Mail, ExternalLink, Link as LinkIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const STATIC_FACULTY = [
    { name: 'Mufti Ehsan Waquar', title: 'Vice Chancellor', department: 'Leadership', specialization: 'MBA Banking & Finance, IoBM; MA Economics, University of Karachi', link: 'https://www.gutech.edu.pk/mufti-ehsan-waquar', image: 'https://static.wixstatic.com/media/a93df4_0a20edb9142741a5ac0c1fa4dc41e647~mv2.png/v1/crop/x_0,y_0,w_1200,h_1200/fill/w_400,h_400,al_c,q_85,usm_0.66_1.00_0.01/Mufti-Ehsan-Waqar-01.png' },
    { name: 'Dr. Zeeshan Ahmed', title: 'Pro Chancellor', department: 'Leadership', specialization: 'PhD, Mississippi State University, USA; MBA, IBA, Pakistan; CPA', link: 'https://www.gutech.edu.pk/dr-zeeshan-ahmed', image: 'https://static.wixstatic.com/media/db6d86_a91007684e5a4cbb9e643929983769ab~mv2.jpg/v1/fill/w_400,h_400,al_c,q_80,usm_0.66_1.00_0.01/Dr_edited_edited.jpg' },
    { name: 'Dr. Sajid Bashir', title: 'Dean, Management & Informatics', department: 'Management', specialization: 'PhD, MAJU; MS, MAJU; MBA, IIUI, Pakistan', link: 'https://www.gutech.edu.pk/dr-sajid-bashir', image: 'https://static.wixstatic.com/media/db6d86_9eea12cae3da4367954be08a1cce26f8~mv2.jpg/v1/fill/w_400,h_400,al_c,q_80,usm_0.66_1.00_0.01/Dr_edited_edited.jpg' },
    { name: 'Dr. Jawaid Abdul Ghani', title: 'Professor', department: 'Computer Science', specialization: 'PhD, University of Pennsylvania, USA; BS, MIT, USA', link: 'https://www.gutech.edu.pk/dr-jawaid-ghani', image: 'https://static.wixstatic.com/media/db6d86_e0517c78fd8344a5807080fa3d58e323~mv2.jpg/v1/fill/w_400,h_400,al_c,q_80,usm_0.66_1.00_0.01/Dr_edited_edited_edited_edited.jpg' },
    { name: 'Dr. Rauf Ahmed S. Malick', title: 'Professor / Chairman Computer Science', department: 'Computer Science', specialization: 'PhD, KU; M. Phil, KU; BS, SSUET, Pakistan', link: 'https://www.gutech.edu.pk/dr-rauf-malick', image: 'https://static.wixstatic.com/media/db6d86_4c5a55b638764fc28eff6e4d4f755a41~mv2.jpg/v1/fill/w_400,h_400,al_c,q_80,usm_0.66_1.00_0.01/Dr_edited.jpg' },
    { name: 'Dr. Muhammad Shahzad', title: 'Assistant Professor', department: 'Computer Science', specialization: 'PhD, FAST NUCES; Visiting Scientist at University of Lancaster, UK', link: 'https://www.gutech.edu.pk/dr-muhammad-shahzad', image: 'https://static.wixstatic.com/media/a93df4_8d7fffd132194ea59713220a6843ee39~mv2.jpg/v1/crop/x_95,y_105,w_1449,h_1424/fill/w_400,h_400,al_c,q_80,usm_0.66_1.00_0.01/Dr_%20Shahzad%202-34.jpg' },
    { name: 'Dr. Basharat Javed', title: 'Director GELC & Associate Professor', department: 'Management', specialization: 'PhD, CUST; MS, MAJU, Pakistan', link: 'https://www.gutech.edu.pk/dr-basharat-javed', image: 'https://static.wixstatic.com/media/db6d86_ddbdd0eb6fb24ba09052ff9ee2ad0d20~mv2.jpg/v1/fill/w_400,h_400,al_c,q_80,usm_0.66_1.00_0.01/Dr_edited_edited.jpg' },
    { name: 'Dr. Arif Iqbal Rana', title: 'Professor', department: 'Business', specialization: 'PhD, Rensselaer Polytechnic Institute; MSc, Purdue; BS, Georgia Tech', link: 'https://www.gutech.edu.pk/dr-arif-rana', image: 'https://static.wixstatic.com/media/db6d86_a846b9b25ffd4df58bd567f927d3c2eb~mv2.jpg/v1/fill/w_400,h_400,al_c,q_80,usm_0.66_1.00_0.01/Dr_edited_edited.jpg' },
    { name: 'Twaha Ahmed Minai', title: 'Senior Lecturer', department: 'Computer Science', specialization: 'MSC, KU; M. Phil CS, KU; MSCS, MAJU', link: 'https://www.gutech.edu.pk/twaha-ahmed', image: 'https://static.wixstatic.com/media/a93df4_dec1504919834451835f9d62fc088109~mv2.png/v1/crop/x_12,y_0,w_2376,h_2376/fill/w_400,h_400,al_c,q_85,usm_0.66_1.00_0.01/Twaha.png' },
    { name: 'Dr. Khubaib Ahmed', title: 'Associate Professor', department: 'Computer Science', specialization: 'PhD, DHA Suffa University; M.Phil, SZABIST', link: 'https://www.gutech.edu.pk/dr-khubaib-ahmed', image: 'https://static.wixstatic.com/media/a93df4_cef14560c9ab41cea3d771cce74af350~mv2.png/v1/fill/w_400,h_400,al_c,q_85,usm_0.66_1.00_0.01/Dr%20Khubaib.png' },
    { name: 'Dr. Muhammad Haris Mirza', title: 'Assistant Professor', department: 'Management', specialization: 'PhD in Marketing, KU; MS, Hamdard University', link: 'https://www.gutech.edu.pk/dr-muhammad-haris-mirza', image: 'https://static.wixstatic.com/media/a93df4_4109b5f42da24b7ea37deeebb42de41e~mv2.jpg/v1/fill/w_400,h_400,al_c,q_80,usm_0.66_1.00_0.01/Dr_%20Haris.jpg' },
    { name: 'Dr. Samra Javed', title: 'Associate Professor & Director ORIC', department: 'Research', specialization: 'PhD, IoBM; MPhil, SZABIST, Pakistan', link: 'https://www.gutech.edu.pk/dr-samra-javed', image: 'https://static.wixstatic.com/media/a93df4_09e49d8439a143f4905c18be496bbbf7~mv2.jpg/v1/fill/w_400,h_400,al_c,q_80,usm_0.66_1.00_0.01/Dr_edited.jpg' },
    { name: 'Dr. Imran Majeed', title: 'Assistant Professor & Program Coordinator', department: 'Business', specialization: 'PhD in Islamic Finance, INCEIF, Malaysia; MS Economics, IBA', link: 'https://www.gutech.edu.pk/dr-imran-majeed', image: 'https://static.wixstatic.com/media/a93df4_45688b8649524c2599cad9afb03e1490~mv2.png/v1/crop/x_0,y_5,w_2400,h_2365/fill/w_400,h_400,al_c,q_85,usm_0.66_1.00_0.01/Imran%20Majeed.png' },
    { name: 'Syed Taloot Momin', title: 'Lab Instructor', department: 'Computer Science', specialization: 'Expertise in UAVs design; BS Computer Science, FAST-NUCES', link: 'https://www.gutech.edu.pk/syed-taloot-momin', image: 'https://static.wixstatic.com/media/a93df4_8c2fed59e15141149221d90ec41fe7da~mv2.jpeg/v1/fill/w_400,h_400,al_c,q_80,usm_0.66_1.00_0.01/WhatsApp%20Image%202025-06-23%20at%202_25_52%20PM.jpeg' },
];

export function OurFaculty() {
    const ref = useRef(null);
    const [faculty, setFaculty] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFaculty = async () => {
            try {
                const res = await fetch('/api/faculty');
                const data = await res.json();
                if (data.success && data.data.length > 0) {
                    setFaculty(data.data);
                } else {
                    // Fall back to static data if DB is empty
                    setFaculty(STATIC_FACULTY);
                }
            } catch (err) {
                setFaculty(STATIC_FACULTY);
            } finally {
                setLoading(false);
            }
        };
        fetchFaculty();
    }, []);

    useEffect(() => {
        if (loading) return;
        const ctx = gsap.context(() => {
            gsap.fromTo('.faculty-card',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.faculty-grid', start: 'top 80%' } }
            );
        }, ref);
        return () => ctx.revert();
    }, [loading]);

    const displayFaculty = faculty;

    return (
        <div ref={ref} className="w-full bg-brand-light">
            <section className="section-navy relative overflow-hidden text-center">
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/90 to-transparent z-10" />
                <img
                    src="https://static.wixstatic.com/media/ae9530_a174fa9e8b9f4fba81671ea6443a57c1~mv2.jpg"
                    alt="Faculty Hero"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-20"
                />
                <div className="relative z-20 max-w-4xl mx-auto">
                    <span className="block w-12 h-1 bg-brand-gold rounded-full mx-auto mb-4" />
                    <h1 className="text-white mb-6 uppercase">Our Faculty</h1>
                    <p className="text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
                        A distinguished faculty drawn from the world's leading academic institutions, bringing unparalleled expertise to guide students towards excellence.
                    </p>
                </div>
            </section>

            {/* Faculty Grid */}
            <section className="py-12 md:py-24 faculty-grid px-6">
                <div className="max-w-[1340px] mx-auto">
                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[1,2,3,4,5,6].map(i => (
                                <div key={i} className="animate-pulse bg-white rounded-2xl h-64 border border-gray-100" />
                            ))}
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
                            {displayFaculty.map((member, i) => (
                                <div key={member._id || i} className="faculty-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-[box-shadow,transform] duration-300 border border-gray-100 group relative">
                                    <div className="h-48 sm:h-56 bg-gray-100 relative flex items-center justify-center overflow-hidden">
                                        {member.image ? (
                                            <img
                                                src={member.image}
                                                alt={member.name}
                                                referrerPolicy="no-referrer"
                                                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                            />
                                        ) : (
                                            <div className="flex flex-col items-center gap-2">
                                                <User size={48} className="text-gray-300" />
                                                <span className="text-xs text-gray-400 font-medium">{member.name}</span>
                                            </div>
                                        )}
                                        {/* Subtle bottom gradient for department badge readability */}
                                        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/60 to-transparent z-10" />
                                        <div className="absolute bottom-2 left-2 z-20">
                                            <div className="bg-brand-gold text-white text-[8px] sm:text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded inline-block">
                                                {member.department || 'Faculty'}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-3 sm:p-7">
                                        <h3 className="text-sm sm:text-xl font-outfit font-bold text-brand-navy mb-0.5 sm:mb-1 group-hover:text-brand-gold transition-colors line-clamp-1">{member.name}</h3>
                                        <p className="text-brand-gold font-bold text-[10px] sm:text-sm mb-2 sm:mb-4">{member.title}</p>
                                        <div className="space-y-2 pt-2 sm:pt-4 border-t border-gray-100">
                                            <div className="flex items-start gap-2">
                                                <GraduationCap size={12} className="text-gray-400 shrink-0 mt-0.5" />
                                                <p className="text-gray-500 text-[10px] sm:text-sm leading-tight line-clamp-2">{member.specialization}</p>
                                            </div>
                                            {member.link && (
                                                <div className="pt-1">
                                                    <a href={member.link} target="_blank" rel="noreferrer" className="text-brand-navy text-[10px] sm:text-sm font-bold flex items-center gap-1 hover:text-brand-gold transition-colors">
                                                        Profile <ExternalLink size={10} />
                                                    </a>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="absolute bottom-0 left-0 h-0.5 bg-brand-gold w-0 group-hover:w-full transition-all duration-500" />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Join Us CTA */}
            <section className="py-20 bg-white border-t border-gray-100 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-outfit font-black text-brand-navy mb-4">Want to Join Our Distinguished Team?</h2>
                    <p className="text-gray-600 mb-8 max-w-xl mx-auto">We are always looking for exceptional scholars and industry practitioners.</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a href="mailto:careers@gutech.edu.pk" className="bg-brand-navy text-white px-8 py-3 rounded-xl font-bold hover:bg-black transition-colors">
                            Apply for Faculty
                        </a>
                        <Link to="/careers" className="border border-brand-navy text-brand-navy px-8 py-3 rounded-xl font-bold hover:bg-brand-navy hover:text-white transition-colors">
                            View All Vacancies
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
