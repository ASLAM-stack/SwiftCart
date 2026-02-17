
# SwiftCart E-Commerce

A modern, responsive e-commerce web application built with Vanilla JavaScript, Tailwind CSS, and DaisyUI.
This project fetches product data from the Fake Store API and displays it in a user-friendly interface.

## 🔗 Live Demo
[Live Link Here]

## ✨ Features
- **Dynamic Product Loading:** Fetches products from API.
- **Category Filtering:** Filter products by category (Electronics, Jewelery, Men's Clothing, Women's Clothing).
- **Product Details:** Click on any product to view detailed information in a modal.
- **Shopping Cart:** Add items to cart, view total price, and manage cart items.
- **Responsive Design:** Optimized for mobile, tablet, and desktop views.
- **Search & Sort:** (Optional features implemented: Top Rated section)

## 🛠️ Technology Stack
- **HTML5**
- **CSS3** (Tailwind CSS, DaisyUI)
- **JavaScript** (ES6+)

---

## ❓ JavaScript Questions & Answers (Assignment)

### 1) What is the difference between `null` and `undefined`?
**Answer:**
`undefined` মানে হলো একটি ভেরিয়েবল ডিক্লেয়ার করা হয়েছে কিন্তু কোনো মান অ্যাসাইন করা হয়নি। এটি জাভাস্ক্রিপ্ট ইঞ্জিন স্বয়ংক্রিয়ভাবে অ্যাসাইন করে।
`null` হলো একটি অ্যাসাইন করা ভ্যালু যা নির্দেশ করে যে কোনো অবজেক্ট বা ভ্যালু অনুপস্থিত। এটি প্রোগ্রামার দ্বারা ইচ্ছাকৃতভাবে সেট করা হয় যখন কোনো ভেরিয়েবলে কোনো মান না থাকার কথা বোঝানো হয়। সহজ কথায়: `undefined` মানে "অজানা", আর `null` মানে "খালি"।

### 2) What is the use of the `map()` function in JavaScript? How is it different from `forEach()`?
**Answer:**
`map()` একটি নতুন অ্যারে রিটার্ন করে। এটি মূল অ্যারের প্রতিটি উপাদানের উপর একটি ফাংশন চালায় এবং সেই ফাংশনের রিটার্ন ভ্যালু দিয়ে নতুন অ্যারে তৈরি করে। মূল অ্যারে অপরিবর্তিত থাকে।
`forEach()` কোনো নতুন অ্যারে রিটার্ন করে না (রিটার্ন `undefined`)। এটি শুধু অ্যারের প্রতিটি উপাদানের জন্য একটি ফাংশন এক্সিকিউট করে। এটি সাধারণত সাইড ইফেক্টের জন্য ব্যবহৃত হয় (যেমন প্রতিটি উপাদান লগ করা বা DOM আপডেট করা)।

### 3) What is the difference between `==` and `===`?
**Answer:**
`==` (Loose Equality) মান তুলনা করার আগে টাইপ কনভার্সন (Type Coercion) করে। অর্থাৎ, যদি দুটি অপারেন্ডের ডেটা টাইপ ভিন্ন হয়, তবে জাভাস্ক্রিপ্ট সেগুলোকে একই টাইপে রূপান্তর করে তারপর তুলনা করে। যেমন: `5 == "5"` সত্য হবে।
`===` (Strict Equality) মান এবং টাইপ দুটোই তুলনা করে। এটি কোনো টাইপ কনভার্সন করে না। তাই যদি ডেটা টাইপ ভিন্ন হয়, তবে এটি সরাসরি মিথ্যা রিটার্ন করে। যেমন: `5 === "5"` মিথ্যা হবে।

### 4) What is the significance of `async`/`await` in fetching API data?
**Answer:**
`async`/`await` জাভাস্ক্রিপ্টে অ্যাসিনক্রোনাস (Asynchronous) কোড লেখাকে সিনক্রোনাস (Synchronous) কোডের মতো সহজ এবং পাঠযোগ্য করে তোলে।
প্রথাগত প্রমিস চেইনিং (`.then()`, `.catch()`) এর তুলনায় `async`/`await` ব্যবহার করে API থেকে ডেটা ফেচ করা অনেক বেশি পরিষ্কার এবং ডিবাগ করা সহজ। `await` কীওয়ার্ডটি প্রমিস রিসলভ বা রিজেক্ট না হওয়া পর্যন্ত কোডের এক্সিকিউশন থামিয়ে রাখে, ফলে কোডের ফ্লো বোঝা সহজ হয়।

### 5) Explain the concept of Scope in JavaScript (Global, Function, Block).
**Answer:**
**Global Scope:** যে ভেরিয়েবল কোনো ফাংশন বা ব্লকের বাইরে ডিক্লেয়ার করা হয়, তা গ্লোবাল স্কোপে থাকে। এটি কোডের যেকোনো জায়গা থেকে অ্যাক্সেস করা যায়।
**Function Scope:** `var` দিয়ে ফাংশনের ভেতরে ডিক্লেয়ার করা ভেরিয়েবল ফাংশন স্কোপে থাকে। এটি শুধুমাত্র সেই ফাংশনের ভেতরেই অ্যাক্সেস করা যায়, বাইরে থেকে নয়।
**Block Scope:** ES6 এ আসা `let` এবং `const` দিয়ে `{}` ব্লকের (যেমন if, for loop) ভেতরে ডিক্লেয়ার করা ভেরিয়েবল ব্লক স্কোপে থাকে। এটি শুধুমাত্র সেই নির্দিষ্ট ব্লকের ভেতরেই অ্যাক্সেস করা যায়।

---
**Course Assignment - Module 30**
