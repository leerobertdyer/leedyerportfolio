import Image from "next/image";

export default function OnMyOwn() {
  const edcShots = [
    {
      src: "/images/coding/edc/mobileShop.png",
      alt: "Erin Dawn Campbell mobile shop page with corset belts and add-to-cart buttons",
      width: 750,
      height: 1334,
    },
    {
      src: "/images/coding/edc/mobileSeries.png",
      alt: "Shop by series page showing the Embellished Vintage and Handmade Designs collections",
      width: 750,
      height: 1334,
    },
  ];
  const nvelopesShots = [
    {
      src: "/images/coding/nvelopes/nvelopes.png",
      alt: "Mobile View of Nvelopes Budgeting App Main Page",
      width: 750,
      height: 1334,
    },
    {
      src: "/images/coding/nvelopes/payments.png",
      alt: "Mobile View of Nvelopes Budgeting App Payments Page",
      width: 750,
      height: 1334,
    },
    {
      src: "/images/coding/nvelopes/debt.png",
      alt: "Mobile View of Nvelopes Budgeting App Debts Page",
      width: 750,
      height: 1334,
    },
  ];
  return (
    <div>
      <div className="w-[90vw] max-w-[50rem] h-fit p-4 bg-myBlack-dark text-white rounded-md m-auto flex flex-col gap-4 text-sm">
        <h2 className="text-myWhite-dark text-xl w-full text-center">
          Ongoing Projects
        </h2>
      </div>

      <div className="w-[90vw] max-w-[50rem] h-fit p-4 bg-myBlack-dark text-white rounded-md m-auto flex flex-col gap-4 text-sm mt-4">
        <div>
          <a
            href="https://apps.apple.com/us/app/nvelopes-envelope-budgeting/id6794966079"
            target="_blank"
            rel="noopener noreferrer"
          >
            <h4 className="text-xl text-myBlue-light mb-2">Nvelopes</h4>
          </a>
          <div className="flex gap-4 justify-center w-full text-myBlue-light">
            <a
              href="https://www.nvelopes.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Website
            </a>
            <a
              href="https://apps.apple.com/us/app/nvelopes-envelope-budgeting/id6794966079"
              target="_blank"
              rel="noopener noreferrer"
            >
              App Link
            </a>
            <a
              href="https://github.com/leerobertdyer/nvelopes-mobile"
              target="_blank"
              rel="noopener noreferrer"
            >
              Github Repo
            </a>
          </div>
          <p>
            An envelope budgeting app for web and iOS, built solo in React
            Native (Expo) and Firebase. Features include multi-budget sharing,
            Google/Apple sign-in, Firestore security rules, a debt snowball
            engine, and 100+ unit tests. Live on the web and in iOS TestFlight.
            Swap in the App Store link when it ships.
          </p>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          {nvelopesShots.map((s) => (
            <div
              key={s.src}
              className="relative h-[360px] w-[200px] overflow-hidden rounded-lg"
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="200px"
                className="object-cover object-top"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 w-[90vw] max-w-[50rem] h-fit p-4 bg-myBlack-dark text-white rounded-md m-auto flex flex-col gap-4 text-sm">
        <a
          href="https://www.erindawncampbell.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h3 className="text-xl text-myPink-dark">Erin Dawn Campbell</h3>
        </a>
        <div className="flex gap-4 justify-center w-full text-myBlue-light">
          <a
            href="https://www.erindawncampbell.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Website
          </a>
          <a
            href="https://github.com/leerobertdyer/erin_dawn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Github Repo
          </a>
        </div>
        <p>
          A full e-commerce site for a clothing designer, with Stripe checkout,
          an inventory admin backend, React, Vite, and Firebase.
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          {edcShots.map((s) => (
            <div
              key={s.src}
              className="relative h-[360px] w-[200px] overflow-hidden rounded-lg"
            >
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="200px"
                className="object-cover object-top"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
