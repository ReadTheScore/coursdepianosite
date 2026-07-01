---
name: Wouter nested admin routing
description: How to correctly set up a protected admin section with wouter
---

# Wouter admin routing pattern

**Rule:** Do NOT use `<Route path="/admin" nest>` for admin sections. Instead use a flat list of explicit `/admin/*` routes, each wrapping its component in the auth provider.

**Why:** The `nest` flag makes child routes relative (so `/admin/login` becomes `/login`), which breaks the switch matching logic. Child routes that share the same auth wrapper also broke because `AdminAuthProvider` was placed inside the nest but the Login page needed it too.

**Working pattern:**
```tsx
// In App.tsx Router() Switch:
<Route path="/admin/login" component={Login} />   // Login also needs AdminAuthProvider wrapper
<Route path="/admin/cours">
  {() => <AdminAuthProvider><AdminLayout><AdminCours /></AdminLayout></AdminAuthProvider>}
</Route>
// ... etc for each admin route
```

Or cleaner: create an `AdminSection` component that has its own `Switch` and wraps everything in `AdminAuthProvider`, then match it with `<Route path="/admin/:rest*">` + `<Route path="/admin">`.

**How to apply:** Any time admin pages are blank or providers throw "must be used within", check that the route nesting matches the provider placement.
