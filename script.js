let temperatureTimer;
let vibrationTimer;
let monitoring = true;

function startMonitoring() {
    monitoring = true;
    document.getElementById("monitorStatus").innerText =
        "Monitoring: Running";
}

function stopMonitoring() {
    monitoring = false;
    document.getElementById("monitorStatus").innerText =
        "Monitoring: Stopped";
}
const ctx = document.getElementById('vibrationChart');

const vibrationChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['1', '2', '3', '4', '5', '6'],
        datasets: [{
            label: 'Vibration Level',
            data: [10, 18, 12, 22, 15, 25],
            borderColor: '#38bdf8',
            backgroundColor: '#38bdf8',
            tension: 0.7
        }]
    },
    options: {
        responsive: true
    }
});
const axisCtx = document.getElementById("axisChart");

const axisChart = new Chart(axisCtx, {
    type: "line",
    data: {
        labels: [],
        datasets: [
            {
                label: "X Axis",
                data: [],
                borderColor: "red",
                tension: 0.3
            },
            {
                label: "Y Axis",
                data: [],
                borderColor: "yellow",
                tension: 0.3
            },
            {
                label: "Z Axis",
                data: [],
                borderColor: "blue",
                tension: 0.3
            }
        ]
    },
    options: {
        responsive: true
    }
});
let temperature = 35;

setInterval(() => {
    if (!monitoring) return;

    temperature++;

    if (temperature > 40) {
        temperature = 35;
    }

    document.getElementById("temperature").innerText =
        temperature + " °C";

    const tempStatus = document.getElementById("temperatureStatus");

    if (temperature >= 39) {
        if (tempStatus.innerText !== "High Temperature") {
    addAlert("High temperature detected");
}
        document.getElementById("temperatureStatus").style.color = "orange";
        tempStatus.innerText = "High Temperature";
        tempStatus.style.color = "orange";
    } else {
        tempStatus.innerText = "Normal Temperature";
tempStatus.style.color = "#22c55e";
        tempStatus.innerText = "Normal Temperature";
        tempStatus.style.color = "#22c55e";
    }

}, 2000);

let vibration = 12;
let vibrationSamples = [];

setInterval(() => {
    if (!monitoring) return;

    vibration = Math.floor(Math.random() * 10) + 10;
    let x = (Math.random() * 0.5).toFixed(2);
let y = (Math.random() * 0.5).toFixed(2);
let z = (Math.random() * 0.5).toFixed(2);
let combined = Math.sqrt(
    (Number(x) ** 2 + Number(y) ** 2 + Number(z) ** 2) / 3
);

document.getElementById("combinedRMS").innerText =
    combined.toFixed(2);

document.getElementById("xAxis").innerText = x;
document.getElementById("yAxis").innerText = y;
document.getElementById("zAxis").innerText = z;
axisChart.data.labels.push("");

axisChart.data.datasets[0].data.push(Number(x));
axisChart.data.datasets[1].data.push(Number(y));
axisChart.data.datasets[2].data.push(Number(z));

if (axisChart.data.labels.length > 10) {
    axisChart.data.labels.shift();

    axisChart.data.datasets.forEach(dataset => {
        dataset.data.shift();
    });
}

axisChart.update();
    vibrationSamples.push(vibration);

if (vibrationSamples.length > 10) {
    vibrationSamples.shift();
}
let peak = Math.max(...vibrationSamples);

document.getElementById("peakValue").innerText =
    peak.toFixed(2);

let sumSquares = vibrationSamples.reduce(
    (sum, value) => sum + value * value, 0
);

let rms = Math.sqrt(sumSquares / vibrationSamples.length);

document.getElementById("rmsValue").innerText =
    rms.toFixed(2);

    checkMotorHealth(vibration);

    document.getElementById("vibration").innerText =
        vibration + " mm/s";

    vibrationChart.data.labels.push("");
    vibrationChart.data.datasets[0].data.push(vibration);

    if (vibrationChart.data.labels.length > 10) {
        vibrationChart.data.labels.shift();
        vibrationChart.data.datasets[0].data.shift();
    }

    vibrationChart.update();

}, 2000);

    function checkMotorHealth(value) {
    const status = document.getElementById("faultStatus");
    const condition = document.getElementById("motorCondition");
    const health = document.getElementById("machineHealth");
    const bar = document.querySelector(".progress-bar");
    const motorStatus = document.getElementById("motorStatus");
    const motorStatusText = document.getElementById("motorStatusText");
    const alertMessage = document.getElementById("alertMessage");
    const vibrationStatus = document.getElementById("vibrationStatus");

    let score = 100;
    const predictionStatus = document.getElementById("predictionStatus");
const predictionMessage = document.getElementById("predictionMessage");

if (value >= 20) {
    predictionStatus.innerText = "Possible Fault";
    predictionMessage.innerText = "High vibration detected. Motor inspection recommended.";
    predictionStatus.style.color = "red";
} else if (value >= 18) {
    predictionStatus.innerText = "Abnormal Pattern";
    predictionMessage.innerText = "Increased vibration detected. Monitor the motor.";
    predictionStatus.style.color = "orange";
} else {
    predictionStatus.innerText = "No Fault Indicated";
    predictionMessage.innerText = "Vibration is within the demo normal range.";
    predictionStatus.style.color = "#22c55e";
}

    if (value >= 18) score -= 15;
    if (value >= 20) score -= 20;
    if (temperature >= 39) score -= 10;

    let previousStatus = status.innerText;
    let newStatus;

    if (score >= 90) {
        newStatus = "NORMAL";
        condition.innerText = "Machine Condition: Healthy";
        motorStatus.innerText = "RUNNING";
        motorStatusText.innerText = "Motor is operating normally";
        vibrationStatus.innerText = "Normal Vibration";
        alertMessage.innerText = "No faults detected";
        status.style.color = "#22c55e";
        bar.style.backgroundColor = "#22c55e";
        vibrationStatus.style.color = "#22c55e";
        alertMessage.style.color = "#22c55e";
    } else if (score >= 70) {
        newStatus = "WARNING";
        condition.innerText = "Machine Condition: Warning";
        motorStatus.innerText = "CHECK MOTOR";
        motorStatusText.innerText = "Motor requires attention";
        vibrationStatus.innerText = "High Vibration";
        alertMessage.innerText = "Warning: Abnormal readings detected";
        status.style.color = "orange";
        bar.style.backgroundColor = "orange";
        vibrationStatus.style.color = "orange";
        alertMessage.style.color = "orange";
    } else {
        newStatus = "CRITICAL";
        condition.innerText = "Machine Condition: Critical";
        motorStatus.innerText = "CHECK MOTOR";
        motorStatusText.innerText = "Critical readings detected";
        vibrationStatus.innerText = "High Vibration";
        alertMessage.innerText = "Critical: Immediate inspection required";
        status.style.color = "red";
        bar.style.backgroundColor = "red";
        vibrationStatus.style.color = "red";
        alertMessage.style.color = "red";
    }

    status.innerText = newStatus;
    health.innerText = score + "/100";
    bar.style.width = score + "%";

    if (previousStatus !== newStatus && newStatus !== "NORMAL") {
        addAlert("Motor condition: " + newStatus);
    }
}

