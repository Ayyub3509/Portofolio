import React from "react";
import Image from "next/image";
import instagram from "./instagram.png";
import tiktok from "./tiktok.png";
import wa from "./wa.png";
import linked from "./linked.png";
import s from "./s.jpg";
export default function page() {
  return (
    <div className="bg-gray-900 min-h-screen  text-white flex flex-col">
      <div className="">
        <nav className="">
          <div className="bg-gray-900 w-full p-4 flex justify-between items-center shadow-md">
            <h1 className="text-xl ml-22 font-bold">Yubss </h1>
            <div className="gap-6 mr-20 flex">
              <h1 className="text-xl font-bold">Home </h1>
              <h1 className="text-xl font-bold">About </h1>
              <h1 className="text-xl font-bold">Skills </h1>
              <h1 className="text-xl font-bold">Portofolio </h1>
              <h1 className="text-xl font-bold">Contact </h1>
            </div>
          </div>
        </nav>

        <div className="text-2xl font-bold text-white ml-1 ">
          Instagram
          <p className="text-sm text-white">@El.yubii</p>
        </div>

        <div className="text-2xl flex font-bold text-white items-center justify-center gap-10">
          <div>
            <p>Hello, it's me</p>
            <p className="text-5xl text-cyan-500">Al Ayyubi</p>
            <p>And I'm a frontend kid</p>
            <p className="text-gray-500 text-lg mt-2">
              i am kid rpl in shcool smk telkom makassar
            </p>

            <div className="flex gap-3 mt-1">
              <div className="w-10 h-10 flex items-center justify-center border-2 border-cyan-400 rounded-full">
                <Image
                  src={instagram}
                  alt="instagram"
                  width={24}
                  height={24}
                  className="object-contain"
                />
              </div>

              <div className="w-10 h-10 flex items-center justify-center border-2 border-cyan-400 rounded-full">
                <Image
                  src={tiktok}
                  alt="tiktok"
                  width={24}
                  height={24}
                  className="object-contain"
                />
              </div>

              <div className="w-10 h-10 flex items-center justify-center border-2 border-cyan-400 rounded-full">
                <Image
                  src={wa}
                  alt="whatsapp"
                  width={24}
                  height={24}
                  className="object-contain"
                />
              </div>

              <div className="w-10 h-10 flex items-center justify-center border-2 border-cyan-400 rounded-full">
                <Image
                  src={linked}
                  alt="linkedin"
                  width={24}
                  height={24}
                  className="object-contain"
                />
              </div>
            </div>

            <button className="bg-cyan-400 hover:bg-cyan-300 p-2  h-12 w-25 text-lg font-sans mt-3 drop-shadow-[0_0_7px_rgba(34,211,238,0.9)] rounded-full ">
              enter
            </button>
          </div>
          <div className="flex justify-between items-center w-96 h-96 rounded-full overflow-hidden drop-shadow-[0_0_39px_rgba(34,211,238,0.9)] ">
            <Image
              src={s}
              alt="foto"
              width={370}
              height={50}
              className="  object-cover  "
            ></Image>
          </div>
        </div>
        <section className="flex flex-col md:flex-row items-center justify-center gap-16 px-10 py-20">
          <div className="flex justify-center items-center w-80 h-80 rounded-full overflow-hidden drop-shadow-[0_0_39px_rgba(34,211,238,0.9)]">
            <Image
              src={s}
              alt="foto"
              width={320}
              height={320}
              className="object-cover"
            />
          </div><div className="max-w-2xl">
            <h2 className="text-4xl font-bold mb-2">
              About <span className="">Me</span>
            </h2>
            <h3 className="text-xl font-semibold mb-6">
              Al Ayyubi Junior Frontend Developer
            </h3>
            <p className="text-gray-300 leading-relaxed">
              saya lahir diBulukumba tinggal diMakassar saya sekolah di smk telkom
              makassar dan hobi bermain game dan kenapa saya masuk telkom saya
              ingin mendapatkan banyak pelajaran yang tidak ada disekolah lain.
            </p>
            <button className="mt-6 px-6 py-3 bg-cyan-400 text-white font-semibold rounded-full shadow-md hover:bg-cyan-300 transition drop-shadow-[0_0_10px_rgba(34,211,238,0.9)]">
              More About Me
            </button>
          </div>
        </section>
        <div className="flex items-center justify-center mt-10">
          <p className="text-3xl font-bold">My Service</p>
        </div>
        <div className=" items-center justify-center flex grid-cols-4 my-4 mt-20 gap-5">
          <div className="  w-80 h-50 px-15 py-9 bg-gray-800 border-2 border-cyan-400 rounded-lg mx-4 drop-shadow-[0_0_10px_rgba(34,211,238,0.9)]">
            <div className="text-xl font-sans text-white ">
              UI/UX DESIGN
              <p className="text-xs font-sans mt-3 text-white">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi
                mattis neque augue, eu sagittis ipsum commodo non. Proin semper
                eget arcu non ultrices. Vestibulum commodo, ex a tincidunt
                vehicula, elit turpis rhoncus diam, rutrum aliquam tortor sem
                vel magna.
              </p>
              <button className="mt-6 px-3 py-3 bg-cyan-400 text-white font-sans rounded-full shadow-md hover:bg-cyan-300 transition drop-shadow-[0_0_10px_rgba(34,211,238,0.9)]">
                More About Me
              </button>
            </div>
          </div>
          <div className="  w-80 h-50 px-15 py-9 bg-gray-800 border-2 border-cyan-400 rounded-lg mx-4 drop-shadow-[0_0_10px_rgba(34,211,238,0.9)]">
            <div className="text-xl font-sans text-white ">
             GRAPICH DESIGN
              <p className="text-xs font-sans mt-3 text-white">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi
                mattis neque augue, eu sagittis ipsum commodo non. Proin semper
                eget arcu non ultrices. Vestibulum commodo, ex a tincidunt
                vehicula, elit turpis rhoncus diam, rutrum aliquam tortor sem
                vel magna.
              </p>
              <button className="mt-6 px-3 py-3 bg-cyan-400 text-white font-sans rounded-full shadow-md hover:bg-cyan-300 transition drop-shadow-[0_0_10px_rgba(34,211,238,0.9)]">
                More About Me
              </button>
            </div>
          </div>
          <div className="  w-80 h-50 px-15 py-9 bg-gray-800 border-2 border-cyan-400 rounded-lg mx-4 drop-shadow-[0_0_10px_rgba(34,211,238,0.9)]">
            <div className="text-xl font-sans text-white ">
              FRONTEND DEV
              <p className="text-xs font-sans mt-3 text-white">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi
                mattis neque augue, eu sagittis ipsum commodo non. Proin semper
                eget arcu non ultrices. Vestibulum commodo, ex a tincidunt
                vehicula, elit turpis rhoncus diam, rutrum aliquam tortor sem
                vel magna.
              </p>
              <button className="mt-6 px-3 py-3 bg-cyan-400 text-white font-sans rounded-full shadow-md hover:bg-cyan-300 transition drop-shadow-[0_0_10px_rgba(34,211,238,0.9)]">
                More About Me
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}