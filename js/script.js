var wheelPages = [
    { name: "Home", url: "index.html", desc: "Biography, local CV video placeholder and social links." },
    { name: "Academic", url: "academic.html", desc: "Lycee Pilote Sfax Farhat Hached, ISET (DSI), and 1st year CE at IIT Sfax." },
    { name: "IT Skills", url: "skills.html", desc: "Full-stack web, Java/Spring Boot, Python/Django, C, .NET, SQL, and languages." },
    { name: "Internships", url: "internships.html", desc: "Experiences at Societe HIGH-TECH, Cowter and Dk Soft (microservices & Spring Boot)." },
    { name: "Events", url: "events.html", desc: "GDSC membership, AI events, DevFest, and technical workshops." },
    { name: "Courses", url: "courses.html", desc: "Core coursework, software engineering labs, and web programming projects." },
    { name: "Passions", url: "passions.html", desc: "Technology, creative design, languages, and personal qualities." },
    { name: "Video Quiz", url: "quiz.html", desc: "Interactive quiz based on 'How the Internet Works in 5 Minutes' with dynamic scoring." },
    { name: "Contact", url: "contact.html", desc: "Get in touch with Rahma Dalansi via email or the contact form." },
    { name: "IIT Sfax", url: "testimonial.html", desc: "My testimonial about IIT Sfax." }
];

// Tracks the wheel's current rotation angle and active page index
var currentAngle = 0;
var currentIndex = 0;

// Rotates the wheel forward/backward by `step` slices and updates the preview card
function turnWheel(step) {
    var wheel = document.getElementById("vintageWheel");
    var titleEl = document.getElementById("wheelPageTitle");
    var descEl = document.getElementById("wheelPageDesc");
    var linkEl = document.getElementById("wheelPageLink");

    // Exit safely if called on a page without the wheel
    if (!wheel) {
        return;
    }

    // Calculate slice rotation and wrap index around the array length
    var sliceAngle = 360 / wheelPages.length;
    currentIndex = (currentIndex + step + wheelPages.length) % wheelPages.length;
    currentAngle = -(currentIndex * sliceAngle);

    // Apply CSS rotation and update preview title, description, and link
    wheel.style.transform = "rotate(" + currentAngle + "deg)";
    titleEl.innerHTML = (currentIndex + 1) + ". " + wheelPages[currentIndex].name;
    descEl.innerHTML = wheelPages[currentIndex].desc;
    linkEl.href = wheelPages[currentIndex].url;
    linkEl.innerHTML = "Open " + wheelPages[currentIndex].name + " Page";
}

// Spins the wheel forward by a random number of steps (1 to 5)
function spinRandomWheel() {
    var randomSteps = Math.floor(Math.random() * 5) + 1;
    turnWheel(randomSteps);
}

/* ---------------------------------------------------------
   2. INTERACTIVE VIDEO QUIZ (quiz.html)
   Updates the confidence slider display, grades all 10
   questions, assigns a score profile, and displays feedback.
   --------------------------------------------------------- */

// Keeps the displayed confidence score (e.g., "5 / 10") synced with the range slider
function updateConfidenceLabel() {
    var slider = document.getElementById("q10Confidence");
    var readout = document.getElementById("confidenceValue");
    if (slider && readout) {
        readout.innerHTML = slider.value + " / 10";
    }
}

