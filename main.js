import AOS from 'aos';
import 'aos/dist/aos.css';
import { 
  createIcons, 
  Menu, 
  Calculator, 
  ShoppingCart, 
  Layout, 
  Wrench, 
  Search, 
  Activity, 
  Award, 
  TrendingDown, 
  ShieldCheck, 
  Factory, 
  Layers, 
  Beef, 
  FlaskConical, 
  MapPin, 
  Phone, 
  Mail 
} from 'lucide';

// Initialize Lucide Icons
createIcons({
  icons: {
    Menu,
    Calculator,
    ShoppingCart,
    Layout,
    Wrench,
    Search,
    Activity,
    Award,
    TrendingDown,
    ShieldCheck,
    Factory,
    Layers,
    Beef,
    FlaskConical,
    MapPin,
    Phone,
    Mail
  }
});

// Initialize AOS (Animate On Scroll)
AOS.init({
  duration: 1000,
  easing: 'ease-in-out',
  once: true,
  mirror: false
});

// Sticky Header Logic
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle (Minimalist)
const menuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        // Toggle mobile menu visibility
        // For simplicity in this demo, we'll just toggle a class or console.log
        // In a real project, we'd have a mobile-specific CSS class
        console.log('Mobile menu toggled');
    });
}

// Smooth Scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Contact Form Submission (Mock Logic)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(contactForm);
        console.log('Form Submitted:', Object.fromEntries(formData));
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });
}
