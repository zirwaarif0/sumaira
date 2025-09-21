import Image from "next/image";

export default function Home() {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Welcome to My School</h2>
      <p className="mb-6">Empowering students for a bright future.</p>
      <div className="flex justify-center">
        <Image
          src="/school1.jpeg"
          alt="school1 Building"
          width={600}
          height={400}
          className="rounded-lg shadow-md"
        />
      </div>
    </div>
  );
}
