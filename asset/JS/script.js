  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
  import { getAuth, createUserWithEmailAndPassword,signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";
 const cartRef = ref(db, "cart");

  // Add item to cart
  window.addToCart = async function (item) {
    const snapshot = await get(cartRef);
    let cart = snapshot.exists() ? snapshot.val() : [];

    const index = cart.findIndex(c => c.id === item.id);
    if (index !== -1) {
      cart[index].quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }

    await set(cartRef, cart);
    console.log("Item added to cart:", item);
  };
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyBZcXcyEty5utWjJyMczuyRRS3kfDACHMw",
    authDomain: "fir-online-signup.firebaseapp.com",
    projectId: "fir-online-signup",
    storageBucket: "fir-online-signup.firebasestorage.app",
    messagingSenderId: "992028341067",
    appId: "1:992028341067:web:03dc8d3cb38866a777aece",
    measurementId: "G-9KGNP5C3SQ"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  getAnalytics(app);
   window.signUp = async function (event) {
    event.preventDefault(); // prevent form from refreshing the page

    const userName = document.getElementById("userName").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    console.log(userName, email, password);

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      console.log("SignUp Successfully", userCredential);
      alert("SignUp Successfully")
    } catch (error) {
      console.error("Signup Error:", error.message);
    }
  }
window.signIn = async function (e) {
  e.preventDefault();
  
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    alert("✅ Signed in successfully!");

    // Optionally store user info or redirect
    window.location.href = "index.html"; // Or go to addtocart.html directly
  } catch (error) {
    alert("❌ Sign in failed: " + error.message);
  }
};
