# Casa de Flowers
Casa de Flowers is a responsive flower shop web application built with React. It lets customers browse floral arrangements by category, search products, view product details, manage a cart, and save favorite items to a wishlist.


🌐 Live Demo
[View Live App] https://ecommerce-app-70965.web.app

## Features
- Responsive homepage and navigation
- Mobile-friendly search bar with product suggestions
- Product search by name and category
- Category-based shop filtering
- Product sorting by price and name
- Wishlist support
- Shopping cart support
- Country selector
- Mega menu navigation for categories, occasions, events, seasons, limited editions, and contact links

## Tech Stack
- React
- React Router
- JavaScript
- Tailwind CSS
- Vite
- Firebase


## Getting Started

### Prerequisites
Make sure you have Node.js installed on your computer.

### Installation
Clone the repository:

```bash
git clone https://github.com/your-username/your-repository-name.git
```

Go to the project folder:

```bash
cd your-repository-name
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in your terminal.

## Project Structure


src/
  components/
    FloatingButtons.jsx
    FlowerStrip.jsx
    Footer.jsx
    HeroSlider.jsx
    Navbar.jsx
    ProductCard.jsx
  context/
    CartContext.jsx
  data/
    products.js
  pages/
    AboutUs.jsx
    Account.jsx
    Blog.jsx
    Cart.jsx
    Checkout.jsx
    Delivery.jsx
    FAQ.jsx
    Home.jsx
    Locations.jsx
    Login.jsx
    Privacy.jsx
    ProductDetail.jsx
    Reviews.jsx
    Shop.jsx
    Terms.jsx
    Wishlist.jsx


## Main Pages
Home page
Shop page
Product details page
Wishlist page
Cart page
Login page
Checkout page
Account page
About Us page
Blog page
Delivery page
FAQ page
Locations page
Reviews page
Privacy page
Terms page

## Shop Filtering
The shop page supports product filtering by category and search query. Category links use clean URL paths such as:
/shop/bouquets
/shop/birthday-flowers
/shop/valentines-day

Search uses query parameters such as:
/shop?search=bouquets

## Customization
Product data can be updated in:
src/data/products.js

Navigation menus and contact links can be updated in:
src/components/Navbar.jsx


## Deployment
This project can be deployed using Firebase Hosting.

Build the project for production:
npm run build

Install Firebase CLI if you do not have it yet:
npm install -g firebase-tools

Log in to Firebase:
firebase login

Initialize Firebase Hosting:
firebase init hosting

When Firebase asks for the public directory, enter:
dist

When Firebase asks if the project is a single-page app, choose:
Yes

Deploy the project:
firebase deploy

After deployment, Firebase will provide a live hosting URL for the project.

Author
Created by Joan Faith.