import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getDatabase, ref, push } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDse4cGN4G0unZmUSFXlpGRSj7ecCbqcYU",
  authDomain: "form-754f7.firebaseapp.com",
  projectId: "form-754f7",
  storageBucket: "form-754f7.appspot.com",
  messagingSenderId: "131171917377",
  appId: "1:131171917377:web:fea01412a5b89c5c8870c0",
  measurementId: "G-262TKBDMT9"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

const feedbackform = document.getElementById("Feedbackform");

feedbackform.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const fname = document.getElementById("fname").value;
  const email = document.getElementById("email").value;
  const date = document.getElementById("date").value;
  const rating = document.getElementById("rating").value;
  const message = document.getElementById("msg").value;
  const gender = document.querySelector('input[name="gender"]:checked')?.id || "Not selected";

  push(ref(database, "feedback"), {
    name,
    fname,
    gender,
    email,
    date,
    rating,
    message
  })
  .then(() => {
  feedbackform.reset();
  // Temporary - alert show karo redirect se pehle
  alert("Form submitted successfully! Going to rating page...");
  window.location.href = "rating.html";
})
});