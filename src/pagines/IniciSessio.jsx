import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";

function IniciSessio() {

  const [correu, setCorreu] = useState("");
  const [contrasenya, setContrasenya] = useState("");

  const iniciarSessio = async (e) => {

    e.preventDefault();

    try {

      await signInWithEmailAndPassword(
        auth,
        correu,
        contrasenya
      );

      alert("Sessió iniciada correctament");

    } catch (error) {

      alert(error.message);

    }

  };

  return (

    <div>

      <h1>Inici de sessió</h1>

      <form onSubmit={iniciarSessio}>

        <input
          type="email"
          placeholder="Correu electrònic"
          value={correu}
          onChange={(e) =>
            setCorreu(e.target.value)
          }
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="Contrasenya"
          value={contrasenya}
          onChange={(e) =>
            setContrasenya(e.target.value)
          }
        />

        <br />
        <br />

        <button type="submit">
          Iniciar sessió
        </button>

      </form>

    </div>

  );

}

export default IniciSessio;