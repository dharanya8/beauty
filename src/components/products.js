
import Beautywomen from "../assets/images/Beautywomen.jpg";
import wellness from "../assets/images/wellness.webp";
import haircare from "../assets/images/haircare.webp";
import alaveragel from "../assets/images/alaveragel.jpg";
import faceoil2 from "../assets/images/faceoil2.avif";
import facecream from "../assets/images/facecream.jpg";
import faceoil7 from "../assets/images/faceoil7.jpg";
import body1 from "../assets/images/body1.jpg";
import massager from "../assets/images/massager.jpg";
import hair1 from "../assets/images/hair1.jpg";
import hairoil2 from "../assets/images/hairoil2.jpg";
import hairoil5 from "../assets/images/hairoil5.jpg";
import hairoil6 from "../assets/images/hairoil6.webp";
import hairoil4 from "../assets/images/hairoil4.jpg";
import shampoo from "../assets/images/shampoo.jpg";
import lipsticks from "../assets/images/lipsticks.jpg";
import foundation from "../assets/images/foundation.jpg";
import faceoil1 from "../assets/images/faceoil1.jpg";
import faceoil4 from "../assets/images/faceoil4.webp";
import faceoil6 from "../assets/images/faceoil6.avif";
import serum2 from "../assets/images/serum2.webp";
import serum4 from "../assets/images/serum4.png";
import aloevera3 from "../assets/images/aloever3.jpg";
import serum1 from "../assets/images/serum1.jpeg";
import cream1 from "../assets/images/cream1.jpg";
import cream4 from "../assets/images/cream4.webp";
import cream5 from "../assets/images/cream5.webp";
import cream6 from "../assets/images/cream6.jpg";
import vitaminserum1 from "../assets/images/vitaminserum1.webp";
import vitaminserum2 from "../assets/images/vitaminserum2.jpg";
import vitaminserum4 from "../assets/images/vitaminserum4.webp";
import shampoo2 from "../assets/images/sampoo2.jpg";
import shampoo3 from "../assets/images/sampoo3.webp";
import shampoo4 from "../assets/images/sampoo4.webp";
import shampoo5 from "../assets/images/sampoo5.jpg";
import lotion1 from "../assets/images/lotion1.png";
import lotion2 from "../assets/images/lotion2.jpg";
import lotion3 from "../assets/images/lotion3.webp";
import lotion4 from "../assets/images/lotion4.webp";
import lotion5 from "../assets/images/lotion5.webp";
import massager1 from "../assets/images/massager1.webp";
import massager2 from "../assets/images/massager2.webp";
import massager3 from "../assets/images/massager3.jpg";
import massager4 from "../assets/images/massager4.jpg";
import aloevera2 from "../assets/images/aloevera2.jpg";
import hairoil7 from "../assets/images/hairoil7.webp";
import sampoo6 from "../assets/images/sampoo6.webp";
import  massager5 from "../assets/images/massager5.webp";
import lipstick1 from "../assets/images/lipstick1.jpg";
import foundation2 from "../assets/images/foundation2.webp";
export const products = [
  
  { id: 1, name: " Radiance Glow Serum", price: 499, category: "Skincare", subcategory: "Serums", images:[serum1,serum4], offer: "20% OFF",explanation: "Brightens dull skin and gives instant glow." },
  { id: 2, name: " Aloe vera Gel", price: 199, category: "Skincare", subcategory: "Moisturizers", images: [alaveragel,aloevera2], offer: "15% OFF",explanation:"Soothes and hydrates the skin with natural aloe." },
  { id: 3, name: "Natural Face Cream", price: 349, category: "Skincare", subcategory: "Moisturizers", images: [facecream,cream1], offer: "10% OFF",explanation:"Leaves your skin soft, smooth, and glowing." },
  { id: 4, name: "Vitamin C Boost Serum", price: 599, category: "Skincare", subcategory: "Serums", images: [faceoil7,faceoil6], offer: "25% OFF", explanation:"Improves skin texture and fights pigmentation."},

  { id: 5, name: "Herbal Hair Oil", price: 299, category: "Haircare", subcategory: "Hair Oil", images: [hair1,hairoil7], offer: "20% OFF",explanation:"Enriched with natural herbs to nourish deeply."},
  { id: 6, name: "Herbal Shampoo", price: 399, category: "Haircare", subcategory: "Shampoo", images: [shampoo,sampoo6], offer: "15% OFF",explanation:"Made with natural herbal  for gentle cleansing." },

  { id: 7, name: "Bodycare Lotion", price: 249, category: "Bodycare", subcategory: "Lotions", images: [body1,lotion1,], offer: "10% OFF",explanation:"Deeply hydrates and nourishes your skin all day." },
  { id: 8, name: "Glow Touch Massager", price: 349, category: "Bodycare", subcategory: "Scrubs", images: [massager,massager5,], offer: "20% OFF",explanation:"Gently massages skin to improve blood circulation ."},

  { id: 9, name: "Royal Matte Lipstick", price: 299, category: "Makeup", subcategory: "Lips", images: [lipsticks,lipstick1], offer: "30% OFF",explanation:"Delivers rich, color with a smooth matte finish." },
  { id: 10, name: "Flawless Finish Foundation", price: 599, category: "Makeup", subcategory: "Face", images: [foundation,foundation2], offer: "25% OFF",explanation:"Gives a smooth, even skin tone with a natural finish." },
];

export const CATEGORY_SUBCATEGORIES = {
  // Existing categories
  Categories: [
    "Serum",
    "Creams",
    "Face Oil",
    "Hair Oil",
    "Lipsticks",
  ],
};

// Hero Slides with Offer Text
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

// Carousel Slides with Offer Text
export const Categoryslides = [
  { id: 1, name: "serum", image: faceoil1, offer: "Up to 30% OFF" },
  { id: 2, name: "creams", image: facecream, offer: "20% OFF" },
  { id: 3, name: "face oil", image: faceoil4, offer: "25% OFF" },
  { id: 4, name: "Hair oil", image: faceoil6, offer: "15% OFF" },
  { id: 5, name: "Lipsticks", image: lipsticks, offer: "20% OFF" },

];
export const relatedProductsData = [
  {
    id: 101,
    name: "Luxury Serum",
    type: "serum",
    category: "Skincare",
    image: serum4,       
    newImage: serum1,
    price: 2999
  },
  {
    id: 102,
    name: "Organic Oil",
    category: "Skincare",
    image: faceoil2,
    newImage: faceoil7,
    price: 1999
  },
  {
    id: 103,
    name: "Herbal Cream",
    category: "Skincare",
    image: cream4,
    newImage: cream1,
    price: 2499
  },
  {
    id: 104,
    name: "Glow Face Pack",
    category: "Skincare",
    image: aloevera2,
    newImage: aloevera3,
    price: 1499
  }
];