import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Daftarkan plugin sekali untuk seluruh aplikasi.
gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
