import Image from "next/image";

export default function About() {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-4">About Us</h2>
      <p className="mb-6">
        Our school is committed to providing high-quality education and a safe
        learning environment. We focus on academic excellence, creativity, and
        discipline.
      </p>
      <div className="flex justify-center">
        <Image
          src="/school2.jpeg"   // yeh image apko public folder me dalni hogi
          alt="school2 "
          width={500}
          height={350}
          className="rounded-lg shadow-md"
        />
      </div>
    </div>
  );
}
