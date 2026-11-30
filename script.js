
// =====================================
// ALGEBRA II - ARTIFACT 1
// FINITE GROUP EXPLORER
// =====================================

// Helper Functions

function gcd(a, b) {
    while (b !== 0) {
        let t = b;
        b = a % b;
        a = t;
    }
    return a;
}

function lcm(a, b) {
    if (a === 0 || b === 0) return 0;
    return Math.abs(a * b) / gcd(a, b);
}

// =====================================
// 1. CYCLIC GROUP Zn
// =====================================

function calculateCyclic() {
    const n = Number(document.getElementById("cyclicN").value);
    const output = document.getElementById("cyclicResult");

    if (!Number.isInteger(n) || n < 1 || n > 100) {
        output.textContent = "Enter an integer between 1 and 100.";
        return;
    }

    let elements = [];

    for (let i = 0; i < n; i++) {
        elements.push(i);
    }

    output.innerHTML = `
        <h4>Cyclic Group Z${n}</h4>
        <p>Order of group: ${n}</p>
        <p>Elements: { ${elements.join(", ")} }</p>
        <p>Operation: Addition modulo ${n}</p>
        <p>Identity element: 0</p>
    `;
}

// =====================================
// 2. EULER TOTIENT FUNCTION PHI(n)
// =====================================

function calculatePhi() {
    const n = Number(document.getElementById("phiN").value);
    const output = document.getElementById("phiResult");

    if (!Number.isInteger(n) || n < 1 || n > 10000) {
        output.textContent = "Enter an integer between 1 and 10000.";
        return;
    }

    let generators = [];

    for (let i = 1; i <= n; i++) {
        if (gcd(i, n) === 1) {
            generators.push(i);
        }
    }

    output.innerHTML = `
        <h4>Euler Totient Function</h4>
        <p>φ(${n}) = ${generators.length}</p>
        <p>Generators of Z${n}:</p>
        <p>{ ${generators.join(", ")} }</p>
        <p>Total generators: ${generators.length}</p>
    `;
}

// =====================================
// 3. PERMUTATION CALCULATOR
// =====================================

function calculatePermutation() {
    const input = document.getElementById("permutationInput").value;
    const output = document.getElementById("permutationResult");
    const parity = document.getElementById("parityInfo");

    const p = input.split(",").map(x => Number(x.trim()));

    if (
        p.length === 0 ||
        p.some(x => !Number.isInteger(x) || x < 1 || x > p.length) ||
        new Set(p).size !== p.length
    ) {
        output.textContent =
            "Invalid permutation! Enter each number from 1 to n exactly once.";
        parity.textContent = "Please enter a valid permutation.";
        return;
    }

    // Count inversions
    let inversions = 0;

    for (let i = 0; i < p.length; i++) {
        for (let j = i + 1; j < p.length; j++) {
            if (p[i] > p[j]) {
                inversions++;
            }
        }
    }

    const sign = inversions % 2 === 0 ? 1 : -1;
    const type = sign === 1 ? "Even" : "Odd";

    // Cycle decomposition and order
    let visited = new Array(p.length).fill(false);
    let cycles = [];
    let order = 1;

    for (let i = 0; i < p.length; i++) {
        if (!visited[i]) {
            let cycle = [];
            let j = i;

            while (!visited[j]) {
                visited[j] = true;
                cycle.push(j + 1);
                j = p[j] - 1;
            }

            if (cycle.length > 1) {
                cycles.push("(" + cycle.join(" ") + ")");
            }

            order = lcm(order, cycle.length);
        }
    }

    const decomposition = cycles.length
        ? cycles.join(" ")
        : "Identity permutation";

    output.innerHTML = `
        <h4>Permutation Results</h4>
        <p>Permutation: ${p.join(", ")}</p>
        <p>Cycle decomposition: ${decomposition}</p>
        <p>Number of inversions: ${inversions}</p>
        <p>Sign: ${sign}</p>
        <p>Order of permutation: ${order}</p>
    `;

    parity.innerHTML = `
        <h4>${type} Permutation</h4>
        <p>Sign = ${sign}</p>
        <p>${type === "Even"
            ? "Belongs to the alternating group An."
            : "Belongs to the odd part of Sn."}</p>
    `;
}

// =====================================
// 4. DIHEDRAL GROUP Dn
// =====================================

function calculateDihedral() {
    const n = Number(document.getElementById("dihedralN").value);
    const output = document.getElementById("dihedralResult");

    if (!Number.isInteger(n) || n < 3 || n > 100) {
        output.textContent = "Enter polygon sides between 3 and 100.";
        return;
    }

    let rotations = [];
    let reflections = [];

    for (let k = 0; k < n; k++) {
        rotations.push({
            name: `r^${k}`,
            order: n / gcd(n, k)
        });

        reflections.push({
            name: `r^${k}s`,
            order: 2
        });
    }

    let center;

    if (n % 2 === 0) {
        center = `{e, r^${n / 2}}`;
    } else {
        center = "{e}";
    }

    output.innerHTML = `
        <h4>Dihedral Group D${n}</h4>
        <p>Group order: ${2 * n}</p>
        <p>Rotations: ${rotations.length}</p>
        <p>Reflections: ${reflections.length}</p>

        <h4>Rotations</h4>
        ${rotations.map(x =>
            `<p>${x.name} — Order ${x.order}</p>`
        ).join("")}

        <h4>Reflections</h4>
        ${reflections.map(x =>
            `<p>${x.name} — Order ${x.order}</p>`
        ).join("")}

        <h4>Center Z(D${n})</h4>
        <p>${center}</p>
    `;
}

// =====================================
// 5. CAYLEY TABLE FOR Zn
// =====================================

function generateCayley() {
    const n = Number(document.getElementById("cayleyN").value);
    const output = document.getElementById("cayleyResult");

    if (!Number.isInteger(n) || n < 1 || n > 12) {
        output.textContent = "Enter an integer from 1 to 12.";
        return;
    }

    let html = `
        <h4>Cayley Table of Z${n}</h4>
        <p>Operation: Addition modulo ${n}</p>
        <table>
            <tr>
                <th>+</th>
    `;

    for (let j = 0; j < n; j++) {
        html += `<th>${j}</th>`;
    }

    html += "</tr>";

    for (let i = 0; i < n; i++) {
        html += `<tr><th>${i}</th>`;

        for (let j = 0; j < n; j++) {
            html += `<td>${(i + j) % n}</td>`;
        }

        html += "</tr>";
    }

    html += "</table>";

    output.innerHTML = html;
}

// =====================================
// 6. WELCOME MESSAGE
// =====================================

console.log("Algebra II Group Explorer Loaded Successfully!");
console.log("Welcome to Artifact 1!");
