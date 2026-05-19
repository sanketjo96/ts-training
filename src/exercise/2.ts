// Write a function handleResponse that accepts ApiResponse<User> and returns a string. 
// It must:

// Return the user's name on success
// Return the error message with code on error
// Return "Loading..." on loading
// Be exhaustive — if a new status is added, it must fail at compile time

interface User {
    id: string;
    name: string;
    email: string;
    role: "admin" | "editor" | "viewer";
}


type ApiResponse<T> =
    | { status: "success"; data: T }
    | { status: "error"; code: number; message: string }
    | { status: "loading" };

function handleResponse(response: ApiResponse<User>): string {
    switch (response.status) {
        case "success":
            return response.data.name;
        case "error":
            return response.code.toString()
        case "loading":
            return "loading..."
        default:
            const _exhaustiveCheck: never = response
            throw new Error(`Unhandled flavor: ${_exhaustiveCheck}`);

    }

}