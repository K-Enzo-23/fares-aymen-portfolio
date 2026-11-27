// Add a `live` URL to a project only when a real deployment exists.
export const projects = [
  {
    name: "Natours — Tours Booking Platform",
    type: "Backend Development Project",
    stack: ["Node.js", "Express.js", "MongoDB", "Pug", "RESTful APIs", "Stripe"],
    description: [
      "Natours is a tour booking platform built with Node.js, Express, and MongoDB, combining RESTful APIs with server-side rendering using Pug.",
      "It supports authentication, role-based authorization, booking workflows, and Stripe payment integration.",
      "The project demonstrates production-level backend architecture with advanced querying, email services, and security best practices.",
    ],
    features: [
      "RESTful API development", "User authentication", "Role-Based Authorization", "Tour booking workflows",
      "Stripe payment integration", "Advanced database querying", "Email services", "Backend security practices",
      "Server-side rendering using Pug",
    ],
    github: "https://github.com/fares-ayman100/Natours.git",
  },
  {
    name: "Caffinity — E-Commerce Backend API",
    type: "Backend Development Project",
    stack: ["Node.js", "Express.js", "MongoDB", "JWT", "Stripe", "Webhooks", "MVC Architecture"],
    description: [
      "Caffinity is a coffee e-commerce backend API built with Node.js, Express, and MongoDB.",
      "It provides RESTful APIs for products, users, carts, and orders with secure JWT authentication and role-based access control.",
      "The system integrates Stripe payments with webhook handling and applies MVC architecture, centralized error handling, and backend security best practices to ensure scalability and reliability.",
    ],
    features: [
      "RESTful APIs for products, users, carts, and orders", "Secure JWT authentication", "Role-Based Access Control",
      "Stripe payment integration", "Webhook handling", "MVC architecture", "Centralized error handling",
      "Backend security best practices",
    ],
    github: "https://github.com/fares-ayman100/Caffinity.git",
  },
];
