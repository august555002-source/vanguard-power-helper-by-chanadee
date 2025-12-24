const zones = {
    left: { base: 0, bonus: 0, crit: 1 },
    center: { base: 0, bonus: 0, crit: 1 },
    right: { base: 0, bonus: 0, crit: 1 }
};

let drive = 1;
let personaUsed = false;

function update(zone) {
    zones[zone].base =
        parseInt(document.getElementById(`base-${zone}`).value) || 0;
    document.getElementById(`power-${zone}`).textContent =
        zones[zone].base + zones[zone].bonus;
    document.getElementById(`crit-${zone}`).textContent =
        `Crit: ${zones[zone].crit}`;
}

function addPower(zone, value) {
    zones[zone].bonus += value;
    update(zone);
}

function addCrit(zone) {
    zones[zone].crit += 1;
    update(zone);
}

function addDrive(value) {
    drive = Math.max(0, drive + value);
    document.getElementById("drive").textContent = `Drive: ${drive}`;
}

function personaRide() {
    if (personaUsed) return;
    personaUsed = true;
    document.getElementById("persona").classList.add("active");
    ["left", "center", "right"].forEach(z => {
        zones[z].bonus += 10000;
        update(z);
    });
}

function frontTrigger() {
    ["left", "center", "right"].forEach(z => {
        zones[z].bonus += 10000;
        update(z);
    });
}

function resetAll() {
    personaUsed = false;
    document.getElementById("persona").classList.remove("active");
    drive = 1;
    document.getElementById("drive").textContent = "Drive: 1";

    ["left", "center", "right"].forEach(z => {
        zones[z].bonus = 0;
        zones[z].crit = 1;
        update(z);
    });
}

["left", "center", "right"].forEach(z => {
    document
        .getElementById(`base-${z}`)
        .addEventListener("input", () => update(z));
});
