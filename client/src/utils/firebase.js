import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCF8fVY15KR8xZxT0JRMsuD58sV8_8xJD8",
  authDomain: "interviewiq-a2913.firebaseapp.com",
  projectId: "interviewiq-a2913",
  storageBucket: "interviewiq-a2913.firebasestorage.app",
  messagingSenderId: "476025879335",
  appId: "1:476025879335:web:fbaead49d0a5dd6688c702",
  measurementId: "G-3S7GMVPVS6"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider, analytics };
