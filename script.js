/**
 * Updates the time in milliseconds every second to maintain
 * the test-user-time requirement.
 */
function updateTime() {
    const timeElement = document.getElementById('current-time');
    if (timeElement) {
        timeElement.textContent = Date.now().toString();
    }
}

// Initial render
updateTime();

// Update every 1000ms for efficiency, though Date.now() 
// will always be fresh whenever the function runs.
setInterval(updateTime, 1000);