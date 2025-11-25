// Login Form Handler
const loginForm = document.querySelector("#login-form");

if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const username = loginForm.username.value;
        const password = loginForm.password.value;
        const role = loginForm.role.value;
        
        if (!username || !password || !role) {
            alert("Please fill in all fields.");
            return;
        }
        
        // Simple authentication (in production, this would connect to a backend)
        if (role === "teacher") {
            // Store user info in sessionStorage
            sessionStorage.setItem("userRole", "teacher");
            sessionStorage.setItem("username", username);
            window.location.href = "teacher.html";
        } else if (role === "student") {
            sessionStorage.setItem("userRole", "student");
            sessionStorage.setItem("username", username);
            window.location.href = "student.html";
        }
    });
}

// Reservation Form Handler
const reservationForm = document.querySelector("#reservation-form");

if (reservationForm) {
    reservationForm.addEventListener("submit", (event) => {
        event.preventDefault();
        
        const formData = new FormData(reservationForm);
        const lab = formData.get("lab");
        const date = formData.get("date");
        const time = formData.get("time");
        const purpose = formData.get("purpose");
        
        if (!lab || !date || !time || !purpose) {
            alert("Please fill in all required fields.");
            return;
        }
        
        // Store reservation in localStorage (for demo purposes)
        const reservations = JSON.parse(localStorage.getItem("reservations") || "[]");
        const newReservation = {
            id: Date.now(),
            lab: lab,
            date: date,
            time: time,
            duration: formData.get("duration"),
            purpose: purpose,
            equipment: formData.get("equipment") || "None",
            participants: formData.get("participants") || "1",
            status: "pending",
            createdAt: new Date().toISOString()
        };
        
        reservations.push(newReservation);
        localStorage.setItem("reservations", JSON.stringify(reservations));
        
        // Show success message
        const summary = `Reservation submitted successfully!\n\n` +
            `Laboratory: ${lab}\n` +
            `Date: ${new Date(date).toLocaleDateString()}\n` +
            `Time: ${time}\n` +
            `Status: Pending Approval\n\n` +
            `Your reservation will be reviewed by a teacher.`;
        
        alert(summary);
        
        // Redirect based on user role
        const userRole = sessionStorage.getItem("userRole");
        if (userRole === "teacher") {
            window.location.href = "teacher.html";
        } else {
            window.location.href = "student.html";
        }
    });
}

// Check authentication on protected pages
function checkAuth() {
    const userRole = sessionStorage.getItem("userRole");
    const currentPage = window.location.pathname.split("/").pop();
    
    // If not logged in and trying to access protected pages
    if (!userRole && currentPage !== "index.html" && currentPage !== "") {
        window.location.href = "index.html";
    }
}

// Run auth check on page load
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", checkAuth);
} else {
    checkAuth();
}
