/**
 * Site photos and logos with their alt text (carried over from the WordPress media library).
 * A page can override alt where the context calls for different wording.
 */
import logo from '../assets/images/logo.png';
import service1 from '../assets/images/service-1.jpg';
import service3 from '../assets/images/service-3.jpg';
import bgHero from '../assets/images/bg-hero.jpg';
import nickHeadshot from '../assets/images/nick-headshot.png';
import homepageHero from '../assets/images/homepage-hero.jpg';
import nickKenzieDogs from '../assets/images/nick-kenzie-dogs.jpg';
import trx from '../assets/images/trx.png';
import keiser from '../assets/images/keiser.png';
import rugd from '../assets/images/rugd.png';
import gymHero from '../assets/images/gym-hero.jpg';
import gymHero1 from '../assets/images/gym-hero-1.jpg';
import focusedWorkout from '../assets/images/focused-workout.jpg';
import njb2 from '../assets/images/njb-2.jpg';
import bookingHero from '../assets/images/booking-hero-1.jpg';
import contactHero from '../assets/images/contact-hero3.jpg';

export const images = {
  logo: { src: logo, alt: 'NJB Training logo featuring a red hexagon icon with a key and bold red and grey text, representing the personal training brand based in Mount Pleasant, SC.' },
  service1: { src: service1, alt: '' },
  service3: { src: service3, alt: '' },
  bgHero: { src: bgHero, alt: 'Group fitness class participants using resistance bands overhead in a lively workout at NJB Training studio in Mount Pleasant, South Carolina.' },
  nickHeadshot: { src: nickHeadshot, alt: 'Personal trainer wearing a black athletic cap and Nike shirt, representing NJB Training in Mount Pleasant, South Carolina.' },
  homepageHero: { src: homepageHero, alt: "Exterior sign for RUG'D Training gym surrounded by greenery, representing the Mount Pleasant facility where NJB Training clients work out." },
  nickKenzieDogs: { src: nickKenzieDogs, alt: 'Man and woman standing on grass beside a lake with two dogs, capturing the friendly, active lifestyle associated with NJB Training in Mount Pleasant, SC.' },
  trx: { src: trx, alt: 'TRX logo in black letters on yellow background representing suspension training equipment used by NJB Training in Mount Pleasant, SC for functional workouts.' },
  keiser: { src: keiser, alt: 'Keiser logo representing a leading fitness equipment brand partner of NJB Training in Mount Pleasant, South Carolina.' },
  rugd: { src: rugd, alt: "RUG'D Training logo on transparent background representing the strength and conditioning gym where NJB Training sessions take place in Mount Pleasant, SC." },
  gymHero: { src: gymHero, alt: "Row of dumbbells and weight benches inside Rug'd Training studio in Mount Pleasant, SC, showcasing the free weight area where NJB Training personal training sessions are held." },
  gymHero1: { src: gymHero1, alt: "Row of treadmills in a spacious modern gym at Rug'd Training in Mount Pleasant, South Carolina, used for personal training sessions." },
  focusedWorkout: { src: focusedWorkout, alt: "Older female client performing a resistance band row exercise at a personal training gym with red squat racks, demonstrating one-on-one training at Rug'd Training in Mount Pleasant, South Carolina." },
  njb2: { src: njb2, alt: "Woman performing a functional training exercise using a resistance band in a personal training gym, with weight racks and equipment in the background at Rug'd Training in Mount Pleasant, South Carolina." },
  bookingHero: { src: bookingHero, alt: 'Wide view of a modern personal training studio in Mount Pleasant, South Carolina, featuring stationary bikes, strength equipment and weight racks at NJB Training.' },
  contactHero: { src: contactHero, alt: '' },
};

export type ImageKey = keyof typeof images;
