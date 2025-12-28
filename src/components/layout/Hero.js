import Image from "next/image";
import Right from "../icons/Right";

export default function Hero() {
    return (

    <section className="hero" >
         <div className="py-12">           
        
            <div>
                <h1 className="text-4xl font-semibold">
                    Everything <br/>
                    is better <br/> 
                    with a 
                    <span className="text-red-500 font-bold"> Pizza </span>
                </h1>

                <p className="my-4 text-gray-500 ">Pizza is the missing oiec that makes Every day complete, a simple yet delicious
                    joy in life
                </p> 

                <div className="flex gap- text-sm ">
                    <button className="bg-red-500 uppercase flex gap-2 text-white px-4 py-2 rounded-full">
                        Order now
                        <Right />
                    </button>
                    <button className="flex gap-2 text-gray-600 font-semibold px-4 py-2">
                        Learn more
                        <Right />
                    </button>
                </div>
            </div>
        </div>

        <div className="relative">
            <Image src={'/pizza.png'} layout={'fill'} objectFit={'contain'} alt={'pizza'} />
        </div> 

    </section>
    );
}