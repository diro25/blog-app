# DevBlog

A responsive, multi-page blog application built with React. DevBlog allows users to browse posts, view individual articles, search by title, and publish new posts through a validated form.

This project was built to practice React Router, API integration with `useEffect`, and controlled forms.

## Preview

### Desktop

![DevBlog Desktop Preview](screenshots/desktop.png)

### Mobile

![DevBlog Mobile Preview](screenshots/mobile.png)

### New Post Form

![DevBlog Form Validation](screenshots/form.png)

## Live Demo

[**View Live Demo**](https://blog-app-l9qw.vercel.app/)

## Features

- **Multi-page navigation:** Home (`/`), Post Details (`/posts/:id`), New Post (`/new`), About (`/about`), and a custom 404 page.
- **Shared navigation:** Consistent navigation across all pages with active link highlighting.
- **API Integration:** Fetches posts from the DummyJSON API using React's `useEffect`.
- **Loading and Error States:** Displays loading indicators, error messages with a retry button, and empty states.
- **Search Functionality:** Search posts by title.
- **Show More:** Load additional posts without navigating to another page.
- **Post Details:** View individual posts using React Router's `useParams`.
- **Post Navigation:** Navigate between previous and next posts.
- **Post Tags:** Display tags associated with each post.
- **Validated Form:** Controlled form with field validation, character counters, and accessible error messages.
- **Local Storage:** Saves newly created posts in `localStorage`.
- **Responsive Design:** Optimized for desktop and mobile devices.
- **Accessibility:** Keyboard-friendly navigation, skip links, and reduced-motion support.

## Built With

- **React** – Component-based UI development.
- **React Router** – Client-side routing and navigation.
- **Vite** – Development server and build tool.
- **JavaScript (ES6+)** – Application logic.
- **CSS3** – Responsive styling using Grid, Flexbox, and CSS variables.
- **DummyJSON API** – External API for fetching posts.

## Project Structure

```text
blog-app/
├── index.html
├── package.json
├── vercel.json
├── screenshots/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── hooks/
    │   └── usePageTitle.js
    ├── components/
    │   ├── Navbar.jsx
    │   └── PostCard.jsx
    └── pages/
        ├── PostList.jsx
        ├── PostDetail.jsx
        ├── NewPost.jsx
        ├── About.jsx
        └── NotFound.jsx
```

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/diro25/blog-app.git
```

2. Navigate to the project directory:

```bash
cd blog-app
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal (usually `http://localhost:5173`).

## What I Learned

Through this project, I gained practical experience with:

- Implementing client-side routing using React Router (`Routes`, `Route`, `NavLink`, `useParams`, and `useNavigate`).
- Fetching API data with `useEffect` and understanding dependency arrays.
- Managing asynchronous requests and cleaning them up with `AbortController`.
- Handling HTTP errors by checking `response.ok` because `fetch()` does not automatically reject on HTTP error responses.
- Reading route parameters and converting string IDs into numbers using `Number()`.
- Building controlled forms with field-level validation.
- Improving accessibility with meaningful labels and error messages.
- Lifting state up to share data between components.
- Persisting user-created posts using `localStorage`.
- Configuring Vercel rewrite rules to support direct navigation to routes in a single-page application.

## Future Improvements

- Add the ability to edit and delete user-created posts.
- Implement a commenting system.
- Build a backend API to store and share posts between users.
- Add dark mode support.

## Author

**Diriba**

- GitHub: [@diro25](https://github.com/diro25)

## License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT).