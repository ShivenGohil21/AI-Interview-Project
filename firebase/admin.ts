// import { initializeAnalytics } from "firebase/analytics";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";
// const initFirebaseAdmin = () => {
//     const apps = getApps();
//     if(!apps.length){
//         initializeApps({
//             credential: cert({
//                 projectId: process.env.FIREBASE_PROJECT_ID,
//                 clientEMAIL: process.env.FIREBASE_CLIENT_EMAIL,
//                 privateKey:process.env.FIREBASE_PRIVATE_KEY?.replace(\\n/g, )
//             })
//         })
//     }
//     return{
//         auth: getAuth(),
//         db: getFirestore()
//     }
// }

// export const{auth, db } = initFirebaseAdmin();


import { getApps, initializeApp, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

const initFirebaseAdmin = () => {
  const apps = getApps();

  if (!apps.length) {
    initializeApp({
      credential: cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      }),
    });
  }

  return {
    auth: getAuth(),
    db: getFirestore(),
  };
};

export const { auth, db } = initFirebaseAdmin();
