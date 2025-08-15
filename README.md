🧙 Hogwarts Helpdesk – Frontend Mini Project 

Welcome to the Hogwarts Helpdesk, a magical complaint reporting system built for the chaotic halls of Hogwarts School of Witchcraft and Wizardry! From trolls in bathrooms to sentient soup, students and staff can now report magical mishaps with a flick of the wand (or a click of the mouse). 

This React-based frontend features authentication, complaint submission, real-time status updates, filtering, and a delightfully whimsical UI — all wrapped in a dark, mystical theme fit for Dumbledore himself. 

🎯 Project Overview 

A full-featured frontend application where users can: 

    ✨ Log in or register as a wizard
    📃 View all magical complaints (publicly accessible)
    🪄 Submit new complaints with type, location, description, and priority
    🔁 Update complaint status (if logged in)
    🔍 Filter by status or priority
    🌙 Toggle between Hogwarts Mode (dark) and Muggle Mode (light)
     

Built with modern React practices, this project includes form validation, routing, state management, and REST API integration — all with a sprinkle of magical humor.

🛠️ Tech Stack 
React - Core UI library
Vite - Blazing-fast build tool
Tailwind CSS - Utility-first styling
React Router - Client-side routing
React Hook Form + Yup - Form handling & validation
Axios - HTTP client for API calls
json-server - Mock REST API backend
React Context - State management (auth & theme)

📦 Installation 

    Clone the repository:
     git clone https://github.com/itsyourtechguy/hogwarts-helpdesk.git
     cd hogwarts-helpdesk

    Install dependencies:
     npm install

▶️ Running the App 

    Start the mock API server (using json-server):
     npx json-server --watch db.json --port 3001

        This serves the mock data at http://localhost:3001 
     
    Start the React development server:
     npm run dev

🔗 Routes 
/ - Home page – Welcome screen with navigation
/login - Login or register as a wizard
/complaints - View all complaints (public)
/complaints/new - Submit a new magical complaint (requires login)

💡 Tip: Use harry.potter / expelliarmus or hermione.granger / leviosa to log in!
     