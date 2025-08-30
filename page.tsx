import Image from "next/image";
import { BsTwitterX } from "react-icons/bs";
import { FaFacebook, FaInstagram, FaDribbble } from "react-icons/fa";

export default function Home() {
  return (
    <div className="bg-white min-h-screen">
      {/* Section: Hero */}
      <section className="w-full bg-white flex flex-col md:flex-row items-center justify-between px-6 md:px-10 py-10 md:py-20 relative">
        {/* halaman utama */}
        <div className="md:w-1/2 flex flex-col gap-5 z-10 mb-10 md:mb-0">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black">
            Akira <span className="text-yellow-500">dino ajur</span> <br /> -{" "}
            <span className="text-black">dijamin sukses😜</span>
          </h1>
          <p className="text-gray-600">pura pura lemah padahal raja iblis</p>
          <div className="flex flex-col sm:flex-row gap-5">
            <button className="bg-yellow-500 text-black px-6 py-3 rounded-lg w-full sm:w-auto">
              Download CV😈
            </button>
            <button className="border border-black px-6 py-3 rounded-lg text-black w-full sm:w-auto mt-2 sm:mt-0">
              Hire Me Now 😡!
            </button>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-5 mt-5 text-sm">
            <div>
              <span className="text-gray-500 font-semibold">
                Email: manusiaaslingawi123@gmail.com
              </span>
            </div>
            <div>
              <span className="text-gray-500 font-semibold">
                web🤫: aot.net/makan
              </span>
            </div>
          </div>
        </div>
        {/* gambar buat halaman utama */}
        <div className="md:w-1/2 flex justify-center relative">
          <div className="absolute -top-5 -right-5 w-60 h-60 md:w-96 md:h-96 bg-yellow-400 rounded-full mix-blend-multiply opacity-80 blur-2xl"></div>
          <Image
            src="/dino.png"
            alt="dino"
            width={300}
            height={300}
            className="rounded-lg z-10 object-contain"
            style={{ maxWidth: "100%", height: "auto" }}
          />
        </div>
      </section>

      {/* kartu dibawah */}
      <section className="w-full bg-white flex justify-center py-10 md:py-16">
        <div className="flex flex-col md:flex-row gap-6 w-full max-w-4xl px-4">
          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow-lg px-6 py-6 flex items-center gap-4 min-w-[220px] flex-1">
            <div className="bg-black rounded-full w-8 h-8 flex items-center justify-center">
              <span className="text-white font-bold text-lg">😎</span>
            </div>
            <div>
              <div className="font-bold text-black">Photographer</div>
              <div className="text-gray-500 text-sm">
                dijamin keren dah hasilnya.
              </div>
            </div>
            <span className="ml-auto text-gray-400">&rarr;</span>
          </div>
          {/* Card 2 */}
          <div className="bg-white rounded-xl shadow-lg px-6 py-6 flex items-center gap-4 min-w-[220px] flex-1">
            <div className="bg-yellow-400 rounded-full w-8 h-8 flex items-center justify-center">
              <span className="text-white font-bold text-lg">😭</span>
            </div>
            <div>
              <div className="font-bold text-black">Freelancer</div>
              <div className="text-gray-500 text-sm">
                aku butuh 19 lapangan oekerjaan😭
              </div>
            </div>
            <span className="ml-auto text-gray-400">&rarr;</span>
          </div>
          {/* Card 3 */}
          <div className="bg-white rounded-xl shadow-lg px-6 py-6 flex items-center gap-4 min-w-[220px] flex-1">
            <div className="bg-black rounded-full w-8 h-8 flex items-center justify-center">
              <span className="text-white font-bold text-lg">🤫</span>
            </div>
            <div>
              <div className="font-bold text-black">dah itu aja</div>
              <div className="text-gray-500 text-sm">lupa apa lagi.</div>
            </div>
            <span className="ml-auto text-gray-400">&rarr;</span>
          </div>
        </div>
      </section>

      {/* tawaran jasa */}
      <div className="min-h-[60vh] flex items-center justify-center bg-white px-4">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10 px-0 md:px-8">
          {/* LEFT SIDE */}
          <div className="relative flex justify-center mb-10 md:mb-0">
            {/* background blob */}
            <div className="absolute top-10 w-40 h-40 md:w-72 md:h-72 bg-yellow-400 rounded-full blur-2xl opacity-70 -z-10"></div>
            {/* image orang */}
            <div className="relative">
              <Image
                src="/agnes.png"
                alt="profile"
                width={250}
                height={250}
                className="rounded-xl object-contain"
                style={{ maxWidth: "100%", height: "auto" }}
              />
              <h1 className="absolute top-4 left-0 text-3xl md:text-5xl font-bold text-black">
                halo <br /> sar!
              </h1>
            </div>
          </div>
          {/* RIGHT SIDE */}
          <div className="space-y-6">
            <h2 className="text-gray-500 text-2xl md:text-3xl font-bold leading-snug">
              butuh penglaris? <br />
              <span className="text-pink-500">ku bantu sebisaku!</span>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Wong sukses
              dijamin bikin kaya
              ndak bakal boong.
            </p>
            <div>
              <p className="text-gray-600 font-semibold">my sosmed:</p>
              <div className="flex space-x-4 mt-2">
                <a href="#" className="p-3 bg-blue-500 text-white rounded-full">
                  <FaFacebook />
                </a>
                <a href="#" className="p-3 bg-pink-500 text-white rounded-full">
                  <FaInstagram />
                </a>
                <a href="#" className="p-3 bg-black text-white rounded-full">
                  <BsTwitterX />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section: Skills */}
      <section className="w-full px-4 md:px-10 py-10 md:py-20 bg-gray-50 flex flex-col md:flex-row gap-10 mt-10 md:mt-16">
        {/* LEFT */}
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h2 className="text-gray-500 text-2xl md:text-3xl font-bold mb-5">
            keahlianku
          </h2>
          <p className="text-gray-600 mb-8">
            ini keahlianku😜.
          </p>
          {/* Progress Bars */}
          <div className="space-y-6">
            <div>
              <p className="text-gray-600 font-semibold mb-1">foto</p>
              <div className="w-full bg-gray-200 h-2 rounded">
                <div className="bg-green-700 h-2 rounded" style={{ width: "20%" }}></div>
              </div>
            </div>
            <div>
              <p className="text-gray-600 font-semibold mb-1">gambar</p>
              <div className="w-full bg-gray-200 h-2 rounded">
                <div className="bg-yellow-400 h-2 rounded" style={{ width: "30%" }}></div>
              </div>
            </div>
            <div>
              <p className="text-gray-600 font-semibold mb-1">ndak tau</p>
              <div className="w-full bg-gray-200 h-2 rounded">
                <div className="bg-red-500 h-2 rounded" style={{ width: "90%" }}></div>
              </div>
            </div>
          </div>
        </div>
        {/* RIGHT */}
        <div className="md:w-1/2 grid grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center mb-4">
              <span className="text-white text-2xl">📷</span>
            </div>
            <div className="font-bold text-black text-lg">moto</div>
          </div>
          {/* Card 2 */}
          <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center mb-4">
              <span className="text-white text-2xl">🖼️</span>
            </div>
            <div className="font-bold text-black text-lg">gambar</div>
          </div>
          {/* Card 3 */}
          <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center mb-4">
              <span className="text-white text-2xl">😈</span>
            </div>
            <div className="font-bold text-black text-lg">dukun</div>
          </div>
          {/* Card 4 */}
          <div className="bg-white shadow-lg rounded-xl p-6 flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center mb-4">
              <span className="text-white text-2xl">😴</span>
            </div>
            <div className="font-bold text-black text-lg">bobo</div>
          </div>
        </div>
      </section>
    </div>
  );
}