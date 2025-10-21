// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBUjETSG50wqB5x2XzrJGa43-MydslaPIQ",
  authDomain: "event-management-calenda-297ac.firebaseapp.com",
  projectId: "event-management-calenda-297ac",
  storageBucket: "event-management-calenda-297ac.appspot.com",
  messagingSenderId: "908108775639",
  appId: "1:908108775639:web:a4f0da2614537eac3a7092",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