// Grades all quiz inputs, builds the answer review list, and shows the result box
function checkVideoQuiz() {
    var form = document.getElementById("quizForm");
    var score = 0;
    var maxScore = 10;
    var feedback = "<h3>Detailed Answer Review</h3><ul class='vintage-list'>";

    // Q1: Radio button — physical nature of the Internet
    if (getRadioValue(form.elements["q1"]) === "b") {
        score = score + 1;
        feedback = feedback + "<li><strong>Q1 (Correct):</strong> The Internet is a physical wire/cable buried in the ground (and under the sea).</li>";
    } else {
        feedback = feedback + "<li><strong>Q1 (Incorrect):</strong> According to the video, the Internet is not a fuzzy cloud—it is a physical wire buried in the ground.</li>";
    }

    // Q2: Radio button — computers connected directly to the Internet
    if (getRadioValue(form.elements["q2"]) === "c") {
        score = score + 1;
        feedback = feedback + "<li><strong>Q2 (Correct):</strong> Computers connected directly to the Internet are called <strong>Servers</strong>.</li>";
    } else {
        feedback = feedback + "<li><strong>Q2 (Incorrect):</strong> They are called <strong>Servers</strong> (our devices are clients).</li>";
    }

    // Q3: Dropdown — how client devices connect (ISP)
    var q3Val = document.getElementById("q3Select").value;
    if (q3Val === "isp") {
        score = score + 1;
        feedback = feedback + "<li><strong>Q3 (Correct):</strong> Clients connect through an Internet Service Provider (ISP).</li>";
    } else {
        feedback = feedback + "<li><strong>Q3 (Incorrect):</strong> Clients connect through an <strong>Internet Service Provider (ISP)</strong>.</li>";
    }

    // Q4: Checkboxes — only "Routers" must be checked
    var cRouters = document.getElementById("q4Routers").checked;
    var cPrinter = document.getElementById("q4Printer").checked;
    var cScanner = document.getElementById("q4Scanner").checked;
    if (cRouters === true && cPrinter === false && cScanner === false) {
        score = score + 1;
        feedback = feedback + "<li><strong>Q4 (Correct):</strong> <strong>Routers</strong> shuttle packets of information across the Internet.</li>";
    } else {
        feedback = feedback + "<li><strong>Q4 (Incorrect):</strong> The correct choice is only <strong>Routers</strong>.</li>";
    }

    // Q5: Radio button — contents of Internet packets
    if (getRadioValue(form.elements["q5"]) === "a") {
        score = score + 1;
        feedback = feedback + "<li><strong>Q5 (Correct):</strong> Packets carry e-mail, pictures, web pages, and other data.</li>";
    } else {
        feedback = feedback + "<li><strong>Q5 (Incorrect):</strong> Packets transmit e-mail, pictures, and web pages.</li>";
    }

    // Q6: Text input — IP address abbreviation (case-insensitive)
    var q6Val = document.getElementById("q6Text").value.trim().toLowerCase();
    if (q6Val === "ip" || q6Val === "ip address") {
        score = score + 1;
        feedback = feedback + "<li><strong>Q6 (Correct):</strong> Every device on the Internet uses an <strong>IP</strong> address.</li>";
    } else {
        feedback = feedback + "<li><strong>Q6 (Incorrect):</strong> The expected answer is <strong>IP</strong> (Internet Protocol).</li>";
    }

    // Q7: Number input — video duration in minutes
    var q7Val = parseInt(document.getElementById("q7Number").value, 10);
    if (q7Val === 5) {
        score = score + 1;
        feedback = feedback + "<li><strong>Q7 (Correct):</strong> The video is titled <em>How the Internet Works in 5 Minutes</em>.</li>";
    } else {
        feedback = feedback + "<li><strong>Q7 (Incorrect):</strong> The video is <strong>5</strong> minutes long.</li>";
    }

    // Q8: Dropdown — role of your laptop/phone when browsing
    var q8Val = document.getElementById("q8Select").value;
    if (q8Val === "client") {
        score = score + 1;
        feedback = feedback + "<li><strong>Q8 (Correct):</strong> Your laptop/phone acts as a <strong>client</strong> requesting data from servers.</li>";
    } else {
        feedback = feedback + "<li><strong>Q8 (Incorrect):</strong> Your device acts as a <strong>client</strong>.</li>";
    }

    // Q9: Radio button — packet routing and reassembly
    if (getRadioValue(form.elements["q9"]) === "a") {
        score = score + 1;
        feedback = feedback + "<li><strong>Q9 (Correct):</strong> Packets can travel different paths and are reassembled at the destination.</li>";
    } else {
        feedback = feedback + "<li><strong>Q9 (Incorrect):</strong> No—routers guide packets along available paths and the destination reassembles them.</li>";
    }

    // Q10: Range slider — bonus point for confidence >= 5
    var q10Val = parseInt(document.getElementById("q10Confidence").value, 10);
    if (q10Val >= 5) {
        score = score + 1;
        feedback = feedback + "<li><strong>Q10 (Bonus Point Earned):</strong> Great confidence level (" + q10Val + "/10)!</li>";
    } else {
        feedback = feedback + "<li><strong>Q10 (Reflection):</strong> You rated your confidence " + q10Val + "/10—try re-watching the video once more!</li>";
    }

    feedback = feedback + "</ul>";

    // Assign a result profile title, message, and color based on total score
    var profileTitle = "";
    var profileMsg = "";
    var profileColor = "#3d5248";

    if (score >= 9) {
        profileTitle = "Web Infrastructure Master";
        profileMsg = "Outstanding! You understand clients, servers, routers, IP addresses, and packet switching like a future engineer.";
        profileColor = "#3d5248";
    } else if (score >= 6) {
        profileTitle = "Rising Network Explorer";
        profileMsg = "Well done! You grasped the core ideas of how the Internet works. Review the missed points below to reach 10/10.";
        profileColor = "#8e5460";
    } else {
        profileTitle = "Curious Beginner";
        profileMsg = "Good start! Watch the 5-minute video again and pay special attention to the difference between clients, servers, and routers.";
        profileColor = "#6b4129";
    }

    // Inject the score summary and detailed feedback into the page and show it
    var resultHTML = "<h3 style='color:" + profileColor + ";'>Result: " + profileTitle + " (" + score + " / " + maxScore + ")</h3>";
    resultHTML = resultHTML + "<p><strong>" + profileMsg + "</strong></p>" + feedback;

    var resultBox = document.getElementById("quizResult");
    resultBox.innerHTML = resultHTML;
    resultBox.style.display = "block";

    alert("Quiz Complete! Your profile: " + profileTitle + " (" + score + "/" + maxScore + ")");
}

