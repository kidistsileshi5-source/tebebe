
// DOCTOR INFORMATION

const doctors = {

    abebe: {
        name: "Dr. Abebe Kebede",
        specialty: "General Practitioner",
        experience: "Sample profile: 8 years",
        education: "Sample medical education information",
        description:
        "Provides general medical assessment, routine health examinations, preventive healthcare and referrals when specialized treatment is required.",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500"
    },

    hana: {
        name: "Dr. Hana Bekele",
        specialty: "Pediatrician",
        experience: "Sample profile: 7 years",
        education: "Sample medical education information",
        description:
        "Focuses on children's health, growth, development, childhood illnesses and preventive healthcare.",
        image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500"
    },

    dawit: {
        name: "Dr. Dawit Alemu",
        specialty: "Cardiologist",
        experience: "Sample profile: 10 years",
        education: "Sample medical education information",
        description:
        "Focuses on heart health, cardiovascular assessment and the management of heart-related conditions.",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500"
    },

    sara: {
        name: "Dr. Sara Ahmed",
        specialty: "Dermatologist",
        experience: "Sample profile: 6 years",
        education: "Sample medical education information",
        description:
        "Focuses on skin, hair and nail conditions, skin examinations and dermatological care.",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=500"
    }

};


// OPEN DOCTOR PROFILE IN NEW TAB

function viewDoctor(id) {

    const doctor = doctors[id];

    const page = `
    <html>
    <head>
        <title>${doctor.name} | TIBEBE GIYON</title>
        <style>
            body {
                font-family: Arial;
                background: #eef4f6;
                text-align: center;
                padding: 40px;
            }
            .profile {
                background: white;
                max-width: 600px;
                margin: auto;
                padding: 30px;
                border-radius: 15px;
            }
            img {
                width: 220px;
                height: 220px;
                object-fit: cover;
                border-radius: 50%;
            }
            h1 { color: #087c75; }
        </style>
    </head>
    <body>
        <div class="profile">
            <img src="${doctor.image}">
            <h1>${doctor.name}</h1>
            <h2>${doctor.specialty}</h2>
            <p>${doctor.experience}</p>
            <p>${doctor.education}</p>
            <p>${doctor.description}</p>
            <button onclick="window.close()">Close Profile</button>
        </div>
    </body>
    </html>
    `;

    const newTab = window.open("", "_blank");

    if (newTab) {
        newTab.document.write(page);
        newTab.document.close();
    }
}


// AUTOMATIC DOCTOR SELECTION

function bookDoctor(name) {

    document.getElementById("doctorSelect").value = name;

    document.getElementById("appointment").scrollIntoView({
        behavior: "smooth"
    });

}


// DISEASE INFORMATION

const diseases = {

    diabetes: {
        name: "Diabetes",
        description:
        "Diabetes is a chronic condition that affects how the body regulates blood glucose. It requires proper medical assessment and ongoing management.",
        symptoms:
        "Increased thirst, frequent urination, tiredness, blurred vision and unexplained weight changes.",
        care:
        "Medical assessment, blood glucose testing and a care plan from a qualified healthcare professional."
    },

    heart: {
        name: "Heart Disease",
        description:
        "Heart disease includes several conditions that affect the heart and blood vessels.",
        symptoms:
        "Chest discomfort, shortness of breath and unusual tiredness. Some conditions may have no obvious symptoms.",
        care:
        "A healthcare professional may recommend blood pressure checks, blood tests and heart examinations. Severe chest pain or breathing difficulty needs emergency care."
    },

    asthma: {
        name: "Asthma",
        description:
        "Asthma is a long-term condition that causes inflammation and narrowing of the airways.",
        symptoms:
        "Coughing, wheezing, chest tightness and difficulty breathing.",
        care:
        "A healthcare professional can assess breathing and create an appropriate management plan."
    },

    acne: {
        name: "Acne",
        description:
        "Acne is a common skin condition that develops when hair follicles become blocked by oil and dead skin cells.",
        symptoms:
        "Blackheads, whiteheads, pimples and sometimes deeper skin bumps.",
        care:
        "A dermatologist can recommend suitable skin care and medical treatment."
    },

    malaria: {
        name: "Malaria",
        description:
        "Malaria is a disease caused by parasites transmitted through infected female Anopheles mosquitoes.",
        symptoms:
        "Fever, chills, headache, tiredness and body discomfort.",
        care:
        "Prompt medical testing and treatment are important when malaria is suspected."
    },

    hypertension: {
        name: "Hypertension",
        description:
        "Hypertension is a condition in which blood pressure remains higher than the recommended level.",
        symptoms:
        "It often has no noticeable symptoms. Blood pressure measurement is needed to identify it.",
        care:
        "Regular blood pressure monitoring and professional medical guidance are important."
    }

};


