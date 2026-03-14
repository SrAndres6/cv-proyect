import Image from "next/image";
import andres from "@/public/andres-dev.jpeg";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black flex items-center justify-center p-6 text-white">
      
      <div className="max-w-3xl w-full backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-8 shadow-2xl">

        {/* FOTO */}
        <div className="flex flex-col items-center">
          <div className="rounded-full overflow-hidden border-4 border-cyan-400 shadow-lg shadow-cyan-500/30">
            <Image src={andres} alt="Juan Andres" width={220} height={220} />
          </div>

          <h1 className="text-3xl font-bold mt-6 tracking-wide">
            Juan Andres Jaramillo Garcia
          </h1>

          <h2 className="text-cyan-400 mt-2 font-semibold">
            19 años • Software Developer
          </h2>
        </div>

        {/* DESCRIPCION */}
        <div className="mt-8 bg-black/40 border border-cyan-500/20 rounded-xl p-6">
          <p className="text-gray-300 leading-relaxed text-center">
            Aprendiz del Servicio Nacional de Aprendizaje (SENA) en la Tecnología
            en Análisis y Desarrollo de Software, con interés en vincularme a una
            empresa para realizar patrocinio durante la etapa lectiva. Me
            caracterizo por ser responsable, comprometido y orientado al
            aprendizaje continuo.
          </p>
        </div>

        {/* FORMACION */}
        <div className="mt-6 bg-black/40 border border-purple-500/20 rounded-xl p-6">
          <h3 className="text-xl font-bold text-purple-400 mb-3">
            Formación académica
          </h3>

          <p className="font-semibold">SENA</p>
          <p className="text-gray-400">
            Tecnología en Análisis y Desarrollo de Software
          </p>
          <p className="text-gray-500">Febrero 2025 – Actualidad</p>

          <div className="mt-4">
            <p className="font-semibold">
              Institución Educativa Rural Las Cruces
            </p>
            <p className="text-gray-400">Bachillerato Académico</p>
            <p className="text-gray-500">2012 – 2023</p>
          </div>
        </div>

        {/* CONOCIMIENTOS */}
        <div className="mt-6 bg-black/40 border border-blue-500/20 rounded-xl p-6">
          <h3 className="text-xl font-bold text-blue-400 mb-3">
            Conocimientos
          </h3>

          <ul className="space-y-1 text-gray-300">
            <li>• HTML, CSS y JavaScript</li>
            <li>• React + Next.js</li>
            <li>• Node.js básico</li>
            <li>• Programación en Java</li>
            <li>• Manejo de JSON</li>
          </ul>
        </div>

        {/* OBJETIVO */}
        <div className="mt-6 bg-black/40 border border-green-500/20 rounded-xl p-6">
          <h3 className="text-xl font-bold text-green-400 mb-3">
            Objetivo profesional
          </h3>

          <p className="text-gray-300">
            Integrarme a una organización que me permita aplicar los
            conocimientos adquiridos durante mi formación como aprendiz SENA
            en Análisis y Desarrollo de Software, contribuyendo al cumplimiento
            de los objetivos institucionales mientras desarrollo experiencia
            práctica en el área tecnológica.
          </p>
        </div>

        {/* CONTACTO */}
        <div className="mt-8 text-center">
          <p className="text-gray-400 mb-2">Contáctame</p>

          <a
            href="mailto:andresrjaramillo671@gmail.com"
            className="block text-cyan-400 hover:text-cyan-300 transition"
          >
            📧 andresrjaramillo671@gmail.com
          </a>

          <a
            href="tel:+573233839923"
            className="block text-cyan-400 hover:text-cyan-300 transition"
          >
            📱 +57 323 383 9923
          </a>
        </div>

      </div>
    </div>
  );
}