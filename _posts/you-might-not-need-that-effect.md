---
title: "Three effects I stopped writing"
excerpt: "Most of the useEffect calls I used to write were doing a job that render, an event handler or a key could do better."
coverImage: "/assets/blog/you-might-not-need-that-effect/cover.png"
date: "2026-12-22T09:00:00.000Z"
tags: react
---

`useEffect` is for keeping a component in step with something outside React. A lot of effects do something else, and those are the ones that cause double renders and stale values. These are three I look for.

## 1. Deriving state from other state

```tsx
const [items, setItems] = useState<Item[]>([]);
const [total, setTotal] = useState(0);

useEffect(() => {
  setTotal(items.reduce((sum, i) => sum + i.price, 0));
}, [items]);
```

This renders once with the old total, then again with the new one. `total` is not state. Compute it while rendering:

```tsx
const total = items.reduce((sum, i) => sum + i.price, 0);
```

If the calculation is slow, measure it first, then wrap it in `useMemo`.

## 2. Reacting to an event

```tsx
useEffect(() => {
  if (submitted) {
    track("form_submitted");
  }
}, [submitted]);
```

The code runs because the user clicked a button, so it belongs in the handler for that click. There it runs once, with the values from the moment of the click:

```tsx
function handleSubmit() {
  save(form);
  track("form_submitted");
}
```

## 3. Resetting state when a prop changes

```tsx
useEffect(() => {
  setDraft("");
}, [userId]);
```

This shows the previous user's draft for one render. Tell React it is a different component instead:

```tsx
<Composer key={userId} userId={userId} />
```

A new `key` unmounts the old instance and mounts a fresh one, with all its state reset.

## What is left

The effects that remain are subscriptions, timers, and manual DOM work. Those need a cleanup function, and an honest dependency array.

The React docs page "You Might Not Need an Effect" covers more cases. I keep the short version in my [React cheatsheet](/cheatsheets/react).
