import Image from "next/image";
import MenuItem from "../menu/MenuItem";


export default function HomeMenu() {
    return (
        <section className="">

            <div className="absolute left-0 right-0 w-full justify-start ">
              <div className="absolute -top-25 left-0 text-left -z-10">               
                  <Image src={'/sallad1.png'} width={109} height={189} alt={'sallad1'} />
              </div>
              <div className="absolute -top-25  right-0 h-48   -z-10">               
                  <Image src={'/sallad2.png'} width={107} height={195} alt={'sallad1'} />
              </div>
            </div>


           <div className="text-center mb-4">
                <h3 className="uppercase text-gray-500 font-semibold leading-4">
                    check out
                </h3>
                <h2 className="text-red-500 font-bold text-4xl italic">
                    Menu
                </h2>
           </div>

            <div className="grid grid-cols-3 gap-4">
                    <MenuItem />
                    <MenuItem />
                    <MenuItem />
                    <MenuItem />
                    <MenuItem />
                    <MenuItem />

            </div>

        </section>
    );
}