import Image from "next/image";

export default function MenuItem() {

    return (
        
               <div className="bg-gray-200 p-4 rounded-lg text-center 
                    group hover:bg-white hover:text-white hover:shadow-md hover:shadow-red-500 transition-colors duration-300">

                    <div className="text-center">
                        <Image src={'/pizza.png'} width={100} height={100} className="max-h-auto max-h-24 block mx-auto" alt={'Pizza'} />
                    </div>
                
                <h4 className="font-semibold my-2">Pepperoni Pizza</h4>
                <p className="text-gray-500 text-sm">
                    A classic delight with pepperoni, cheese, and tomato sauce on a crispy crust.
                </p>
                <button className="bg-red-500 mt-4 text-white px-8 py-2 rounded-full">Add to cart R60</button>

                </div>
              
          
    );
}