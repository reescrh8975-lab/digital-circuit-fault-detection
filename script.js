const gate = document.getElementById("gate");
const inputA = document.getElementById("inputA");
const inputB = document.getElementById("inputB");
const simulateBtn = document.getElementById("simulateBtn");
const resetBtn = document.getElementById("resetBtn");
const faultIndicator = document.getElementById("faultIndicator");
const gateSummary = document.getElementById("gateSummary");
const output = document.getElementById("output");
const status = document.getElementById("status");
const circuitDiagram = document.getElementById("circuitDiagram");
const faultPercentage = document.getElementById("faultPercentage");
const tableBtn = document.getElementById("tableBtn");
const truthTable = document.getElementById("truthTable");

const expectedOutput = document.getElementById("expectedOutput");
const faultBtn = document.getElementById("faultBtn");
const faultResult = document.getElementById("faultResult");

const reportBtn = document.getElementById("reportBtn");
const testReport = document.getElementById("testReport");
const faultModel = document.getElementById("faultModel");
const downloadBtn = document.getElementById("downloadBtn");
const totalTestsDisplay = document.getElementById("totalTests");
const totalPassedDisplay = document.getElementById("totalPassed");
const totalFailedDisplay = document.getElementById("totalFailed");
const testHistory = document.getElementById("testHistory");
const historySearch = document.getElementById("historySearch");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
function calculateGate(selectedGate, a, b) {
    switch (selectedGate) {
        case "AND": return a & b;
        case "OR": return a | b;
        case "NOT": return a === 0 ? 1 : 0;
        case "NAND": return (a & b) === 1 ? 0 : 1;
        case "NOR": return (a | b) === 1 ? 0 : 1;
        case "XOR": return a !== b ? 1 : 0;
        case "XNOR": return a === b ? 1 : 0;
        default: return 0;
    }
}

// CIRCUIT SIMULATION
simulateBtn.addEventListener("click", function () {

    const a = Number(inputA.value);
    const b = Number(inputB.value);
    const selectedGate = gate.value;

    const result = calculateGate(selectedGate, a, b);

    output.textContent = result;
    status.textContent = "Simulation completed successfully!";


circuitDiagram.innerHTML = `
    <svg width="320" height="180" viewBox="0 0 320 180">

        <text x="20" y="45" fill="white" font-size="16">A = ${a}</text>
        <text x="20" y="125" fill="white" font-size="16">B = ${b}</text>

        <line x1="60" y1="40" x2="120" y2="40"
              stroke="#60A5FA" stroke-width="3"/>

        <line x1="60" y1="120" x2="120" y2="120"
              stroke="#60A5FA" stroke-width="3"/>

        <rect x="120" y="25" width="100" height="110"
              rx="15" fill="#1E3A8A"
              stroke="#60A5FA" stroke-width="3"/>

        <text x="170" y="85"
              text-anchor="middle"
              fill="white"
              font-size="20"
              font-weight="bold">${selectedGate}</text>

        <line x1="220" y1="80" x2="270" y2="80"
              stroke="#60A5FA" stroke-width="3"/>

        <text x="270" y="65"
              fill="white"
              font-size="16">Y</text>

        <text x="270" y="105"
              fill="#86EFAC"
              font-size="18"
              font-weight="bold">${result}</text>

    </svg>
`;
});

// TRUTH TABLE
tableBtn.addEventListener("click", function () {

    const selectedGate = gate.value;

    let html = `
        <table>
            <tr>
                <th>Input A</th>
                <th>Input B</th>
                <th>Output</th>
            </tr>
    `;

    for (let a = 0; a <= 1; a++) {
        for (let b = 0; b <= 1; b++) {

            const result = calculateGate(selectedGate, a, b);

            html += `
                <tr>
                    <td>${a}</td>
                    <td>${b}</td>
                    <td>${result}</td>
                </tr>
            `;
        }
    }

    html += "</table>";

    truthTable.innerHTML = html;
});

// MANUAL FAULT COMPARISON
faultBtn.addEventListener("click", function () {

    const a = Number(inputA.value);
    const b = Number(inputB.value);
    const selectedGate = gate.value;

    const actualOutput = calculateGate(selectedGate, a, b);
    const expected = Number(expectedOutput.value);

    if (actualOutput === expected) {

        faultResult.textContent =
            "PASS - No logical mismatch detected for this test.";

        faultResult.className = "pass";

    } else {

        faultResult.textContent =
            "FAIL - Output mismatch detected!";

        faultResult.className = "fail";
    }
});

