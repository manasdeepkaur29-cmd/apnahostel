import hostel1 from "@/assets/hostel-1.jpg";
import hostel2 from "@/assets/hostel-2.jpg";
import hostel3 from "@/assets/hostel-3.jpg";
import hostel4 from "@/assets/hostel-4.jpg";
import hostel5 from "@/assets/hostel-5.jpg";
import hostel6 from "@/assets/hostel-6.jpg";

export interface Hostel {
  id: string;
  name: string;
  ownerName: string;
  location: string;
  area: string;
  pricePerDay: number;
  image: string;
  rating: number;
  facilities: string[];
  foodServices: string[];
  type: "PG" | "Hostel";
  gender: "Male" | "Female" | "Unisex";
}

export const hostels: Hostel[] = [
  {
    id: "1",
    name: "Sunshine PG for Boys",
    ownerName: "Mr. Rajesh Kumar",
    location: "Sector 62, Noida",
    area: "Near Noida Electronic City Metro",
    pricePerDay: 450,
    image: hostel1,
    rating: 4.3,
    facilities: ["AC", "Wi-Fi", "Laundry", "Power Backup", "CCTV"],
    foodServices: ["Breakfast", "Lunch", "Dinner"],
    type: "PG",
    gender: "Male",
  },
  {
    id: "2",
    name: "Comfort Stay Hostel",
    ownerName: "Mrs. Priya Sharma",
    location: "Sector 18, Noida",
    area: "Near Atta Market",
    pricePerDay: 600,
    image: hostel2,
    rating: 4.6,
    facilities: ["AC", "Wi-Fi", "Gym", "Parking", "Housekeeping"],
    foodServices: ["Breakfast", "Dinner"],
    type: "PG",
    gender: "Female",
  },
  {
    id: "3",
    name: "Urban Nest Hostel",
    ownerName: "Mr. Amit Verma",
    location: "Sector 15, Noida",
    area: "Near Botanical Garden Metro",
    pricePerDay: 350,
    image: hostel3,
    rating: 4.1,
    facilities: ["Wi-Fi", "Power Backup", "Water Purifier", "Common TV"],
    foodServices: ["Breakfast", "Dinner"],
    type: "Hostel",
    gender: "Unisex",
  },
  {
    id: "4",
    name: "Royal PG Accommodation",
    ownerName: "Mr. Suresh Gupta",
    location: "Sector 63, Noida",
    area: "Near Fortis Hospital",
    pricePerDay: 700,
    image: hostel4,
    rating: 4.8,
    facilities: ["AC", "Wi-Fi", "Laundry", "Gym", "Parking", "CCTV", "Housekeeping"],
    foodServices: ["Breakfast", "Lunch", "Dinner", "Evening Snacks"],
    type: "PG",
    gender: "Male",
  },
  {
    id: "5",
    name: "Backpackers Hub Noida",
    ownerName: "Ms. Neha Singh",
    location: "Sector 37, Noida",
    area: "Near Sector 37 Market",
    pricePerDay: 300,
    image: hostel5,
    rating: 4.0,
    facilities: ["Wi-Fi", "Lockers", "Common Kitchen", "Power Backup"],
    foodServices: ["Breakfast"],
    type: "Hostel",
    gender: "Unisex",
  },
  {
    id: "6",
    name: "Green Valley PG",
    ownerName: "Mr. Vikash Yadav",
    location: "Sector 44, Noida",
    area: "Near Noida City Centre Metro",
    pricePerDay: 400,
    image: hostel6,
    rating: 4.2,
    facilities: ["Wi-Fi", "Power Backup", "Laundry", "Water Purifier"],
    foodServices: ["Breakfast", "Lunch", "Dinner"],
    type: "PG",
    gender: "Male",
  },
];
