# AltSchool-Final-Project-vue-todo-app
# Vue 3 Todo App (Full-Stack)

This is a full-stack todo application built with Vue.js 3, Naive UI, and Supabase. It allows users to sign up, log in, and manage a persistent, personal todo list.

This project was originally a React.js application that has been fully migrated to the Vue.js 3 ecosystem.

## Features

* **Authentication:** Full user authentication (Sign Up, Log In, Log Out) provided by Supabase.
* **Database:** All todos are saved to a persistent Postgres database via Supabase.
* **Full CRUD:** Users can **C**reate, **R**ead, **U**pdate (edit text, mark as complete), and **D**elete their own todos.
* **Filtering:** Todos can be filtered by "All", "Completed", and "Incomplete" status.
* **Search:** Users can search their todos in real-time.
* **Security:** The database is secured with Row Level Security (RLS), ensuring users can *only* access their own todo items.

## Tech Stack

* **Frontend:** [Vue.js 3](https://vuejs.org/) (with Composition API & `<script setup>`)
* **Build Tool:** [Vite](https://vitejs.dev/)
* **UI Library:** [Naive UI](https://www.naiveui.com/en-US/os-theme)
* **Routing:** [Vue Router](https://router.vuejs.org/)
* **Backend (BaaS):** [Supabase](https://supabase.com/)
    * **Authentication:** Supabase Auth
    * **Database:** Supabase Postgres DB

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing.

### Prerequisites

* [Node.js](https://nodejs.org/en/) (v18 or newer)
* [npm](https://www.npmjs.com/)
* A free [Supabase](https://supabase.com/) account

### Installation & Setup

**1. Clone the repository:**
```bash
git clone [https://github.com/oghene22/AltSchool-Final-Project-vue-todo-app.git](https://github.com/oghene22/AltSchool-Final-Project-vue-todo-app.git)
cd YourRepoName
```

**2. Install dependencies:**
```bash
npm install
```

**3. Set up your Supabase Database:**
* Log in to your Supabase account and create a new project.
* Go to the **Table Editor** and create a new table named `todos`.
* Add the following columns:
    * `id` (int8, primary key, generated)
    * `created_at` (timestamptz, default: `now()`)
    * `text` (type: `text`)
    * `completed` (type: `bool`, default: `false`)
    * `user_id` (type: `uuid`, default: `auth.uid()`)
* Go to **Authentication** > **Providers** and turn **OFF** the "Confirm email" toggle.
* Go to **Authentication** > **Policies** and **Enable Row Level Security (RLS)** for the `todos` table.
* Create new policies from a template for `SELECT`, `INSERT`, `UPDATE`, and `DELETE` to allow authenticated users to perform these actions.

**4. Set up Environment Variables:**
* Create a new file in the root of the project named `.env.local`
* Go to your Supabase project's **Settings** > **API**.
* Copy your **Project URL** and **`anon` `public` key**.
* Paste them into your `.env.local` file:

```
VITE_SUPABASE_URL=YOUR_SUPABASE_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

**5. Run the development server:**
```bash
npm run dev
```

Your app should now be running locally at `http://localhost:5173/`.