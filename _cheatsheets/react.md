---
title: "React best practices"
group: "React"
summary: "Habits that keep React code easy to change. Written against React 19."
order: 1
---

## Components

- One component, one job. If the name needs "And", split it.
- Compose with `children` before reaching for more props or context.
- Keep components pure: same props and state in, same JSX out. No side effects during render.
- Declare components at module level, never inside another component.

```tsx
type Props = {
  title: string;
  children: React.ReactNode;
};

function Card({ title, children }: Props) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
```

## State

- Store the minimum. If a value can be computed from props or other state, compute it during render.
- Keep state next to where it is used; lift it only when two components need it.
- Never mutate state. Create a new object or array.
- Use the updater form when the next value depends on the previous one.
- Reach for `useReducer` when several values change together.

```tsx
const [items, setItems] = useState<Item[]>([]);
// Derived during render, not stored.
const total = items.reduce(
  (sum, i) => sum + i.price,
  0,
);

setItems(prev => [...prev, item]);
```

## Effects

- An effect is for syncing with something outside React: the network, the DOM, a subscription, a timer.
- You do not need an effect to transform data for rendering or to respond to a user event. Do those in render and in the event handler.
- List every reactive value in the dependency array. Do not silence the lint rule.
- Return a cleanup for anything you start.
- To reset a component's state when a prop changes, give it a `key`.

```tsx
useEffect(() => {
  const controller = new AbortController();
  fetch(url, { signal: controller.signal })
    .then(r => r.json())
    .then(setData)
    .catch(() => {});
  return () => controller.abort();
}, [url]);
```

## Lists and keys

- Keys must be stable and unique among siblings: use an id from your data.
- Do not use the array index as a key if the list can reorder, insert or delete.
- Do not generate keys during render (`Math.random()`, `crypto.randomUUID()`).

```tsx
{todos.map(todo => (
  <TodoRow key={todo.id} todo={todo} />
))}
```

## Data fetching

- Prefer your framework's data layer (Server Components, route loaders) or a cache library such as TanStack Query over hand-written fetch-in-effect.
- Fetch as high as the data is needed and pass it down; avoid request waterfalls.
- Show loading states with `<Suspense>` and failures with an error boundary.
- Treat server data as a cache, not as state you own.

```tsx
// Server Component
export default async function Page() {
  const posts = await getPosts();
  return <PostList posts={posts} />;
}
```

## Server and client components

- Components are server components by default in the App Router. Add `"use client"` only where you need state, effects or browser APIs.
- Push `"use client"` down to the smallest leaf.
- Props crossing from server to client must be serializable: no functions, no class instances.
- Keep secrets and database calls in server code.

```tsx
"use client";

export function LikeButton() {
  const [liked, setLiked] = useState(false);
  return (
    <button onClick={() => setLiked(l => !l)}>
      {liked ? "Liked" : "Like"}
    </button>
  );
}
```

## Forms

- Use a real `<form>` and `<button type="submit">`; Enter-to-submit and validation come free.
- In React 19, pass a function to `action` and read the result with `useActionState`.
- Use `useOptimistic` to show the result before the server confirms it.
- Every input needs a `<label>`.

```tsx
type State = string | null;

async function saveName(_prev: State, data: FormData) {
  const res = await save(data);
  return res.ok ? null : "Could not save. Try again.";
}

const [error, submit, pending] = useActionState(
  saveName,
  null,
);

<form action={submit}>
  <label>
    Name <input name="name" required />
  </label>
  <button disabled={pending}>Save</button>
  {error && <p role="alert">{error}</p>}
</form>
```

## Performance

- Measure with the React DevTools Profiler before changing anything.
- Let the React Compiler memoize for you where it is enabled; add `useMemo`, `useCallback` and `memo` by hand only for a measured problem.
- Split heavy, rarely used UI with `lazy` and `<Suspense>`.
- Virtualize long lists.
- Mark non-urgent updates with `useTransition` so typing stays responsive.

```tsx
const Chart = lazy(() => import("./Chart"));

<Suspense fallback={<p>Loading chart…</p>}>
  <Chart data={data} />
</Suspense>
```

## TypeScript

- Type props with a plain object type; let the return type be inferred.
- Model states that cannot coexist as a discriminated union instead of several booleans.
- Extend native elements with `ComponentProps<"button">`.
- Avoid `any`; use `unknown` and narrow.

```tsx
type State =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; data: User };

type ButtonProps = React.ComponentProps<"button"> & {
  variant?: "primary" | "ghost";
};
```

## Accessibility

- Use the element that already does the job: `<button>`, `<a href>`, `<nav>`, `<main>`.
- Anything clickable must be reachable and operable by keyboard, with a visible focus style.
- Images need `alt` text; decorative ones get `alt=""`.
- Generate ids for label and input pairs with `useId`.
- Respect `prefers-reduced-motion`.

```tsx
const id = useId();

<label htmlFor={id}>Email</label>
<input id={id} type="email" autoComplete="email" />
```

## Testing

- Test what the user sees and does, not implementation details.
- Query by role and accessible name with Testing Library.
- Drive interactions with `userEvent`, not by calling handlers.
- Mock the network at the boundary, not your own modules.

```tsx
render(<Counter />);
const add = screen.getByRole("button", { name: "Add" });
await userEvent.click(add);
expect(screen.getByText("Count: 1")).toBeVisible();
```
