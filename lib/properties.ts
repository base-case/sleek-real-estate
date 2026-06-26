export type PropertyType = "apartment" | "house" | "villa" | "commercial";

export interface Property {
  id: number;
  type: PropertyType;
  size: string;
  title: string;
  location: string;
  beds: number;
  baths: number;
  price: string;
  tag: string;
  image: string;
}

const img = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

export const properties: Property[] = [
  {
    id: 1,
    type: "house",
    size: "212 m²",
    title: "Hillside Modern Villa",
    location: "Austin, TX",
    beds: 4,
    baths: 3,
    price: "$1,240,000",
    tag: "For sale",
    image: img("1564013799919-ab600027ffc6"),
  },
  {
    id: 2,
    type: "apartment",
    size: "74 m²",
    title: "Sunlit City Apartment",
    location: "Miami, FL",
    beds: 2,
    baths: 1,
    price: "$435,000",
    tag: "For sale",
    image: img("1502672260266-1c1ef2d93688"),
  },
  {
    id: 3,
    type: "house",
    size: "165 m²",
    title: "Suburban Family Home",
    location: "Denver, CO",
    beds: 3,
    baths: 2,
    price: "$612,000",
    tag: "For sale",
    image: img("1570129477492-45c003edd2be"),
  },
  {
    id: 4,
    type: "villa",
    size: "340 m²",
    title: "Poolside Luxury Villa",
    location: "Scottsdale, AZ",
    beds: 5,
    baths: 4,
    price: "$2,180,000",
    tag: "Featured",
    image: img("1613490493576-7fde63acd811"),
  },
  {
    id: 5,
    type: "apartment",
    size: "58 m²",
    title: "Minimalist Loft Studio",
    location: "Seattle, WA",
    beds: 1,
    baths: 1,
    price: "$318,500",
    tag: "For rent",
    image: img("1522708323590-d24dbb6b0267"),
  },
  {
    id: 6,
    type: "commercial",
    size: "420 m²",
    title: "Downtown Office Suite",
    location: "Chicago, IL",
    beds: 0,
    baths: 2,
    price: "$3,950/mo",
    tag: "For lease",
    image: img("1497366216548-37526070297c"),
  },
  {
    id: 7,
    type: "house",
    size: "198 m²",
    title: "Coastal Contemporary",
    location: "San Diego, CA",
    beds: 4,
    baths: 3,
    price: "$1,560,000",
    tag: "Featured",
    image: img("1512917774080-9991f1c4c750"),
  },
  {
    id: 8,
    type: "villa",
    size: "295 m²",
    title: "Garden Estate Villa",
    location: "Portland, OR",
    beds: 4,
    baths: 4,
    price: "$1,790,000",
    tag: "For sale",
    image: img("1600585154340-be6161a56a0c"),
  },
];

export const propertyFilters: { label: string; value: PropertyType | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Apartments", value: "apartment" },
  { label: "Houses", value: "house" },
  { label: "Villas", value: "villa" },
  { label: "Commercial", value: "commercial" },
];
