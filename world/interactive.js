document.getElementById('timer-btn').addEventListener('click', function() {
  let startTime = new Date().getTime();
  setInterval(function() {
    let currentTime = new Date().getTime();
    let timePassed = currentTime - startTime;
    let minutes = Math.floor(timePassed / (1000 * 60));
    let seconds = Math.floor((timePassed % (1000 * 60)) / 1000);
    document.getElementById('timer-display').textContent = `Time Passed: ${minutes} minutes and ${seconds} seconds`;
  }, 1000);
});
