import Image from "next/image";

export default function Contact() {
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
      <p className="mb-2">Email: info@myschool.com</p>
      <p className="mb-2">Phone: +92-300-1234567</p>
      <p className="mb-6">Address: Main Road, City, Pakistan</p>
      <div className="flex justify-center">
        <Image
          src="/school3.jpeg"   // yeh bhi apko public folder me dalni hogi
          alt="school3"
          width={500}
          height={350}
          className="rounded-lg shadow-md"
        />
      </div>
    </div>
  );
}
