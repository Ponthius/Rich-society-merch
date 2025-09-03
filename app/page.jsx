import Button from "@/components/Button";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Mission from "@/components/Mission";
import Team from "@/components/Team";
import Link from "next/link";

export default function Home(){
  return (
    <div className="">
      <Header/>
      <Button title="Download" color="red" />
      <Button title="Get Started" color="blue"/>
      <Hero/>
      <Mission/>
      <Team/>
    </div>
  );
}