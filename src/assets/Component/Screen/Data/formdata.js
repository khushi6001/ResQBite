export const donateFoodFields = [
  {
    label: "Food Name",
    name: "foodName",
    type: "text",
    placeholder: "Enter food name",
  },
  {
    label: "Food Type",
    name: "foodType",
    type: "select",
    options: ["Veg", "Non-Veg"],
  },
  {
    label: "Quantity",
    name: "quantity",
    type: "text",
    placeholder: "e.g. 20 Plates",
  },
  {
    label: "Available Until",
    name: "availableUntil",
    type: "datetime-local",
  },
  {
    label: "Pickup Address",
    name: "pickupAddress",
    type: "text",
    placeholder: "Enter pickup address",
  },
  {
    label: "Food Image",
    name: "foodImage",
    type: "file",
  },
  {
    label: "Description",
    name: "description",
    type: "textarea",
    placeholder: "Describe the food",
  },
  {
    label: "Contact Number",
    name: "contactNumber",
    type: "tel",
    placeholder: "Enter contact number",
  },
  
];
import {
  FaLeaf,
  FaHandsHelping,
  FaShieldAlt,
  FaClock,
  FaUsers,
  FaMapMarkedAlt,
} from "react-icons/fa";

import {
  FaUtensils,
  FaSearch,
  FaTruck,
  FaHeart,
} from "react-icons/fa";

export const howItWorks = [
  {
    id: 1,
    icon: FaUtensils,
    title: "Donate Food",
    description:
      "Restaurants, hotels, events, and individuals can donate fresh surplus food through our platform.",
  },
  {
    id: 2,
    icon: FaSearch,
    title: "Food is Verified",
    description:
      "Our team verifies the food details, quantity, and freshness before making it available.",
  },
  {
    id: 3,
    icon: FaTruck,
    title: "Pickup & Delivery",
    description:
      "Volunteers or NGOs collect the food and deliver it safely to people in need.",
  },
  {
    id: 4,
    icon: FaHeart,
    title: "Make an Impact",
    description:
      "Every donation helps reduce food waste and brings smiles to families and communities.",
  },
];

