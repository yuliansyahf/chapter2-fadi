import Image from "next/image";

export default function Home() {
  return (
    <section 
      className="relative min-h-screen flex items-center justify-center px-10 py-20 bg-cover bg-center"
      style={{
        backgroundImage: "url('../../images/bg.png')" // ganti sesuai file kamu
      }}
    >

      {/* Overlay warna coklat transparan */}
      <div className="absolute inset-0 bg-[#694537]/50 "></div>

      {/* Content */}
      <div className="relative z-10 flex items-center gap-10 max-w-5xl mx-auto -mt-50">

        {/* FOTO */}
        <div className="flex-shrink-0">
          <div className="w-48 h-48 rounded-full overflow-hidden border-[6px] border-white shadow-xl">
            <Image
              src="/images/fadi.png"
              alt="Profile"
              width={300}
              height={300}
              className="object-cover w-full h-full"
              unoptimized
            />
          </div>
        </div>

        {/* TEKS */}
        <div className="text-white max-w-xl">
          <h1 className="text-4xl font-bold mb-2">Yo! I'm Fadi</h1>
          <p className="text-gray-200 text-lg mb-4">A Creative Enthusiast & Frontend Dev</p>

          <p className="text-gray-100 leading-relaxed">
           I don't just write code; I architect the first impression. 
           I specialize in transforming conceptual designs into polished, pixel-perfect, and lightning-fast user interfaces. 
      
          </p>
        </div>

      </div>
    </section>
  );
}
