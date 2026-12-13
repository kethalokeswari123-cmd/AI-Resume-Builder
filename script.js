
"use strict";

// GET HTML ELEMENTS
const formSection = document.getElementById("resume-builder");
const formTitle = document.getElementById("formTitle");
const dynamicFields = document.getElementById("dynamicFields");
const detailsForm = document.getElementById("detailsForm");
const previewSection = document.getElementById("previewSection");
const resumePreview = document.getElementById("resumePreview");

let selectedCareer = "";

// FRESHER FORM FIELDS
const fresherFields = [
    { label: "Full Name", id: "name", type: "text", required: true },
    { label: "Email Address", id: "email", type: "email", required: true },
    { label: "Phone Number", id: "phone", type: "tel" },
    { label: "Location", id: "location", type: "text" },
    { label: "College Name", id: "college", type: "text" },
    { label: "Degree / Branch", id: "degree", type: "text" },
    { label: "Graduation Year", id: "year", type: "text" },
    { label: "Technical Skills", id: "skills", type: "textarea" },
    { label: "Academic Projects", id: "projects", type: "textarea" },
    { label: "Certifications", id: "certifications", type: "textarea" },
    { label: "Achievements", id: "achievements", type: "textarea" },
    { label: "Career Objective", id: "objective", type: "textarea" }
];

// EXPERIENCED FORM FIELDS
const experiencedFields = [
    { label: "Full Name", id: "name", type: "text", required: true },
    { label: "Email Address", id: "email", type: "email", required: true },
    { label: "Phone Number", id: "phone", type: "tel" },
    { label: "Location", id: "location", type: "text" },
    { label: "Current Job Title", id: "job", type: "text" },
    { label: "Company Name", id: "company", type: "text" },
    { label: "Total Experience", id: "experience", type: "text" },
    { label: "Technical Skills", id: "skills", type: "textarea" },
    { label: "Work Experience", id: "work", type: "textarea" },
    { label: "Major Projects", id: "projects", type: "textarea" },
    { label: "Certifications", id: "certifications", type: "textarea" },
    { label: "Achievements", id: "achievements", type: "textarea" },
    { label: "Professional Summary", id: "summary", type: "textarea" }
];

// SELECT CAREER LEVEL
function selectCareer(type) {

    if (type !== "fresher" && type !== "experienced") {
        return;
    }

    selectedCareer = type;

    const fields = type === "fresher"
        ? fresherFields
        : experiencedFields;

    formTitle.textContent = type === "fresher"
        ? "Fresher Resume Form"
        : "Experienced Resume Form";

    dynamicFields.replaceChildren();

    // CREATE FORM FIELDS
    fields.forEach(function(field) {

        const group = document.createElement("div");
        group.className = "form-group";

        if (field.type === "textarea") {
            group.classList.add("full");
        }

        const label = document.createElement("label");
        label.textContent = field.label;
        label.htmlFor = field.id;

        const input = document.createElement(
            field.type === "textarea" ? "textarea" : "input"
        );

        input.id = field.id;
        input.name = field.id;
        input.placeholder = "Enter " + field.label;
        input.required = Boolean(field.required);

        if (field.type !== "textarea") {
            input.type = field.type;
        }

        group.append(label, input);
        dynamicFields.appendChild(group);
    });

    resumePreview.replaceChildren();
    previewSection.hidden = true;
    formSection.hidden = false;

    formSection.scrollIntoView({
        behavior: "smooth"
    });
}

// GENERATE RESUME
detailsForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!detailsForm.reportValidity()) {
        return;
    }

    const preview = document.createElement("div");

    // NAME
    const name = document.createElement("h2");
    name.textContent = document.getElementById("name").value.trim();
    preview.appendChild(name);

    // CAREER TYPE
    const career = document.createElement("p");
    career.textContent = selectedCareer === "fresher"
        ? "Fresher"
        : "Experienced Professional";

    preview.appendChild(career);

    // ADD ALL ENTERED DETAILS
    dynamicFields.querySelectorAll("input, textarea").forEach(function(field) {

        const value = field.value.trim();

        if (!value) {
            return;
        }

        const label = field.labels[0].textContent;

        const heading = document.createElement("h3");
        heading.textContent = label;

        const paragraph = document.createElement("p");
        paragraph.textContent = value;

        preview.append(heading, paragraph);
    });

    resumePreview.replaceChildren(preview);

    formSection.hidden = true;
    previewSection.hidden = false;

    previewSection.scrollIntoView({
        behavior: "smooth"
    });
});

// EDIT RESUME
function editResume() {

    previewSection.hidden = true;
    formSection.hidden = false;

    formSection.scrollIntoView({
        behavior: "smooth"
    });
}
