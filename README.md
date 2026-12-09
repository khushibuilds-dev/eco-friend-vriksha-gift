# 🌱 VrikshaGift — Eco-Friendly Plant Store & Tree Gifting Platform

**VrikshaGift** is a dual-purpose eco-commerce web application designed to bridge modern online shopping habits with environmental awareness. Users can either purchase fresh indoor and outdoor plants for their homes or dedicate a living tree in honor of someone special and download an instant, personalized PNG Tree Plantation Certificate.

---

## 💡 The Story & Vision
In today's digital age, people enjoy shopping effortlessly on platforms like Amazon and Meesho, yet rising pollution and shrinking green spaces often go unnoticed in daily life. 

As a **B.Sc. Biology graduate (2026)** transitioning into **Full-Stack Web Development**, I created **VrikshaGift** as my first major web project—combining biological awareness with interactive web technology so every online click brings people closer to nature.

---

## ✨ Key Features

- **🌿 Dynamic 1,064+ Plant Catalog:** Procedurally generated catalog combining 38 real plant species, 7 varieties, and 4 eco-friendly pot styles with real-time search, category filtering (*Indoor, Outdoor, Medicinal, Flowering, Air Purifying*), and pagination (*Load More*).
- **🛍️ Dual User Flow (Buy vs. Gift):**
  - **Add to Cart:** Standard e-commerce shopping cart with quantity controls (`+`/`-`), item removal, live total calculation, and delivery checkout.
  - **🎁 Gift a Tree:** Dedicated tree gifting studio to honor loved ones on special occasions.
- **📜 Real-Time HTML5 Canvas Certificate Studio:**
  - Live preview with 3 occasion themes (*Happy Birthday, Happy Anniversary, Green Thank You*).
  - Automatically prints Recipient Name, Gifter Name, Plant Species, Date, Eco-Seal, and Geo-Tag ID (`#VG`).
  - Instant 1-click high-resolution **PNG download**.
- **💳 3 Free Credits & Freemium Logic:** Every new registered user receives **3 Free Tree Certificates**. Credits dynamically deduct (`3/3` → `0/3`), triggering an upgrade modal upon reaching the limit.
- **🌳 My Forest Dashboard & Profile Upload:** Personalized user dashboard displaying uploaded profile photo (DP), remaining credits, downloadable certificate history, and past home plant orders.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3 (Custom Eco-Green Theme & Responsive Grid/Flexbox), Vanilla JavaScript (ES6+)
- **Graphics Engine:** HTML5 `<canvas>` API (Dynamic Certificate Generation & PNG Export)
- **State & Storage:** Browser `localStorage` & `FileReader` API (Authentication, Cart Persistence, Profile Photo Upload, and Order/Certificate History)

---

## 📂 Project Structure

```text
eco-friend-vrikshaGift/
├── index.html               # Home Page with Hero Banner & Random Featured Picks
├── shop.html                # 1,064+ Plants Store with Search, Filters & Load More
├── cart.html                # Shopping Cart & Delivery Address Checkout
├── gift-certificate.html    # Live Tree Certificate Customization Studio
├── my-forest.html           # User Profile (Photo Upload), Certificates & Orders Dashboard
├── login.html               # User Login & Registration (with 3 Free Credits)
├── services.html            # Eco-Services, Process & Gifting Plans
├── about.html               # Founder Story, Vision & Biology-Meets-Tech Mission
├── contact.html             # Inquiry Form & Support Information
├── css/
│   └── style.css            # Global Eco-Green Design System
├── js/
│   ├── data.js              # 38 Base Plants & 1,064+ Combination Generator
│   ├── auth.js              # Authentication, 3-Credit System & Dynamic Navbar
│   ├── shop.js              # Search, Category Filters, Pagination & Cart Actions
│   └── certificate.js       # HTML5 Canvas Drawing & PNG Download Logic
└── images/                  # Curated Plant Photography
```

---

## 🚀 How to Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com
   ```
2. Open the project folder in **VS Code**.
3. Open `index.html` using **Live Server** (or double-click `index.html` to open in any modern browser).

---

## 👩‍💻 Author & Creator

**Khushi Singh**  
*B.Sc. Biology (2026) | Aspiring Full-Stack Web Developer*  
Built with 💚 for Nature & Sustainable Technology.
