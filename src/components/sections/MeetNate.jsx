import { useEffect, useRef, useState, lazy, Suspense } from 'react';
import { BOOKING_ON } from '../../config/booking';
import { useCalModal } from '../../context/CalModalContext';
import CTAButton from '../motion/CTAButton';
import { Instagram } from 'lucide-react';
import { NATE_INSTAGRAM } from '../../data/socialLinks';

// The signature path is large and sits below the fold, so it loads on its own.
const SignatureDraw = lazy(() => import('../features/SignatureDraw'));
import { useInView } from '../../hooks/useInView';
import { prefersReducedMotion } from '../../lib/motion';

// Who builds this. The person behind both doors, right after the doors and
// before the proof: a real photo of me in a tall frame (a slow push-in keeps
// it alive), a few lines in my own voice, and my signature writing itself in.
// Scroll motion comes from the page's useReveal through the data attributes.

export default function MeetNate() {
    const { openCalModal } = useCalModal();
    const sigRef = useRef(null);
    const [sign, setSign] = useState(prefersReducedMotion);
    const [mediaRef, mediaInView] = useInView('0px');

    // Sign once on screen; reduced motion shows the finished signature.
    useEffect(() => {
        if (prefersReducedMotion()) return;
        const el = sigRef.current;
        if (!el) return;
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setSign(true);
                io.disconnect();
            }
        }, { threshold: 0.6 });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <section id="meet-nate" className="scroll-mt-24 py-20 sm:py-28 md:py-32 px-5 sm:px-6 md:px-8 bg-[#0A0A0E]/60">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] gap-12 xl:gap-16 items-center">
                <div>
                    <span data-reveal className="block text-brand-accent uppercase tracking-[0.2em] font-mono text-xs sm:text-sm mb-4">
                        Who builds this
                    </span>
                    <h2 data-reveal="lines" className="text-3xl sm:text-4xl md:text-5xl font-sans font-light text-white leading-tight mb-7">
                        One builder, <span className="drama-text text-brand-accent">start to finish.</span>
                    </h2>
                    <div className="flex flex-col gap-5 text-white/65 text-base sm:text-lg font-light leading-relaxed">
                        <p data-reveal>
                            I am Nate Mamo, and I am based in Houston. I build the websites, run the AI SEO, and set up the reviews for local service businesses. For teams ready for more, I build the AI agents and the systems that run them.
                        </p>
                        <p data-reveal>
                            I am the lead developer and handle IT support for HealthCo, one of Houston&apos;s best specialty pharmacies.
                        </p>
                        <p data-reveal className="text-white text-lg sm:text-xl">
                            When you call, you get me. Not an account manager, not a ticket number.
                        </p>
                    </div>
                    <div data-reveal className="mt-9">
                        {BOOKING_ON && <CTAButton size="md" onClick={openCalModal} className="w-full sm:w-auto">
                            Book a Call With Me
                        </CTAButton>}
                        <a href={NATE_INSTAGRAM.href} target="_blank" rel="noopener noreferrer" aria-label={`Nate Mamo on Instagram, ${NATE_INSTAGRAM.handle}`} className="site-social-link mt-4">
                            <Instagram size={18} aria-hidden="true" />{NATE_INSTAGRAM.handle}
                        </a>
                    </div>
                </div>

                <div ref={sigRef} data-reveal="scale" className="nate-media mx-auto w-full max-w-[760px]">
                    <div className="nate-frame">
                        <div ref={mediaRef} data-tilt className="nate-portrait">
                            <picture>
                                <source srcSet="/images/nate-suit-900.webp" type="image/webp" />
                                <img
                                    src="/images/nate-suit-900.jpg"
                                    alt="Nate Mamo, founder of AI Automation Kings, at his desk"
                                    width="900"
                                    height="1125"
                                    loading="lazy"
                                    decoding="async"
                                    className="slow-zoom absolute inset-0 w-full h-full object-cover"
                                    style={{ objectPosition: '50% 50%', animationPlayState: mediaInView ? 'running' : 'paused' }}
                                />
                            </picture>
                            <div aria-hidden="true" className="nate-portrait-shade" />
                            <div className="nate-portrait-caption">
                                <span aria-hidden="true" className="mb-3 ml-auto block h-px w-6 bg-brand-accent/70" />
                                <p className="text-white font-medium text-sm sm:text-lg tracking-tight">Nate Mamo</p>
                                <p className="mt-1 font-mono text-[8px] sm:text-[9px] uppercase tracking-[0.22em] text-brand-accent/90">Houston, Texas</p>
                            </div>
                        </div>

                        <div aria-hidden="true" className="nate-signature pointer-events-none">
                            <Suspense fallback={null}>
                                <SignatureDraw draw={sign} strokeWidth={20} drawDuration={4.2} className="w-full h-auto" />
                            </Suspense>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
