"use client";

import { useState } from "react";

type Coordenadas = { lat: number; lng: number } | null;

export function BotonUbicacion({ inicial = null }: { inicial?: Coordenadas }) {
  const [coords, setCoords] = useState<Coordenadas>(inicial);
  const [mensaje, setMensaje] = useState("");
  const [buscando, setBuscando] = useState(false);

  function obtenerUbicacion() {
    if (!("geolocation" in navigator)) {
      setMensaje("Tu navegador no permite obtener la ubicación.");
      return;
    }
    setBuscando(true);
    setMensaje("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setBuscando(false);
      },
      (err) => {
        setMensaje(
          err.code === err.PERMISSION_DENIED
            ? "Bloqueaste el permiso de ubicación."
            : "No se pudo obtener la ubicación. Intenta de nuevo.",
        );
        setBuscando(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <input type="hidden" name="latitud" value={coords?.lat ?? ""} />
      <input type="hidden" name="longitud" value={coords?.lng ?? ""} />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={obtenerUbicacion}
          disabled={buscando}
          className="rounded border px-4 py-2 disabled:opacity-50"
        >
          {buscando
            ? "Obteniendo ubicación..."
            : coords
              ? "Actualizar ubicación"
              : "Agregar mi ubicación"}
        </button>
        {coords && !buscando && (
          <button
            type="button"
            onClick={() => setCoords(null)}
            className="rounded border px-4 py-2"
          >
            Quitar ubicación
          </button>
        )}
      </div>
      {coords && (
        <p className="text-sm text-zinc-500">
          Ubicación: {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
        </p>
      )}
      {mensaje && <p className="text-sm text-red-500">{mensaje}</p>}
    </div>
  );
}
