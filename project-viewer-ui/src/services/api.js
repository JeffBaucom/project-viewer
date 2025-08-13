// services/api.js
export async function fetchProjects() {
    const res = await fetch("http://localhost:8080/api/projects");
    if (!res.ok) throw new Error("Failed to fetch");
    return res.json();
}

export async function scanProjects(path) {
    const res = await fetch("http://localhost:8080/api/scan", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ path }),
    });
    if (!res.ok) throw new Error("Failed to scan projects");
    return res.json();
}