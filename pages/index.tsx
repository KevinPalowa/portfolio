import Head from "next/head";
import HomeLabSection from "../components/sections/HomeLabSection";

const title = "Kevin Palowa · Home Lab";
const description =
  "The home lab of Kevin Palowa: cloud support engineer in the telecommunications sector with frontend roots. Click around a small server room to see current work, selected systems, service record, homelab, and contact links.";
const url = "https://kevinpalowa.tech";

export default function Home() {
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
      <HomeLabSection />
    </>
  );
}
