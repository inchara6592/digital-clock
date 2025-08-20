function updateClock() {
  const now = new Date();
  const hrs = String(now.getHours()).padStart(2, '0');
  const mins = String(now.getMinutes()).padStart(2, '0');
  const secs = String(now.getSeconds()).padStart(2, '0');
  document.getElementById("clock").innerText = ${hrs}:${mins}:${secs};

  if (alarmTime && ${hrs}:${mins} === alarmTime) {
    alert("⏰ Alarm Ringing!");
    alarmTime = null;
  }
}

let alarmTime = null;

function setAlarm() {
  const input = document.getElementById("alarmTime").value;
  if (input) {
    alarmTime = input;
    document.getElementById("alarmStatus").innerText = Alarm set for ${alarmTime};
  }
}

setInterval(updateClock, 1000);