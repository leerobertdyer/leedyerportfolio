import Nav from "@/components/Nav/Nav";
import { ROUTES } from "@/utils/consts";
import { Metadata } from "next";

type PropsDefinition = {
  children: React.ReactNode;
};

export const metadata: Metadata = {
  openGraph: {
    title: "Lee Dyer ~ Full Stack Software Engineer",
    description:
      "Lee Dyer is a full stack software engineer specializing in React, Next.js, TypeScript, GraphQL, and postgres. View his projects or get in touch",
    url: "https://www.leedyer.com/coding",
    images: [
      {
        url: "https://www.leedyer.com/images/profilePicSmaller.jpg",
        width: 1200,
        height: 630,
        alt: "Lee Dyer Profile Picture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lee Dyer ~ Full Stack Software Engineer",
    description:
      "Lee Dyer is a full stack software engineer specializing in React, Next.js, TypeScript, GraphQL, and postgres. View his projects or get in touch",
    images: ["https://www.leedyer.com/images/profilePicSmaller.jpg"],
  },
};

export default function Layout({ children }: PropsDefinition) {
  return (
    <>
      <Nav links={ROUTES.coding} />
      <div
        className="w-screen h-screen"
      >
        {children}
      </div>
    </>
  );
}