// AUTOMATED TEST REPORT
reportBtn.addEventListener("click", function () {

    const selectedGate = gate.value;
    const selectedFault = faultModel.value;

    const inputs = selectedGate === "NOT"
        ? [[0, 0], [1, 0]]
        : [[0, 0], [0, 1], [1, 0], [1, 1]];

    let total = 0;
    let passed = 0;
    let failed = 0;
    let testDetails = "";
    if (failed === 0) {
    faultIndicator.textContent = "SYSTEM HEALTHY - No faults detected";
    faultIndicator.className = "fault-indicator healthy";
} else {
    faultIndicator.textContent = "FAULT DETECTED - Output mismatch found";
    faultIndicator.className = "fault-indicator fault-detected";
}

    inputs.forEach(function (pair) {

        const a = pair[0];
        const b = pair[1];

        const expected = calculateGate(selectedGate, a, b);
        let actual = expected;

        // SIMULATED FAULT INJECTION
        if (selectedFault === "stuck0") {
            actual = 0;
        }

        else if (selectedFault === "stuck1") {
            actual = 1;
        }

        total++;

        if (actual === expected) {

            passed++;

            testDetails += `
                <p class="report-pass">
                    A=${a}, B=${b} | Expected=${expected} |
                    Actual=${actual} | PASS
                </p>
            `;

        } else {

            failed++;

            testDetails += `
                <p class="report-fail">
                    A=${a}, B=${b} | Expected=${expected} |
                    Actual=${actual} | MISMATCH
                </p>
            `;
        }
    });

    testReport.innerHTML = `
        <h3>Verification Summary</h3>

        <p>Gate Tested: ${selectedGate}</p>

        <p>Fault Model:
        ${faultModel.options[faultModel.selectedIndex].text}</p>

        <p>Total Test Cases: ${total}</p>

        <p class="report-pass">Passed: ${passed}</p>

        <p class="report-fail">Mismatches: ${failed}</p>

        <p class="${failed === 0 ? 'fault-free' : 'fault-detected'}">
            ${failed === 0
                ? "No mismatch detected in the selected test cases."
                : "Simulated fault detected by output comparison!"}
        </p>

        <hr>

        ${testDetails}
    `;
    const detectionRate = total === 0 ? 0 : (failed / total) * 100;

faultPercentage.innerHTML = `
    <p>Fault Detection Rate: ${detectionRate.toFixed(1)}%</p>

    <div class="progress-container">
        <div class="progress-bar"
             style="width: ${detectionRate}%">
        </div>
    </div>
`;
totalTestsDisplay.textContent = total;
totalPassedDisplay.textContent = passed;
totalFailedDisplay.textContent = failed;
gateSummary.innerHTML = `
    <div class="gate-summary-card">
        <h3>${selectedGate} Gate</h3>
        <p>Total Tests: ${total}</p>
        <p>Passed: ${passed}</p>
        <p>Mismatches: ${failed}</p>
        <p>Detection Rate: ${detectionRate.toFixed(1)}%</p>
    </div>
`;
testHistory.innerHTML = `
    <div class="history-item">
        <h3>${selectedGate} Gate</h3>
        <p>Fault Model: ${faultModel.options[faultModel.selectedIndex].text}</p>
        <p>Total Tests: ${total}</p>
        <p>Passed: ${passed}</p>
        <p>Mismatches: ${failed}</p>
        <p>Detection Rate: ${detectionRate.toFixed(1)}%</p>
    </div>
` + testHistory.innerHTML;
});
downloadBtn.addEventListener("click", function () {

    const reportText = testReport.innerText;

    if (!reportText.trim()) {
        alert("Please generate the test report first!");
        return;
    }

    const file = new Blob([reportText], {
        type: "text/plain"
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "Digital_Circuit_Test_Report.txt";

    link.click();

    URL.revokeObjectURL(link.href);
});
resetBtn.addEventListener("click", function () {

    inputA.value = "0";
    inputB.value = "0";

    output.textContent = "—";
    status.textContent = "System reset successfully!";

    truthTable.innerHTML = "";
    faultResult.textContent = "";
    testReport.innerHTML = "";
    faultPercentage.innerHTML = "";
    testHistory.innerHTML = "No tests performed yet.";

    totalTestsDisplay.textContent = "0";
    totalPassedDisplay.textContent = "0";
    totalFailedDisplay.textContent = "0";

    circuitDiagram.innerHTML = `
        <p>Select a gate and click Simulate to view the circuit.</p>
    `;
});
historySearch.addEventListener("input", function () {
    const searchValue = historySearch.value.toLowerCase();
    const historyItems = testHistory.querySelectorAll(".history-item");

    historyItems.forEach(function (item) {
        const gateName = item.textContent.toLowerCase();

        if (gateName.includes(searchValue)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
});
clearHistoryBtn.addEventListener("click", function () {
    const confirmClear = confirm("Are you sure you want to clear test history?");

    if (confirmClear) {
        testHistory.innerHTML = "<p>No tests performed yet.</p>";
        historySearch.value = "";

        totalTestsDisplay.textContent = "0";
        totalPassedDisplay.textContent = "0";
        totalFailedDisplay.textContent = "0";

        gateSummary.innerHTML = "<p>No gate tests recorded yet.</p>";

        alert("Test history cleared successfully!");
    }
});