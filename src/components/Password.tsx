import { useState } from "react";

export default function Password() {

  const [passwd, setPasswd] = useState(true);

  return (
    <div className="w-full max-w-md m-10">
      <div className="relative">
        <input
          type={ passwd ? "password" : "text"}
          className="w-full px-4 py-3 bg-white border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-300 transition-all duration-200"
          placeholder="Contraseña"
        />
        {passwd ? <button
          onClick={() => setPasswd(!passwd)}
          type="button"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-500 hover:text-gray-700 transition-colors"
        >
          Mostrar contraseña
        </button> : <button
          onClick={() => setPasswd(!passwd)}
          type="button"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-500 hover:text-gray-700 transition-colors"
        >
          Ocultar contraseña
        </button>}

      </div>
    </div>
  );
}