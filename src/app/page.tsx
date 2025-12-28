
import Header from "@/components/layout/Header";
import Hero from "@/components/layout/Hero";
import HomeMenu from "@/components/layout/HomeMenu";
import SectionHeaders from "@/components/layout/SectionHeaders"; 

export default function Home() {
  return (
      <>
            <Header />
            <Hero />
            <HomeMenu />

            <section className="text-center my-16">
      <SectionHeaders
          subHeader={'Our Story'}
          mainHeader={'About us'}
          />
          <div className=" text-gray-500 max-w-2xl mx-auto mt-4
            flex flex-col gap-6 px-4">
            <p className="">
              Welcome to Pizza Bantry B, where every slice tells a story of passion, quality, and community. Founded in the heart of Bantry B, our pizzeria has been serving up delicious, 
              handcrafted pizzas made from the freshest ingredients since [Year of Establishment]. Our commitment to excellence is evident in every bite, from our signature dough, which 
              is lovingly prepared daily, to our rich, flavorful sauces and premium toppings sourced from local farms. At Pizza Bantry B, we believe that pizza is more than just food; it 
              is an experience meant to be shared with family and friends. Whether you are dining in our cozy restaurant or enjoying a slice on the go, we strive to create a warm and 
              welcoming atmosphere where everyone feels like part of the family. Join us at Pizza Bantry B and discover why we are more than just a pizzeria – we are a community hub
                where great food and great company come together.
            </p>

            <p>
              Our mission at Pizza Bantry B is to craft exceptional pizzas that bring joy to our customers while fostering a sense of community. We are dedicated to using only the highest quality ingredients, supporting local suppliers, and maintaining sustainable practices in all aspects of our business. Our passionate team is committed to delivering outstanding service and creating memorable dining experiences for every guest. At Pizza Bantry B, we aim to be more than just a pizzeria; we strive to be a place where people come together to celebrate good food, friendship, and the simple pleasures of life. Join us in our journey to make every meal a delightful experience that leaves you craving more.
            </p>
          </div>
        
      </section>

       <section className="text-center my-8">
      <SectionHeaders
      subHeader={'Don\'t hesitate '}
      mainHeader={'Contact us'}
      />
      <div className="mt-8">
            <a className="text-4xl" href="tel:+27832222222">+27 83 222 2222</a>
      </div>     
    </section>

      </>
  );
}
