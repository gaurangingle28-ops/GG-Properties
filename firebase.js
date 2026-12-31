
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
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
