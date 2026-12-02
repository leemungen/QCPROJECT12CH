// ① Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹) → "SDK 설정 및 구성"의 firebaseConfig 값을 그대로 붙여넣으세요.
window.FIREBASE_CONFIG = { apiKey: "AIzaSyD9xz5uSpZytcPBgqw4d-CJ4bOpz5iqJ5w",
  authDomain: "qc-project-12ch.firebaseapp.com",
  projectId: "qc-project-12ch",
  storageBucket: "qc-project-12ch.firebasestorage.app",
  messagingSenderId: "220779316557",
  appId: "1:220779316557:web:676eae666ec89a20882304"
};

// ② 운영자 이메일 (보안 규칙 firestore.rules의 운영자 이메일과 같아야 합니다)
window.QC_ADMINS = ["mklee@ninebell.co.kr"];
