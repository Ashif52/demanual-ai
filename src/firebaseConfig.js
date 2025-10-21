// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBUjETSG50wqB5x2XzrJGa43-MydslaPIQ",
  authDomain: "event-management-calenda-297ac.firebaseapp.com",
  projectId: "event-management-calenda-297ac",
  storageBucket: "event-management-calenda-297ac.appspot.com",
  messagingSenderId: "908108775639",
  appId: "1:908108775639:web:678f4d8dc574378f3a7092",
  measurementId: "G-E2V2K3ZY4W"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
