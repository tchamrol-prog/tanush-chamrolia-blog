// Blog posts for the app. Each post has an id used in the URL (/posts/:id).
const posts = [
  {
    id: 1,
    title: 'Getting Started with React Hooks',
    author: 'Tanush',
    date: '2026-11-02',
    category: 'React',
    readTime: '5 min read',
    excerpt:
      'useState and useEffect are the two hooks you will use in almost every component. Here is how they actually work.',
    content: [
      'Hooks let function components keep state and react to changes without writing classes. The two you will reach for constantly are useState and useEffect.',
      'useState returns a pair: the current value and a function to update it. Every time you call the setter, React re-renders the component with the new value.',
      'useEffect runs code after the component renders. It is perfect for things like fetching data, saving to localStorage, or setting up a timer. The dependency array at the end decides when it runs again.',
      'Once these two click, the rest of the hooks (useContext, useRef, useMemo) feel like small variations on the same idea.',
    ],
  },
  {
    id: 2,
    title: 'Why useContext Beats Prop Drilling',
    author: 'Tanush',
    date: '2026-11-10',
    category: 'React',
    readTime: '4 min read',
    excerpt:
      'Passing the same prop through five components gets old fast. Context lets any component grab shared data directly.',
    content: [
      'Prop drilling is when you pass data through components that do not need it, just so a deeply nested child can use it.',
      'React Context fixes this. You create a context, wrap your app in a Provider, and any component inside can read the value with useContext.',
      'This very blog uses context for login: the Navbar, the comment box, and the protected pages all read the same user object without passing props around.',
      'Context is best for app-wide data like the logged-in user, theme, or language. For local component state, plain useState is still the right tool.',
    ],
  },
  {
    id: 3,
    title: 'Styling Faster with Tailwind CSS',
    author: 'Demo User',
    date: '2026-11-15',
    category: 'CSS',
    readTime: '6 min read',
    excerpt:
      'Utility classes look messy at first, but they make building responsive layouts surprisingly quick.',
    content: [
      'Tailwind gives you small single-purpose classes like p-4, text-lg, and bg-indigo-600 instead of writing custom CSS for every element.',
      'Responsive design is built in: prefix a class with md: or lg: and it only applies at that screen size and up. md:grid-cols-3 turns a single column into three on tablets and desktops.',
      'Because styles live right in the JSX, you rarely jump between files, and you never have to invent class names.',
      'The tradeoff is long class strings, but pulling repeated pieces into components keeps things readable.',
    ],
  },
  {
    id: 4,
    title: 'Client-Side Routing with React Router',
    author: 'Tanush',
    date: '2026-11-20',
    category: 'React',
    readTime: '5 min read',
    excerpt:
      'Single page apps can still have multiple pages. React Router swaps components based on the URL without a full reload.',
    content: [
      'React Router maps URLs to components. You define Routes like /posts and /posts/:id, and the matching component renders.',
      'The :id part is a URL parameter. Inside the component, useParams() gives you its value so you can look up the right post.',
      'useNavigate lets you redirect in code, like sending a user to their dashboard right after they log in.',
      'To protect a page, wrap it in a component that checks if the user is logged in and redirects to /login if not.',
    ],
  },
  {
    id: 5,
    title: 'Deploying a React App to Vercel',
    author: 'Demo User',
    date: '2026-11-25',
    category: 'Deployment',
    readTime: '3 min read',
    excerpt:
      'Push to GitHub, import the repo on Vercel, and you have a live link in about a minute.',
    content: [
      'Vercel detects Vite projects automatically, so deploying is mostly clicking Import on your GitHub repo.',
      'One gotcha with React Router: refreshing a page like /posts/2 can return a 404, because the server looks for a file that does not exist.',
      'The fix is a vercel.json file with a rewrite that sends every route to index.html, letting React Router take over.',
      'After that, every push to your main branch redeploys the site automatically.',
    ],
  },
]

export default posts
