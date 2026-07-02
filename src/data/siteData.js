// Centralized content for the Delizioso site.
// Swap image URLs for your own assets in production.
import BetranKomar from '../assets/Betran Komar.png'
import FerrySauwi from '../assets/Ferry Sauwi.png'
import IswanDracho from '../assets/Iswan Dracho.png'
import PopularMenuDish1 from '../assets/PopularMenu Dish1.png'
import PopularMenuDish2 from '../assets/PopularMenu Dish2.png'
import PopularMenuDish3 from '../assets/PopularMenu Dish3.png'
import PopularMenuDish4 from '../assets/PopularMenu Dish4.png'
import PopularMenuDish5 from '../assets/PopularMenu Dish5.png'
import PopularMenuDish6 from '../assets/PopularMenu Dish6.png'

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'About us', href: '#about' },
  { label: 'Order online', href: '#order' },
  { label: 'Reservation', href: '#reservation' },
  { label: 'Contact us', href: '#contact' },
]

export const menuCategories = ['All category', 'Dinner', 'Lunch', 'Dessert', 'Drink']

export const menuItems = [
  {
    id: 1,
    name: 'Spaghetti',
    price: 12.05,
    rating: 4,
    description: 'Lorem ipsum dolor sit amet, consectetur.',
    image:
      `${PopularMenuDish1}`
  },
  {
    id: 2,
    name: 'Gnocchi',
    price: 12.05,
    rating: 4,
    description: 'Lorem ipsum dolor sit amet, consectetur.',
    image:
      `${PopularMenuDish2}`
  },
  {
    id: 3,
    name: 'Rovioli',
    price: 12.05,
    rating: 4,
    description: 'Lorem ipsum dolor sit amet, consectetur.',
    image:
      `${PopularMenuDish3}`
  },
  {
    id: 4,
    name: 'Penne Alla Vodka',
    price: 12.05,
    rating: 4,
    description: 'Lorem ipsum dolor sit amet, consectetur.',
    image:
      `${PopularMenuDish4}`
  },
  {
    id: 5,
    name: 'Risoto',
    price: 12.05,
    rating: 4,
    description: 'Lorem ipsum dolor sit amet, consectetur.',
    image:
      `${PopularMenuDish5}`
  },
  {
    id: 6,
    name: 'Splitza Signature',
    price: 12.05,
    rating: 4,
    description: 'Lorem ipsum dolor sit amet, consectetur.',
    image:
      `${PopularMenuDish6}`
  },
]

export const chefs = [
  {
    id: 1,
    name: 'Betran Komar',
    role: 'Head chef',
    image:`${BetranKomar}`
  },
      
  {
    id: 2,
    name: 'Ferry Sauwi',
    role: 'Chef',
    image:
      `${FerrySauwi}`
  },
  {
    id: 3,
    name: 'Iswan Dracho',
    role: 'Chef',
    image:
      `${IswanDracho}`
  },
]

export const testimonials = [
  {
    id: 1,
    name: 'Starla Virgoun',
    role: 'Financial advisor',
    quote:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Facilisis ultricies at eleifend proin. Congue nibh nulla ultricies nec quam.',
    avatar:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
  },
]

export const openHours = {
  days: 'Monday-Sunday',
  lunch: '11:00am-02:00pm',
  dinner: '04:00pm-09:00pm',
}

export const footerLinks = {
  page: [
    { label: 'Home', href: '#home' },
    { label: 'Menu', href: '#menu' },
    { label: 'Order online', href: '#order' },
    { label: 'Catering', href: '#catering' },
    { label: 'Reservation', href: '#reservation' },
  ],
  information: [
    { label: 'About us', href: '#about' },
    { label: 'Testimonial', href: '#testimonials' },
    { label: 'Event', href: '#event' },
  ],
}

export const contactInfo = {
  address: '3247 Johnson Ave, Bronx, NY 10463, United States',
  email: 'delizioso@gmail.com',
  phone: '+123 4567 890',
}
