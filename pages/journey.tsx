import Head from "next/head";
import JourneySection from "../components/sections/JourneySection";

const title = "Kevin Palowa · Request's Journey";
const description =
  "Follow one request through a six-stop map of Kevin Palowa's work: identity, frontend projects, platform capabilities, service record, and the homelab.";
const url = "https://kevinpalowa.tech/journey";

export default function JourneyPage() {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="author" content="Kevin Palowa" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:site_name" content="Kevin Palowa" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <link rel="canonical" href={url} />
      </Head>
      <JourneySection />
    </>
  );
}
