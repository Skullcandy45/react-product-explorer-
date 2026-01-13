🛍️ Products Explorer (React + Performance Optimized)

A modern React product listing application that fetches data from an external API and allows users to search, filter by category, and sort by price.
This project focuses on real-world React patterns and performance optimization.

🚀 Features

🔄 Fetch products from Fake Store API

🔍 Search products by title & description

🏷️ Filter products by category

💰 Sort products by price (Low → High, High → Low)

⚡ Optimized filtering & sorting using useMemo

⏳ Loading & error handling

📱 Fully responsive UI with Tailwind CSS

🧠 Key React Concepts Used

useState – manage UI & data state

useEffect – handle API calls

useMemo – optimize expensive operations (filtering & sorting)

Controlled components

Conditional rendering

Component-based architecture

Array methods: map, filter, sort

🗂️ Project Structure
src/
│── App.jsx
│── Components/
│ ├── SearchBar.jsx
│ ├── CategoryFilter.jsx
│ ├── SortByPrice.jsx
│ ├── ProductList.jsx
│ └── ProductCard.jsx

🌐 API Used

Fake Store API
https://fakestoreapi.com/products

🎨 Tech Stack

React

JavaScript (ES6+)

Tailwind CSS

Fake Store API

▶️ How to Run Locally

1️⃣ Clone the repository

git clone https://github.com/your-username/products-explorer.git

2️⃣ Install dependencies

npm install

3️⃣ Start the development server

npm run dev

⚡ Performance Optimization

All search, filter, and sort logic is wrapped inside a single useMemo

Prevents unnecessary recalculations on re-renders

Ensures smooth UI even with larger datasets

🙌 What I Learned

Building real-world API-based React apps

Combining search, filter & sort logic correctly

Proper usage of useMemo

Writing clean, scalable React components

Improving performance in React applications
