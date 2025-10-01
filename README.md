Full-Stack Test Assignment

1. A prototype platform for searching developers by skills.
Frontend: React + TypeScript + Tailwind
Backend: Node.js + Express + TypeScript

2. Project structure
full-stack-test-react-app/
  ├── src/                # React frontend
  ├── server/             # Node.js backend
  │   ├── src/
  │   │   ├── index.ts    # API
  │   │   ├── types.ts    # types
  │   │   └── profiles.json # backend
  │   └── tsconfig.json
  ├── package.json        # frontend
  └── README.md

3. Installation
Clone the repository:
git clone https://github.com/username/full-stack-test-react-app.git

4. Installing frontend dependencies:

npm install

5. Installing backend dependencies:

cd server
npm install

6. Project launch
Backend (Node.js API)

cd server

npm run server

The server will go up http://localhost:5000

7. Available endpoints:
GET /profiles — list of all profiles
POST /search — search by skills
{ "skills": ["React", "Node.js"] }

8. Frontend (React)

npm run dev

Frontend is available on http://localhost:3000

9. Functional
Frontend

Home Page (/)
Header, CTA button for searching, tag cloud with technologies.

Search Page (/search)
Skill input field (with chips).
Search button → send to API.
Profile display in a grid (responsive: 1 → 2 → 3 columns).
States: loading, error, empty.

Profile Page (/profile/:id)
Photo (placeholder), name, city, age.
Skills as chips.
About.
Star rating.

Backend
GET /profiles — returns a list of profiles (from profiles.json).
POST /search — filters by skills.
A profile is included in the results if there is at least one match.
Score = number of matching skills (maximum 5).
Sorting: first by score (descending), then by rating (descending).