import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-yellow-500">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-orange-500 dark:bg-orange-500 sm:items-start">
        <Image
          className="dark"
          src="/car.jpg"
          alt="Car"
          width={1000}
          height={200}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-black">
            This is a simple car image of 90's which is very antique.
          </h1>
          <p className="max-w-md text-lg leading-8 text-white dark:text-white">
          
            
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-white dark:text-white-50"
            >
              Templates
            </a>{" "}
            or the{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-brown dark:text-orange-500-50"
            >
              Learning
            </a>{" "}
            center.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[black] dark:hover:bg-[white] md:w-[158px]"
            href="https://open.spotify.com/track/0qNMptHdkQuZsWKxZ8rmW2"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark"
              src="/hii.png"
              alt="spotify"
              width={30}
              height={30}
            />
            open in spotify
          </a>
          <a
            className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-blue-500 px-5 transition-colors hover:border-transparent hover:bg-blue-500 dark:border-black dark:hover:bg-black md:w-[158px]"
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
