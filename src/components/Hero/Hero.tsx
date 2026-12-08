import Image from "next/image";

export default function Hero() {
  return (
    <div className="flex flex-col">
      <div className="h-fit flex justify-evenly items-center py-4">
        <div className="w-[8rem] h-[8rem] overflow-hidden rounded-xl ml-2">
          <Image
            src="/images/profilePicSmaller.jpg"
            alt="hero"
            width={455}
            height={455}
            className="object-cover w-full h-full"
          />
        </div>
        <div className="text-start ml-2">
          <h1 className="text-4xl font-bold animate-slide-in-right">
            Hi, {`I'm`} Lee
          </h1>
          <p className="text-md animate-slide-in-right-slower">A Full-Stack</p>
          <p className="text-md animate-slide-in-right-slowest">
            Software Engineer
          </p>
          <p className="text-md ">
            With a focus in
            <span className="block text-center text-sm sm:text-xl text-myPink-lighter animate-fade-in-slowest">
              React | TypeScript | Node.js
            </span>
          </p>
        </div>
      </div>
      <div
        className="
        flex flex-col items-center
        p-4 my-2 
        mx-auto
        bg-myWhite-light 
        w-[92%] h-fit max-w-[55rem]
        text-myBlack-dark 
        rounded-sm"
      >
        <p className="w-full text-center">
          I build and own production software at Red Ventures:
        </p>
        <ul className="w-fit mb-2">
          <li>• Telecom API integrations</li>
          <li>• Federated GraphQL services</li>
          <li>• And the cloud infrastructure behind them.</li>
        </ul>
        <p className="w-full text-center">The checkouts I work on handle{" "}
        <span className="text-myBlack-dark font-bold text-xl">
          millions of dollars in sales a year
        </span>{" "}
        for thousands of agents worldwide.
        </p>
        <p className="w-full text-center">
          I've moved systems from Java and ActiveMQ to Node, React, X-State, and GraphQL,
          and I own them after they ship, with AWS and New Relic for
          observability.
        </p>
      </div>
    </div>
  );
}
