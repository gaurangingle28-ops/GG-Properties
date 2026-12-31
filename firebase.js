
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
  const clean = (value) => String(value ?? "").trim();

  const enquiry = {
    name: clean(data.name),
    company: clean(data.company),
    email: clean(data.email),
    phone: clean(data.phone),
    requirement: clean(data.requirement),
    areaRequired: clean(data.areaRequired),
    location: clean(data.location),
    leaseDuration: clean(data.leaseDuration),
    message: clean(data.message),
    source: clean(data.source),
    createdAt: serverTimestamp()
  };

  const areaNumber = Number(
    enquiry.areaRequired.replace(/,/g, "")
  );

  if (
    enquiry.name.length < 2 ||
    enquiry.name.length > 100 ||
    enquiry.company.length < 2 ||
    enquiry.company.length > 150 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email) ||
    enquiry.email.length > 150 ||
    enquiry.phone.length < 8 ||
    enquiry.phone.length > 20 ||
    !/^[+\d()\s-]+$/.test(enquiry.phone) ||
    ![
      "Industrial warehouse",
      "Heavy shed",
      "Commercial facility",
      "Build-to-suit"
    ].includes(enquiry.requirement) ||
    !["Lease", "Rent", "Not sure yet"].includes(enquiry.leaseDuration) ||
    !/^[1-9][0-9]*$|^[1-9][0-9]{0,2}(,[0-9]{2,3})+$/.test(enquiry.areaRequired) ||
    !Number.isSafeInteger(areaNumber) ||
    areaNumber > 100000000 ||
    enquiry.location.length < 2 ||
    enquiry.location.length > 150 ||
    enquiry.message.length < 5 ||
    enquiry.message.length > 2000 ||
    enquiry.source !== "contact"
  ) {
    throw new Error("Please check all nine fields. Area must be a valid positive whole number.");
  }

  return await addDoc(
    collection(db, "enquiries"),
    enquiry
  );
}


