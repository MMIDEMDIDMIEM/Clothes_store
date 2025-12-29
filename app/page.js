import Image from "next/image";
import Hero from "./_components/Hero";
import ProductSection from "./_components/ProductSection";
import ChatBox from "./_components/ChatBox";

export default function Home() {
  return (
    <div>
      <Hero/>
      <ProductSection/>
      <ChatBox/>
    </div>
  );
}
