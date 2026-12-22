---
title: "Next.js App Router essentials"
group: "Next.js"
summary: "The conventions I reach for most. Checked against Next.js 16.5."
order: 2
---

## Routing files

- A folder under `app/` is a URL segment; `page.tsx` makes it reachable.
- `layout.tsx` wraps its segment and everything below, and keeps its state across navigations.
- `loading.tsx` is the Suspense fallback for the segment; `not-found.tsx` renders for `notFound()`.
- `[slug]` is a dynamic segment, `[...all]` catches the rest, `(group)` organises without changing the URL.

```txt
app/
  layout.tsx
  page.tsx            /
  blog/
    page.tsx          /blog
    [slug]/page.tsx   /blog/hello
```

## Params are promises

- `params` and `searchParams` are promises. Await them.
- `PageProps<'/route'>` and `LayoutProps<'/route'>` are generated global types; `next typegen` creates them without a full build.
- `cookies()`, `headers()` and `draftMode()` are async too.

```tsx
type Props = PageProps<"/blog/[slug]">;

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <Post slug={slug} />;
}
```

## Server and client

- Every component is a Server Component until a file says `"use client"`.
- Put `"use client"` on the smallest interactive leaf and pass server-rendered content in as `children`.
- Props from server to client must be serializable.
- Hooks such as `usePathname` and `useRouter` only work in client components.

```tsx
// Server Component
export default function Page() {
  return (
    <Tabs>
      <ServerRenderedList />
    </Tabs>
  );
}
```

## Fetching data

- Fetch in the Server Component that needs the data; talk to the database directly there.
- Start independent requests together with `Promise.all` to avoid waterfalls.
- Wrap slow parts in `<Suspense>` so the rest of the page streams first.
- Use `React.cache` to share one request between components in the same render.

```tsx
export default async function Page() {
  const [user, posts] = await Promise.all([
    getUser(),
    getPosts(),
  ]);
  return (
    <>
      <Profile user={user} />
      <Suspense fallback={<p>Loading activity…</p>}>
        <Activity />
      </Suspense>
    </>
  );
}
```

## Caching

- With `cacheComponents: true` in `next.config.ts`, nothing is cached unless you say so.
- Add `"use cache"` at the top of an async function, component or page to cache its result.
- Pair every `"use cache"` with a `cacheLife` profile such as `"hours"` or `"days"`.
- Tag entries with `cacheTag` so you can invalidate them later.
- Data that must be fresh per request stays uncached inside `<Suspense>`.

```tsx
import { cacheLife, cacheTag } from "next/cache";

export async function getProducts() {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  return db.product.findMany();
}
```

## Mutations

- A Server Function is an async function marked `"use server"`. Pass it to a form's `action`.
- Always check auth and validate input inside the function; it is a public endpoint.
- After a write, call `updateTag` so the user sees their own change at once, or `revalidateTag(tag, "max")` for stale-while-revalidate.
- Use `useActionState` in a client component for pending and error state.

```tsx
"use server";

import { updateTag } from "next/cache";

export async function createPost(formData: FormData) {
  const session = await auth();
  if (!session) throw new Error("Not signed in");
  const title = String(formData.get("title"));
  await db.post.create({ data: { title } });
  updateTag("posts");
}
```

## Navigation

- Use `<Link>` for internal links; it prefetches and navigates without a full reload.
- `redirect()` and `notFound()` work in Server Components, Server Functions and Route Handlers.
- In client components use `useRouter()` from `next/navigation`, not `next/router`.
- Mark the current link with `aria-current="page"` from `usePathname()`.

```tsx
"use client";

const pathname = usePathname();

const current = pathname.startsWith("/blog");

<Link
  href="/blog"
  aria-current={current ? "page" : undefined}
>
  Blog
</Link>
```

## Errors

- `error.tsx` is the error boundary for its segment and must be a client component.
- It receives `error` and `retry`; call `retry()` to try rendering again.
- `global-error.tsx` replaces the root layout, so it needs its own `<html>` and `<body>`.
- Return expected failures from Server Functions as values; throw only for the unexpected.

```tsx
"use client";

type Props = { error: Error; retry: () => void };

export default function Error({ error, retry }: Props) {
  return (
    <div role="alert">
      <p>Something went wrong.</p>
      <button onClick={() => retry()}>Try again</button>
    </div>
  );
}
```

## Metadata

- Export `metadata` for static values or `generateMetadata` when it depends on params.
- Set `metadataBase` once in the root layout so relative image URLs resolve.
- A title `template` in the root layout saves repeating the site name.
- `sitemap.ts`, `robots.ts` and `opengraph-image.tsx` are file conventions; no extra packages needed.

```tsx
export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: { default: "Site", template: "%s · Site" },
};
```

## Images and fonts

- `next/image` needs `width` and `height`, or `fill` with a sized parent, so the layout does not shift.
- Give `sizes` to any image that is not full width.
- Mark the largest above-the-fold image `priority`.
- `next/font` self-hosts fonts at build time; expose them as CSS variables.

```tsx
<Image
  src="/cover.jpg"
  alt=""
  fill
  sizes="(min-width: 768px) 50vw, 100vw"
  priority
/>
```

## Proxy

- `proxy.ts` at the project root (or in `src/`) runs before a request is completed. It replaces `middleware.ts`.
- Keep it fast: redirects, rewrites, headers, optimistic auth checks. No slow data fetching.
- Limit where it runs with `config.matcher`.
- It is not a security boundary on its own; check auth again where the data is read.

```ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (!request.cookies.has("session")) {
    const login = new URL("/login", request.url);
    return NextResponse.redirect(login);
  }
}

export const config = { matcher: "/dashboard/:path*" };
```

## Environment variables

- Only variables prefixed `NEXT_PUBLIC_` reach the browser, and they are inlined at build time.
- Everything else is server-only; read it in server code.
- Put local values in `.env.local` and keep it out of git.
- Add `import "server-only"` to modules that must never be bundled for the client.

```ts
import "server-only";

const key = process.env.STRIPE_SECRET_KEY!;

export const stripe = new Stripe(key);
```
