console.log("Socket.IO client script loaded.");

// Connect to Socket.IO server
const socket = io();

// Verify connection
socket.on('connect', () =\u003e {
  console.log('Socket.IO client connected:', socket.id);
});

// Listen for 'newAlert' events
socket.on('newAlert', (data) =\u003e {
  console.log('New alert received:', data);
  if (typeof showToast === 'function') {
    showToast(data.message, 3000, data.type || 'info');
  } else {
    console.error('showToast function is not defined.');
    // Fallback for notification if showToast is not available
    alert(data.message);
  }
});

// Listen for 'reportCreated' events (for admins)
socket.on('reportCreated', (data) =\u003e {
  console.log('New report created notification received:', data);
  if (typeof showToast === 'function') {
    showToast(`New report created for event: ${data.eventName} by ${data.reporterName}`, 5000, 'warning');
  } else {
    console.error('showToast function is not defined.');
    // Fallback for notification if showToast is not available
    alert(`New report created for event: ${data.eventName} by ${data.reporterName}`);
  }
});