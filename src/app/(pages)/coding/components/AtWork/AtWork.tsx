"use client";
import { useState } from "react";

export default function AtWork() {
  const [showWork, setShowWork] = useState(false);

  return (
    <div className="w-[90vw] max-w-[50rem] h-fit p-4 bg-myBlack-dark text-white rounded-md m-auto flex flex-col gap-4 text-sm">
      <h2 className="text-myWhite-dark text-xl w-full text-center">At Work</h2>

      <p>
        • One of the first checkout integrations I built generated $2.75M+ in
        sales in its first 8 months.
      </p>

      <p>
        • I've worked on over a dozen different partner apis across many of the
        key players in the telecom/utility market.
      </p>

      <p>
        • Helped stand up the replacement for a 20-year-old legacy sales
        platform, using Next.js, TypeScript, XState, and federated GraphQL
        subgraphs behind a Cosmo router.
      </p>

      {showWork ? (
        <div className="flex flex-col items-center gap-4" >
          <p>
            • I've taken ownership of our observability - building a reusable
            Terraform and New Relic funnel-alert module which provides coverage
            across 17+ production subgraphs, so problems surface before
            customers see them.
          </p>
          <p>
            • Implemented a shared journeyId that correlates logs across every
            hop of the agent journey (sales, PCI, and GraphQL services), plus an
            Admin Alert Triage tool built on NRQL logs.
          </p>

          <p>
            • Contributed to the PCI-scoped service that keeps audit scope
            isolated, including Twilio and Genesys integrations (call recording
            pause/resume, secure IVR, warm transfer).
          </p>
          <p>
            • Provision AWS infrastructure with Terraform, cut duplicate
            checkout calls with Redis SET EX NX caching, and debug live
            production outages across RDS, API Gateway, and partner APIs.
          </p>
          <div className="m-auto cursor-pointer text-myPink-base" onClick={() => setShowWork(false)}>Hide...</div>
        </div>
      ) : (
        <div className="m-auto cursor-pointer text-myPink-base" onClick={() => setShowWork(true)}>
          Show more...
        </div>
      )}
    </div>
  );
}
