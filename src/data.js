import Beautywomen from '../assets/Beautywomen.jpg';
import haircare from "../assets/haircare.webp";
import wellness from "../assets/wellness.webp";

import face from "../assets/face.jpg";
import face2 from "../assets/face2.jpg";
import faceoil3 from "../assets/faceoil3.jpg";
import faceoil7 from "../assets/faceoil7.jpg";
import body1 from "../assets/body1.jpg";
import body2 from "../assets/body2.jpg";
import hair1 from "../assets/hair1.jpg";
import hair2 from "../assets/hair2.avif";
import makeup from "../assets/makeup.jpg";
import makeup2 from "../assets/makeup2.jpg";

// HERO SLIDES
export const heroSlides = [
  {
    id: 1,
    image: Beautywomen,
    title: "Natural Glow Skincare",
    subtitle: "Enhance your beauty with organic skincare products",
    cta: "Shop Skincare",
    offerText: "Flat 30% OFF"
  },
  {
    id: 2,
    image: haircare,
    title: "Haircare Essentials",
    subtitle: "Strong and healthy hair",
    cta: "Explore Haircare",
    offerText: "20% OFF"
  },
  {
    id: 3,
    image: wellness,
    title: "Beauty & Wellness",
    subtitle: "Feel confident everyday",
    cta: "Discover Now",
    offerText: "25% OFF"
  },
];

// PRODUCTS
export const products = [
  { id: 1, name: "Vitamin C Serum", price: 499, category: "Skincare", subcategory: "Serums", image: faceoil3, offer: "20% OFF" },
  { id: 2, name: "Aloe Vera Gel", price: 199, category: "Skincare", subcategory: "Moisturizers", image: face, offer: "15% OFF" },
  { id: 3, name: "Face Cream", price: 349, category: "Skincare", subcategory: "Moisturizers", image: face2, offer: "10% OFF" },
  { id: 4, name: "Niacinamide Serum", price: 599, category: "Skincare", subcategory: "Serums", image: faceoil7, offer: "25% OFF" },

  { id: 5, name: "Hair Oil", price: 299, category: "Haircare", subcategory: "Hair Oil", image: hair1, offer: "20% OFF" },
  { id: 6, name: "Shampoo", price: 399, category: "Haircare", subcategory: "Shampoo", image: hair2, offer: "15% OFF" },

  { id: 7, name: "Body Lotion", price: 249, category: "Bodycare", subcategory: "Lotions", image: body1, offer: "10% OFF" },
  { id: 8, name: "Body Scrub", price: 349, category: "Bodycare", subcategory: "Scrubs", image: body2, offer: "20% OFF" },

  { id: 9, name: "Lipstick", price: 299, category: "Makeup", subcategory: "Lips", image: makeup, offer: "30% OFF" },
  { id: 10, name: "Foundation", price: 599, category: "Makeup", subcategory: "Face", image: makeup2, offer: "25% OFF" }
];

// CATEGORY
export const CATEGORY = {
  Skincare: ["Moisturizers", "Serums", "Face Wash"],
  Haircare: ["Shampoo", "Hair Oil"],
  Bodycare: ["Lotions", "Scrubs"],
  Makeup: ["Face", "Lips"]
};