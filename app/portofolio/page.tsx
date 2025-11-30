import Image from "next/image";
import Link from "next/link";
import { arrayPorto } from "../portofolio";

export default function Portofolio() {
  return (
    <section
      className="relative min-h-screen flex px-10 py-20 bg-cover bg-center"
      style={{
        backgroundImage: "url('../../images/bg.png')",
      }}
    >
      {/* Layer gelap agar teks dan card lebih jelas */}
      <div className="absolute inset-0 bg-[#694537]/50"></div>

      <main className="relative z-10 container mx-auto">
        <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 lg:max-w-7xl lg:px-8">
          {/* TITLE */}
          <h2 className="text-3xl font-bold text-center text-white">
            My Portfolio
          </h2>

          {/* GRID */}
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
            {arrayPorto.map((porto, index) => (
              <div key={index} className="group relative">
                <Link href={`/portofolio/${porto.id}`}>
                  <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-md bg-white/20 backdrop-blur-sm border border-white/30 group-hover:opacity-80 lg:aspect-none lg:h-80 shadow-lg">
                    <Image
                      alt={porto.name}
                      src={porto.image}
                      width={100}
                      height={100}
                      unoptimized
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <div className="mt-4">
                    <h3 className="text-sm text-white font-semibold">
                      {porto.name}
                    </h3>
                    <p className="mt-1 text-sm text-white/70">
                      {porto.description}
                    </p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
    </section>
  );
}