// Helper function: returns the value of the checked radio button in a group
function getRadioValue(radioList) {
    if (!radioList) {
        return "";
    }
    for (var i = 0; i < radioList.length; i++) {
        if (radioList[i].checked === true) {
            return radioList[i].value;
        }
    }
    return "";
}

/* ---------------------------------------------------------
   3. CONTACT FORM SUBMISSION VIA EMAILJS (contact.html)
   Validates the form fields and sends the message directly
   through EmailJS without reloading the page.
   --------------------------------------------------------- */
function sendEmail(event) {
    // Prevent default browser form submission / page reload
    event.preventDefault();

    // Read and trim values from the contact form
    var form = document.getElementById("contact-form");
    var formData = new FormData(form);
    var name = formData.get("name").trim();
    var email = formData.get("email").trim();
    var subject = formData.get("subject").trim();
    var message = formData.get("message").trim();

    // Ensure all fields are filled in before sending
    if (!name || !email || !subject || !message) {
        alert("Please fill in all fields before submitting.");
        return false;
    }

    // Template parameters matching the EmailJS template variables
    var params = {
        name: name,
        email: email,
        subject: subject,
        message: message
    };

    // Send email using EmailJS service ID, template ID, and public key
    emailjs.send(
        "rahma",               // Your Service ID
        "template_z5gwunn",    // Replace with the Template ID from Step 1
        params,
        "J9iroYSWgwQ7raBKp"    // Your Public Key
    )
    .then(function () {
        // Notify user and clear the form on success
        alert("Thank you, " + name + "! Your message has been sent successfully.");
        form.reset();
    })
    .catch(function (error) {
        // Log error details and alert user on failure
        console.error("EmailJS error:", error);
        alert("Failed to send the message. Please try again.");
    });

    return false;
}