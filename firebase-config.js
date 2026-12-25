/* Firebase web config for Afrin Dental Care booking form.
 *
 * TO ACTIVATE LIVE STORAGE:
 * 1) Go to https://console.firebase.google.com -> Add project
 * 2) Create a Firestore Database (Production mode)
 * 3) Project settings -> "Your apps" -> Web app (</>) -> register app
 * 4) Copy the firebaseConfig values below and paste them here
 * 5) In Firestore -> Rules, paste the contents of firestore.rules
 *
 * Note: A Firebase web apiKey identifies the project (it is not a password).
 * Safety comes from the Firestore security rules in firestore.rules.
 * Never put bKash/Nagad PINs, bank passwords, or payment secret keys here.
 */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBj1gI0UpQyDCcnD8XJ-OIogQx42yGd-OM",
  authDomain: "afrindentalcare-b1dfb.firebaseapp.com",
  projectId: "afrindentalcare-b1dfb",
  storageBucket: "afrindentalcare-b1dfb.firebasestorage.app",
  messagingSenderId: "677665224666",
  appId: "1:677665224666:web:a43efa4e366a225947f2e3",
  measurementId: "G-8HJLMNESQK"
};
