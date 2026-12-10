export { cn } from "cn";

export function getUserColor(userId: string) {
    const colors = [
        "#E57373",
        "#64B5F6",
        "#81C784",
        "#FFD54F",
        "#BA68C8",
        "#4DB6AC",
        "#FF8A65",
    ];

    let hash = 0;

    for (let i = 0; i < userId.length; i++) {
        hash = userId.charCodeAt(i) + ((hash << 5) - hash);
    }

    return colors[Math.abs(hash) % colors.length];
}
