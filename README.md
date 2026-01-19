Вот аккуратный **README на английском**, полностью отражающий твой проект:

---

# Mini Time Tracker

**Mini Time Tracker** is a simple time-tracking application. It allows you to create, view, and delete time entries for different projects.

## Features

* **Create Entry**:

  * Date
  * Project (Viso Internal, Client A, Client B, Personal Development)
  * Time in minutes
  * Task description
* **View Entry History** grouped by date
* **Delete Entries**
* **Total time calculation** per date
* Styled interface using **Tailwind CSS**
* Simple architecture: **Frontend with React**, **Backend with Node.js + Express + Prisma + SQLite**

## Technologies

* **Frontend**: React, TypeScript, Axios, Tailwind CSS
* **Backend**: Node.js, Express, TypeScript, Prisma, SQLite
* **Database**: SQLite via Prisma ORM

## Installation and Running

1. **Clone the repository**:

```bash
git clone https://github.com/vldbick/mini-time-tracker.git
cd mini-time-tracker
```

2. **Install dependencies for Backend**:

```bash
cd backend
npm install
```

3. **Run Prisma migrations**:

```bash
npx prisma migrate dev --name init
```

4. **Start the Backend**:

```bash
npm run dev
```

The server will run at: `http://localhost:4000`

5. **Install dependencies for Frontend**:

```bash
cd ../frontend
npm install
```

6. **Start the Frontend**:

```bash
npm start
```

The app will open in your browser at: `http://localhost:3000`

