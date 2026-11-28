"use client";
import { useEffect, useRef, useState } from "react";
import Shell from "@/components/Shell";

const HORA_ENTRADA = "07:00";
const pad = (n) => String(n).padStart(2, "0");

function fechaHoraLocalISO(date = new Date()) {
  const offset = -date.getTimezoneOffset();
  const signo = offset >= 0 ? "+" : "-";
  const horaLocal = new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 19);
  return `${horaLocal}${signo}${pad(Math.floor(Math.abs(offset) / 60))}:${pad(Math.abs(offset) % 60)}`;
}

function mostrarHora(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit", hour12: false });
}

function Escaner() {
  const [horaActual, setHoraActual] = useState("");
  const [res, setRes] = useState(null); const [camErr, setCamErr] = useState(false); const [procesando, setProcesando] = useState(false); const [esperandoAccion, setEsperandoAccion] = useState(false);
  const procesandoRef = useRef(false); const esperandoAccionRef = useRef(false); const ultimoQr = useRef(""); const handleRef = useRef(null);

  useEffect(() => {
    const actualizarHora = () => setHoraActual(new Date().toLocaleTimeString("es-EC", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }));
    actualizarHora();
    const timer = setInterval(actualizarHora, 1000);
    return () => clearInterval(timer);
  }, []);

  handleRef.current = async (code, desdeCamara = false) => {
    if (procesandoRef.current || esperandoAccionRef.current || (desdeCamara && ultimoQr.current === code)) return;
    if (desdeCamara) ultimoQr.current = code;
    procesandoRef.current = true;
    setProcesando(true);
    try {
      const payload = { student_id: code.trim(), entry_time: fechaHoraLocalISO() };
      const response = await fetch("/api/attendance/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      let data;
      try {
        data = await response.json();
      } catch {
        throw new Error(`La API devolvió una respuesta inválida (HTTP ${response.status}).`);
      }
      const message = typeof data?.message === "string" ? data.message : "";
      const esDuplicado = response.status === 409
        || data?.code === "already_registered"
        || /already registered|ya se encuentra registrado|ya está registrado|ya esta registrado/i.test(message);
      if (esDuplicado) {
        setRes({ tipo: "dup", msg: message || "Este estudiante ya se encuentra registrado." });
      } else if (!response.ok || data?.success !== true) {
        setRes({ tipo: "error", msg: message || `No se pudo registrar la asistencia (HTTP ${response.status}).` });
      } else if (
        typeof data.student_id !== "string"
        || typeof data.student_name !== "string"
        || typeof data.course !== "string"
        || typeof data.paralelo !== "string"
        || typeof data.on_time !== "boolean"
      ) {
        setRes({ tipo: "error", msg: "La respuesta de la API no contiene los datos esperados del estudiante." });
      } else {
        setRes({
          tipo: data.on_time ? "asistio" : "atraso",
          st: { id: data.student_id, nombre: data.student_name, curso: data.course, paralelo: data.paralelo },
          hora: payload.entry_time,
        });
      }
    } catch (error) {
      setRes({ tipo: "error", msg: error instanceof Error ? error.message : "Ocurrió un error al registrar." });
    } finally {
      procesandoRef.current = false;
      esperandoAccionRef.current = true;
      setEsperandoAccion(true);
      setProcesando(false);
    }
  };

  useEffect(() => {
    let sc, activo = true;
    import("html5-qrcode").then(({ Html5Qrcode }) => {
      if (!activo) return;
      sc = new Html5Qrcode("lector");
      sc.start({ facingMode: "environment" }, { fps: 10, qrbox: 240 }, (t) => handleRef.current(t, true), () => {
        if (!procesandoRef.current && !esperandoAccionRef.current) ultimoQr.current = "";
      }).catch(() => setCamErr(true));
    });
    return () => { activo = false; if (sc?.isScanning) sc.stop().then(() => sc.clear()).catch(() => {}); };
  }, []);

  const titulo = { asistio: "Ingreso a tiempo", atraso: "Ingreso con atraso", dup: "Ya se encuentra registrado", error: "No se pudo registrar" };
  const continuarEscaneo = () => {
    if (res?.tipo === "error") ultimoQr.current = "";
    esperandoAccionRef.current = false;
    setEsperandoAccion(false);
    setRes(null);
  };

  return (
    <>
      <div className="grid">
        <div className="stat sinreg">Hora de entrada<b>{HORA_ENTRADA}</b></div>
        <div className="stat sinreg">Hora actual<b>{horaActual || "--:--:--"}</b></div>
      </div>
      <div className="split">
        <div>
          <div id="lector" />
          {camErr && <p className="err">No se pudo abrir la cámara. Da permiso al navegador y vuelve a cargar la página.</p>}
        </div>
        <div>
          <div className={`res ${procesando ? "idle" : res ? res.tipo : "idle"}`} aria-live="polite">
            {procesando && <p>Registrando asistencia…</p>}
            {!procesando && !res && !esperandoAccion && <p>Esperando un carnet…</p>}
            {!procesando && res?.tipo === "error" && <><h2>{titulo.error}</h2><p>{res.msg}</p></>}
            {!procesando && res?.tipo === "dup" && <><h2>{titulo.dup}</h2><p>{res.msg}</p></>}
            {!procesando && res && res.tipo !== "error" && res.tipo !== "dup" && <><p>{titulo[res.tipo]}</p><h2>{res.st.nombre}</h2><p>{res.st.curso} · {res.st.paralelo} · {res.st.id} · {mostrarHora(res.hora)}</p></>}
            {!procesando && esperandoAccion && <button className="btn" type="button" onClick={continuarEscaneo}>{res?.tipo === "error" ? "Intentar de nuevo" : "Escanear nuevo"}</button>}
          </div>
        </div>
      </div>
    </>
  );
}
export default function Page() { return <Shell><Escaner /></Shell>; }