// OPEN DISEASE PROFILE IN NEW TAB

function viewDisease(id) {

    const disease = diseases[id];

    const page = `
    <html>
    <head>
        <title>${disease.name} | TIBEBE GIYON</title>
        <style>
            body {
                font-family: Arial;
                background: #eef4f6;
                padding: 40px;
                line-height: 1.8;
            }
            .profile {
                background: white;
                max-width: 700px;
                margin: auto;
                padding: 30px;
                border-radius: 12px;
            }
            h1 { color: #087c75; }
            button {
                background: #13a99c;
                color: white;
                border: none;
                padding: 12px 20px;
                cursor: pointer;
            }
        </style>
    </head>
    <body>
        <div class="profile">
            <h1>${disease.name}</h1>

            <h2>About the Disease</h2>
            <p>${disease.description}</p>

            <h2>Common Symptoms</h2>
            <p>${disease.symptoms}</p>

            <h2>Medical Care</h2>
            <p>${disease.care}</p>

            <p>Educational information only. This page
            does not provide a medical diagnosis.</p>

            <button onclick="window.close()">Close Page</button>
        </div>
    </body>
    </html>
    `;

    const newTab = window.open("", "_blank");

    if (newTab) {
        newTab.document.write(page);
        newTab.document.close();
    }

}


// SEARCH DISEASE BY NAME OR SYMPTOMS

function searchDiseases() {

    let search = document
        .getElementById("diseaseSearch")
        .value.toLowerCase();

    let cards = document.querySelectorAll(".disease");

    cards.forEach(function(card) {

        let text = card.innerText.toLowerCase();

        if (text.includes(search)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

}


// LOGIN FORM

document.getElementById("loginForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("loginName").value;
    let email = document.getElementById("loginEmail").value;
    let phone = document.getElementById("loginPhone").value;

    let user = {
        name: name,
        email: email,
        phone: phone
    };

    sessionStorage.setItem("patient", JSON.stringify(user));

    document.getElementById("loginMessage").innerText =
        "Login information saved in this browser session.";

});


// APPOINTMENT FORM

document.getElementById("appointmentDate").min =
    new Date().toISOString().split("T")[0];


document.getElementById("appointmentForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let date = document.getElementById("appointmentDate").value;

    if (date < new Date().toISOString().split("T")[0]) {
        alert("Please select a future date.");
        return;
    }

    let appointment = {

        name: document.getElementById("patientName").value,

        email: document.getElementById("patientEmail").value,

        phone: document.getElementById("patientPhone").value,

        doctor: document.getElementById("doctorSelect").value,

        department: document.getElementById("department").value,

        date: date,

        time: document.getElementById("appointmentTime").value,

        message: document.getElementById("appointmentMessage").value

    };

    sessionStorage.setItem(
        "appointment",
        JSON.stringify(appointment)
    );

    document.getElementById("appointmentResult").innerText =
        "Your appointment request has been saved in this browser session.";

    document.getElementById("appointmentForm").reset();

});


// CONSULTATION FORM

document.getElementById("consultationForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let consultation = {

        name: document.getElementById("consultName").value,

        email: document.getElementById("consultEmail").value,

        department: document.getElementById("consultDepartment").value,

        message: document.getElementById("consultMessage").value

    };

    sessionStorage.setItem(
        "consultation",
        JSON.stringify(consultation)
    );

    document.getElementById("consultResult").innerText =
        "Your consultation request has been saved in this browser session.";

    document.getElementById("consultationForm").reset();

});
