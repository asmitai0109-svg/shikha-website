import Link from 'next/link';
import NewsletterForm from '../../components/NewsletterForm';
import ScrollReveal from '../../components/ScrollReveal';

export const metadata = {
  title: 'About Shikha Patel',
  description: 'Learn more about Shikha Patel, Pharm.D student, and her mission to bring evidence-based health education to families.',
};

export default function About() {
  return (
    <main className="min-h-screen">
      {/* About Header */}
      <section className="hero pb-8">
        <span className="hero-eyebrow">The Mission</span>
        <h1 className="kinetic-head">
          <span className="line"><span>Why This</span></span>
          <span className="line"><span>Space Exists.</span></span>
        </h1>
        <p className="hero-sub">
          Bridging the gap between dense medical literature and the everyday decisions families make about their health.
        </p>
      </section>

      {/* Profile and Content section */}
      <section className="grid-section reveal pt-0">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          
          {/* Sidebar profile card */}
          <div className="card md:col-span-1">
            <div className="card-img h-4 bg-gradient-to-r from-red to-blue"></div>
            <div className="card-body bg-paper p-8">
              {/* Photo Placeholder */}
              <div className="w-full aspect-square bg-cream rounded-2xl border border-line flex flex-col items-center justify-center text-ink-soft mb-6 relative overflow-hidden">
                <span className="font-archivo font-extrabold text-lg">Shikha Patel</span>
                <span className="text-xs uppercase tracking-widest mt-1">Pharm.D Student</span>
                <div className="absolute inset-0 border-4 border-paper opacity-50 pointer-events-none rounded-2xl"></div>
              </div>
              
              <h3 className="font-archivo text-xl font-bold mb-2">Shikha Patel</h3>
              <p className="text-sm text-ink-soft mb-4">Pharm.D Candidate & Health Educator</p>
              
              <div className="text-xs space-y-2 pt-4 border-t border-line text-ink-soft">
                <div><strong>Focus:</strong> Pediatric Nutrition, Medication Safety, Health Literacy</div>
                <div><strong>Education:</strong> Doctor of Pharmacy Student</div>
              </div>
            </div>
          </div>

          {/* Main story */}
          <div className="md:col-span-2 bg-paper border border-line rounded-3xl p-8 md:p-12 text-left">
            <div className="prose">
              <h2>Hi, I'm Shikha.</h2>
              <p>
                As a Doctor of Pharmacy (Pharm.D) student, I spend my days analyzing medical research, clinical guidelines, and drug trials. But outside the classroom and clinical rotations, I noticed a worrying trend: the health information that actually reaches families is often over-simplified, sensationalized, or outright incorrect.
              </p>
              <p>
                Whether it's relatives recommending unverified home remedies, packaging labels making misleading health claims, or viral social media trends dictating children's diets, families are forced to navigate a sea of confusion.
              </p>
              <blockquote>
                "Good, life-shaping health information should never be a luxury, and it should never be complicated to find."
              </blockquote>
              <p>
                This space exists to translate complex medical literature into clear, actionable, evidence-based answers you can actually use. Here, curiosity meets clinical science. I review the literature, check the evidence, and outline what you need to know without the medical jargon.
              </p>
              <h3>My Content Philosophy</h3>
              <ul>
                <li><strong>Evidence-Backed:</strong> Every article is cross-referenced with medical research, clinical studies, and professional guidelines.</li>
                <li><strong>No Shortcuts:</strong> I explain the "why" behind health advice, giving you the knowledge to make informed decisions.</li>
                <li><strong>Independent & Transparent:</strong> Free from brand sponsorships or food marketing bias. Just honest health science.</li>
              </ul>
              
              <div className="mt-8 pt-8 border-t border-line">
                <Link href="/blog" className="btn-primary">
                  Begin reading the blog →
                </Link>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* Newsletter Signup Form */}
      <NewsletterForm />

      {/* Initialize Scroll Reveal Animations */}
      <ScrollReveal />
    </main>
  );
}
