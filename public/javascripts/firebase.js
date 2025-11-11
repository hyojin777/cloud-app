// 파이어베이스 API를 활용하여 웹 서비스를 제공하기 위한 초기화 작업

// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAmQGcWy_5G9Zm3bNzGYkz0aRT8pc16yks",
  authDomain: "nero251110.firebaseapp.com",
  projectId: "nero251110",
  storageBucket: "nero251110.firebasestorage.app",
  messagingSenderId: "3724558659",
  appId: "1:3724558659:web:a5d43d96686ac34450eff6"
  };

// Initialize Firebase
// 변수 앞에 export를 붗여서 외부에서 사용 가능하도록 구현
//const app = initializeApp(firebaseConfig);
export const app = initializeApp(firebaseConfig);
