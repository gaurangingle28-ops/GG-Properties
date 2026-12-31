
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

  const enquiry = {
    name: String(data.name || "").trim(),
    company: String(data.company || "").trim(),
    email: String(data.email || "").trim(),
    phone: String(data.phone || "").trim(),
    requirement: String(data.requirement || "").trim(),
    areaRequired: String(data.areaRequired || "").trim(),
    location: String(data.location || "").trim(),
    leaseDuration: String(data.leaseDuration || "").trim(),
    message: String(data.message || "").trim(),
    source: data.source,
    createdAt: serverTimestamp()
  };

  if (
    enquiry.name.length < 2 ||
    !enquiry.email ||
    !enquiry.phone ||
    !["homepage", "portfolio", "contact"].includes(enquiry.source)
  ) {
    throw new Error("Please enter valid enquiry details.");
  }

  return await addDoc(
    collection(db, "enquiries"),
    enquiry
  );
}
