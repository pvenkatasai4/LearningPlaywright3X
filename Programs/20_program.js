const names = ["Amit Kumar", "Neha Singh"];
const roles = ["admin", "viewer"];

function solve(names, roles) {
    const result = [];

    for (let i = 0; i < names.length; i++) {
        const username = names[i]
            .toLowerCase()
            .replaceAll(" ", "_");

        result.push({
            username: username,
            email: `${username}@playwrightbatch.com`,
            role: roles[i]
        });
    }

    return result;
}