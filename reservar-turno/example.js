
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
/* --------------- Write data example --------------- */ 

let username = 'test';
let email = 'test@gmail.com';

writeUserData("124", username, email);

function writeUserData(userId, name, email) {
  set(ref(db, 'users/' + userId), {
    username: name,
    email: email
  });
}

/* --------------- Read data example --------------- */ 
const dbRef = ref(db);

function readSimpleUserData() {
    get(child(dbRef, 'users/')).then((snapshot) => {
    if (snapshot.exists()) {
        console.log(snapshot.val());
    } else {
        console.log("No data available");
    }
    });
}

function readAllUserData() {
    get(child(dbRef, 'users/')).then((snapshot) => {
    if (snapshot.exists()) {
        const users = snapshot.val();

        // Recorrer cada usuario
        Object.keys(users).forEach((userId) => {
        const id = userId;
        const nombre = users[userId].username;
        const mail = users[userId].email;

        console.log("- - - - - - - - - - - -");
        console.log("ID:", id);
        console.log("Nombre:", nombre);
        console.log("Email:", mail);

        // Aquí puedes guardar en variables, arrays, etc.
        // Por ejemplo:  
        // nombres.push(nombre);
        // mails.push(mail);
        });
        console.log("- - - - - - - - - - - -");
    } else {
        console.log("No data available");
    }
    }).catch((error) => {
    console.error(error);
    });
}