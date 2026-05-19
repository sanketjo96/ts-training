// Write a utility type ReadonlyPartial<T> that makes all properties both readonly and optional at the same time 
// — without using Partial or Readonly directly.

interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "editor" | "viewer";
}

type ReadonlyPartial<T> = {
    readonly [k in keyof T]?: T[k]
}

type userPartial = ReadonlyPartial<User>