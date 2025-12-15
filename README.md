# 📘 LearnCheck API Documentation UI

A modern, responsive, developer-friendly interface for visualizing API documentation project LearnCheck.  
Built using **React + Vite**, styled with **TailwindCSS**, and optimized for both desktop and mobile experiences.

---

## 🚀 Features

### 🌙 Dark & Light Mode  
Smooth theme toggling with persistent UI styling designed for long developer sessions.

### 📱 Fully Responsive Layout  
- Mobile-friendly sidebar with hamburger navigation  
- Desktop fixed sidebar  
- Smooth scrolling between endpoint sections

### 🔗 Organized API Sections  
Structured layout for grouping endpoints:  
- Health  
- Grading  
- Adaptive Quiz (Start, Answer, Progress)  
…and more.

### 🧩 Modern Endpoint Cards  
Each endpoint includes:
- Method badge (GET, POST, PUT, DELETE)  
- URL & description  
- JSON request/response blocks  
- Path parameters table  
- Query parameters table  

### 🎨 Polished UI & UX  
- Custom Tailwind theme  
- Poppins font  
- Gradient borders & hover shadows  
- JSON copy-to-clipboard support  
- Smooth animations on interaction

---

## 🧱 Tech Stack

| Category | Tools |
|---------|-------|
| Frontend Framework | React + Vite |
| Styling | TailwindCSS |
| Icons | Lucide Icons |
| Code Rendering | Custom JSON viewer |
| State Management | React Hooks |

-------
## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```
git clone https://github.com/your-username/learncheck-api-docs.git
cd learncheck-api-docs
```

### 2️⃣ Clone the repository

```
npm install
```

### 3️⃣ Create your environment file

#### Create a .env file at the root:

```
VITE_BASE_URL={baseUrl}
```

### 4️⃣ Run the development server

```
npm run dev
```

### 🔥Adding New Points

```
src/data/endpoints.js
```

Example: 

```
{
  title: "Grading",
  endpoints: [
    {
      method: "POST",
      url: "/grade",
      description: "Grades a multiple-answer question.",
      body: {
        question: { ... },
        selected_indices: [0, 2]
      },
      response: {
        correct: false,
        correct_indices: [0,1,2],
        feedbacks: ["..."]
      }
    }
  ]
}
```


### 🖼️ Preview

Dekstop Layout

![desktopLayout](/src/assets/image/Desktop_Layouts.png)


Mobile Layout
![mobileLayouts](/src/assets/image/Desktop_Layouts.png)

#### Author
Risqi Khasani & Alia Jennie



