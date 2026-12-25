# DevBlog

A multi-page React blog app. Read posts from an API, open a single post, search by title, and publish your own post with a validated form. Built to practice React Router, `useEffect`, and controlled forms.

## Preview

**Desktop**

![DevBlog desktop view](screenshots/desktop.png)

**Mobile**

![DevBlog mobile view](screenshots/mobile.png)

**Form with validation**

![DevBlog new post form](screenshots/form.png)

## Live Demo

[add your Vercel link here](https://your-project.vercel.app)

## Features

- **Pages:** `/` post list, `/posts/:id` post detail, `/new` new post form, `/about`, and a 404 page
- Shared navigation on every page, with the active link highlighted
- Posts are loaded from the DummyJSON API with `useEffect`, with loading, error (with a retry button), and empty states
- Search posts by title, and a "Show more" button
- Post detail reads its id with `useParams` and works when opened directly
- Previous and next post links, and tags on each post
- Controlled form with labels, per-field validation, character counters, and accessible error messages
- A valid submit adds the post, saves it in `localStorage`, and goes home without a page reload
- Responsive layout, keyboard friendly, with a skip link and reduced-motion support

## Built With

- React
- React Router
- Vite
- JavaScript
- CSS3 (Grid, Flexbox, variables)
- [DummyJSON](https://dummyjson.com/) API

## Project Structure

```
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

```bash
git clone https://github.com/diro25/blog-app.git
cd blog-app
npm install
npm run dev
```

Then open the address shown in the terminal (usually `http://localhost:5173`).

## What I Learned

- How client-side routing works with React Router: `Routes`, `Route`, `NavLink`, `useParams`, and `useNavigate`
- Why a fetch belongs in `useEffect`, how the dependency array works, and how to clean up with `AbortController`
- That `fetch` does not throw on a 404, so I check `response.ok` myself
- That `useParams` returns strings, so I convert the id with `Number()`
- How to build a controlled form with per-field validation and accessible error messages
- How to lift state up, and how to save data with `localStorage`
- Why a single-page app needs a rewrite rule (`vercel.json`) so direct links work after deploying

## Future Improvements

- Edit and delete my own posts
- Add comments to a post
- Use a real backend so new posts are shared between users
- Add a dark mode

## Author

**Diriba**

- GitHub: [@diro25](https://github.com/diro25)
- LinkedIn: add your LinkedIn link here

## License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).