function updateDateTime() {
    const now = new Date();

    document.getElementById("dateTime").innerText =
        now.toLocaleString();
}

updateDateTime();

setInterval(updateDateTime, 1000);
function addAlert(message) {
    const history = document.getElementById("alertHistory");
    const item = document.createElement("li");

    item.innerText = new Date().toLocaleTimeString() + " - " + message;

    history.prepend(item);

    if (history.children.length > 5) {
        history.removeChild(history.lastElementChild);
    }
}
function clearAlerts() {
    document.getElementById("alertHistory").innerHTML = "";
}
document.getElementById("sensorStatus").innerText =
    "Sensor: Simulation Mode";
    
    function resetMonitoring() {
    monitoring = true;
    temperature = 35;
    vibration = 12;
    vibrationSamples = [];

    document.getElementById("vibration").innerText = "12 mm/s";
    document.getElementById("temperature").innerText = "35 °C";
    document.getElementById("rmsValue").innerText = "0.00";
    document.getElementById("peakValue").innerText = "0.00";
    document.getElementById("combinedRMS").innerText = "0.00";

    document.getElementById("xAxis").innerText = "0.00";
    document.getElementById("yAxis").innerText = "0.00";
    document.getElementById("zAxis").innerText = "0.00";

    document.getElementById("temperatureStatus").innerText = "Normal Temperature";

    vibrationChart.data.labels = [];
    vibrationChart.data.datasets[0].data = [];
    vibrationChart.update();

    axisChart.data.labels = [];
    axisChart.data.datasets.forEach(dataset => dataset.data = []);
    axisChart.update();

    document.getElementById("monitorStatus").innerText = "Monitoring: Running";

    checkMotorHealth(12);
}
function testHealthy() {
    monitoring = false;
    temperature = 35;
    vibration = 12;
    document.getElementById("vibration").innerText = "12 mm/s";
    document.getElementById("monitorStatus").innerText = "Testing: Healthy";
    checkMotorHealth(12);
}

function testWarning() {
    monitoring = false;
    temperature = 35;
    vibration = 18;
    document.getElementById("vibration").innerText = "18 mm/s";
    document.getElementById("monitorStatus").innerText = "Testing: Warning";
    checkMotorHealth(18);
}

function testCritical() {
    monitoring = false;
    temperature = 35;
    vibration = 20;
    document.getElementById("vibration").innerText = "20 mm/s";
    document.getElementById("monitorStatus").innerText = "Testing: Critical";
    checkMotorHealth(20);
}