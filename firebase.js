
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBmhctduEoCL-GlNXLeCe_L7DA_dRjW0dY",
  authDomain: "gg-properties-f26ee.firebaseapp.com",
  projectId: "gg-properties-f26ee",
  storageBucket: "gg-properties-f26ee.firebasestorage.app",
  messagingSenderId: "736990914099",
  appId: "1:736990914099:web:01f7bf4871c7abd556e546"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export async function submitEnquiry(data) {
  const allowedSources = ["homepage", "portfolio", "contact"];

  const enquiry = {
    name: String(data.name || "").trim(),
    email: String(data.email || "").trim(),
    phone: String(data.phone || "").trim(),
    source: data.source,
    createdAt: serverTimestamp()
  };

  if (data.source && allowedSources.includes(data.source) === false) {
    throw new Error("Invalid enquiry source.");
  }

  if (data.company) enquiry.company = String(data.company).trim();
  if (data.requirement) enquiry.requirement = String(data.requirement).trim();
  if (data.areaRequired) enquiry.areaRequired = String(data.areaRequired).trim();
  if (data.location) enquiry.location = String(data.location).trim();
  if (data.leaseDuration) enquiry.leaseDuration = String(data.leaseDuration).trim();
  if (data.message) enquiry.message = String(data.message).trim();

  if (enquiry.name.length < 2 || !enquiry.email || !enquiry.phone) {
    throw new Error("Please enter your name, email and phone number.");
  }

  return await addDoc(collection(db, "enquiries"), enquiry);
}
