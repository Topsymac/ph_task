import heroImg from '../assets/hero.jpeg'
import foodImg from '../assets/food.jpeg'
import calendarIcon from '../assets/calender.jpeg'
import boxIcon from '../assets/calender.jpeg'
import heatIcon from '../assets/calender.jpeg'
import swapIcon from '../assets/calender.jpeg'
import flavourIcon from '../assets/calender.jpeg'
import leafIcon from '../assets/calender.jpeg'
import clockIcon from '../assets/calender.jpeg'
import heartIcon from '../assets/calender.jpeg'

const data = {
  hero: {
    heading: "Our product is the best products",
    subheading: "We deliver fast, secure and free, all orders above $550.",
    ctaLabel: "Get Dinner Sorted",
    ctaUrl: "#order",
    trustLine: "Trusted by 1000s of Londoners weekly",
    image: heroImg
  },

  howItWorks: {
    title: "How it works",
    ctaLabel: "Get Dinner Sorted",
    ctaUrl: "#order",
    steps: [
      { icon: calendarIcon, title: "Choose your delivery day", description: "Wed / Fri" },
      { icon: boxIcon, title: "We cook & deliver", description: "One set menu. Four dishes. Two servings." },
      { icon: heatIcon, title: "Heat, Eat & Relax", description: "Oven to table in 30 min or microwave in minutes." },
      { icon: swapIcon, title: "Swap tips", description: "Pause or skip whenever you like." }
    ]
  },

  whyLoveUs: {
    title: "Why you'll love us",
    ctaLabel: "Get Dinner Sorted",
    ctaUrl: "#order",
    image: foodImg,
    benefits: [
      { icon: flavourIcon, title: "Flavour-first", description: "All curries made in house in small batches using house made spice blends – zero shortcuts." },
      { icon: leafIcon, title: "Lighter & fresher", description: "Comforting, modern Indian dishes designed for weeknights – no curry shame." },
      { icon: clockIcon, title: "Dinner, sorted", description: "One weekly menu – zero faff & ready when you are. Add sides whenever you want." },
      { icon: heartIcon, title: "Feel-good choices", description: "Reusable tins with everything cooked to order so there's zero waste." }
    ]
  },

  faqs: {
    title: "FAQs",
    items: [
      { question: "What is it?", answer: "A weekly delivery of fresh, Indian-inspired dinners – cooked by us, ready for you to heat and eat.", defaultOpen: true },
      { question: "How does it work?", answer: "Choose your delivery day, we cook and deliver, then you heat in the oven or microwave in minutes." },
      { question: "How much is it?", answer: "Pricing depends on your selected plan. Visit our menu page for current pricing." },
      { question: "Is this a subscription?", answer: "Yes, but you can pause or cancel anytime with no fees." },
      { question: "Are you a takeaway or a meal kit?", answer: "Neither! We are a ready-to-heat meal service. Everything is fully cooked – just heat and eat." }
    ]
  }
}

export default data