// BLOP DA Calculator
if (document.getElementById("activityContainer")) {
    const dayConfig = {
        1: {
            title: "Day 1 - Intel Training",
            description: "Intel tasks, stamina, gathering and resources.",
            activities: [
                { id: "intelTask", name: "Intel Task", description: "10,000 points / task", points: 10000, unit: "tasks" },
                { id: "stamina", name: "Stamina", description: "150 points / stamina", points: 150, unit: "stamina" },
                { id: "heroExp", name: "Hero EXP", description: "1 point / 250 EXP", points: 1 / 250, unit: "EXP" },
                { id: "engineLog", name: "Engine Log", description: "2 points / item", points: 2, unit: "items" },
                { id: "engineIron", name: "Engine Iron", description: "2,000 points / item", points: 2000, unit: "items" },
                { id: "food", name: "Gathering Food", description: "25 points / 100 Food", points: 25 / 100, unit: "Food" },
                { id: "wood", name: "Gathering Wood", description: "25 points / 100 Wood", points: 25 / 100, unit: "Wood" },
                { id: "coins", name: "Gathering Coins", description: "25 points / 60 Coins", points: 25 / 60, unit: "Coins" },
                { id: "gems", name: "Eligible Gem Spending", description: "30 points / Gem", points: 30, unit: "Gems" }
            ]
        },
        2: {
            title: "Day 2 - Castle Expansion",
            description: "Construction, building power and decorations.",
            activities: [
                { id: "construction", name: "Construction Speedup", description: "50 points / minute", points: 50, unit: "minutes" },
                { id: "buildingPower", name: "Building Power", description: "10 points / Power", points: 10, unit: "Power" },
                { id: "urWagon", name: "UR Wagon", description: "100,000 points / wagon", points: 100000, unit: "wagons" },
                { id: "urBounty", name: "UR Bounty Task", description: "75,000 points / task", points: 75000, unit: "tasks" },
                { id: "decorPiece", name: "Decor Piece", description: "1,000 points / piece", points: 1000, unit: "pieces" },
                { id: "ssrDecoration", name: "SSR Decoration", description: "20,000 points / decoration", points: 20000, unit: "decorations" },
                { id: "urDecoration", name: "UR Decoration", description: "100,000 points / decoration", points: 100000, unit: "decorations" },
                { id: "workerTicket", name: "Worker Recruitment Ticket", description: "1,500 points / ticket", points: 1500, unit: "tickets" },
                { id: "gems", name: "Eligible Gem Spending", description: "30 points / Gem", points: 30, unit: "Gems" }
            ]
        }
    };

    let currentDay = 1;
    const dayInputs = { 1: {}, 2: {} };

    const formatNumber = value => Math.floor(value).toLocaleString("en-US");

    function renderActivities() {
        const config = dayConfig[currentDay];
        document.getElementById("dayTitle").textContent = config.title;
        document.getElementById("dayDescription").textContent = config.description;

        const container = document.getElementById("activityContainer");
        container.innerHTML = "";

        config.activities.forEach(activity => {
            const col = document.createElement("div");
            col.className = "col-12 col-md-6";
            const card = document.createElement("div");
            card.className = "activity-card";
            const name = document.createElement("div");
            name.className = "activity-name";
            name.textContent = activity.name;
            const description = document.createElement("div");
            description.className = "activity-score";
            description.textContent = activity.description;
            const input = document.createElement("input");
            input.type = "number";
            input.min = "0";
            input.step = "any";
            input.className = "form-control";
            input.placeholder = "Enter " + activity.unit;
            input.value = dayInputs[currentDay][activity.id] ?? "";
            input.addEventListener("input", () => {
                dayInputs[currentDay][activity.id] = Math.max(0, Number(input.value) || 0);
                calculate();
            });
            card.append(name, description, input);
            col.appendChild(card);
            container.appendChild(col);
        });
        calculate();
    }

    function calculate() {
        const config = dayConfig[currentDay];
        let total = 0;

        config.activities.forEach(activity => {
            const quantity = Number(dayInputs[currentDay][activity.id]) || 0;
            total += quantity * activity.points;
        });

        const target = Math.max(1, Number(document.getElementById("targetPoints").value) || 1);
        const remaining = Math.max(0, target - total);
        const progress = Math.min(100, total / target * 100);

        document.getElementById("totalPoints").textContent = formatNumber(total);
        document.getElementById("targetDisplay").textContent = formatNumber(target);
        document.getElementById("remainingPoints").textContent = formatNumber(remaining);
        document.getElementById("progressText").textContent = progress.toFixed(1) + "%";
        document.getElementById("progressBar").style.width = progress + "%";

        const status = document.getElementById("targetStatus");
        status.textContent = total >= target ? "Target reached" : "Not reached";
        status.style.color = total >= target ? "var(--success)" : "var(--muted)";

    }

    document.querySelectorAll("#dayTabs button").forEach(button => {
        button.addEventListener("click", () => {
            currentDay = Number(button.dataset.day);
            document.querySelectorAll("#dayTabs button").forEach(tab => tab.classList.remove("active"));
            button.classList.add("active");
            renderActivities();
        });
    });

    document.getElementById("targetPoints").addEventListener("input", calculate);

    document.getElementById("resetCalculator").addEventListener("click", () => {
        if (!window.confirm("Reset all activities for this day?")) return;
        dayInputs[currentDay] = {};
        renderActivities();
    });

    document.getElementById("copyResult").addEventListener("click", async () => {
        const config = dayConfig[currentDay];
        let total = 0;
        const lines = [];

        config.activities.forEach(activity => {
            const quantity = Number(dayInputs[currentDay][activity.id]) || 0;
            const points = quantity * activity.points;
            total += points;
            if (quantity > 0) lines.push(`${activity.name}: ${formatNumber(points)} points`);
        });

        const target = Math.max(1, Number(document.getElementById("targetPoints").value) || 1);
        const output = [
            "BLOP ALLIANCE DUEL CALCULATOR",
            config.title,
            "",
            ...lines,
            "",
            `Total: ${formatNumber(total)}`,
            `Target: ${formatNumber(target)}`,
            `Remaining: ${formatNumber(Math.max(0, target - total))}`,
            `Progress: ${Math.min(100, total / target * 100).toFixed(1)}%`
        ].join("\n");

        try {
            await navigator.clipboard.writeText(output);
            alert("Result copied successfully.");
        } catch (error) {
            const textarea = document.createElement("textarea");
            textarea.value = output;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            textarea.remove();
            alert("Result copied.");
        }
    });

    renderActivities();

}
