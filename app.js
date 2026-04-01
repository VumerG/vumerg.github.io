// 1. TU SDK (TAL CUAL LO TIENES)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-analytics.js";
// Importamos también Firestore para que funcione el guardado
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCUybRrA_A8xMVlFuXRYbO2w1OyHoAexGI",
  authDomain: "sembranet.firebaseapp.com",
  projectId: "sembranet",
  storageBucket: "sembranet.firebasestorage.app",
  messagingSenderId: "335597209535",
  appId: "1:335597209535:web:e986829fa6dc91a272c30a",
  measurementId: "G-KCVD57P6EH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app); // Inicializamos la base de datos

// 2. EL RESTO DE TU LÓGICA DE GUARDADO
const form = document.getElementById('registroForm');

if (form) {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Referencia al botón para dar feedback visual
        const btn = document.getElementById('btnGuardar');
        btn.disabled = true;
        btn.innerText = "Guardando...";

        // Capturar los "Chips" seleccionados (Clasificación)
        const checkboxes = document.querySelectorAll('input[name="clase"]:checked');
        const clasificaciones = Array.from(checkboxes).map(cb => cb.value);

        // Crear el objeto con los datos del formulario
        const datosMermelada = {
            producto: document.getElementById('producto').value,
            materiaPrima: document.getElementById('materiaPrima').value,
            clasificacion: clasificaciones,
            ingredientes: document.getElementById('ingredientes').value,
            costo: parseFloat(document.getElementById('costo').value) || 0,
            fechaRegistro: serverTimestamp() // Hora oficial de Firebase
        };

        try {
            // Guardar en la colección "recetas"
            const docRef = await addDoc(collection(db, "recetas"), datosMermelada);
            
            console.log("¡Éxito! Documento ID:", docRef.id);
            alert("Mermelada registrada correctamente en Firebase.");
            
            form.reset(); // Limpiar el formulario tras el éxito
        } catch (error) {
            console.error("Error al guardar:", error);
            alert("Error al guardar: " + error.message);
        } finally {
            // Reactivar el botón
            btn.disabled = false;
            btn.innerText = "Guardar en Firebase";
        }
    });
}