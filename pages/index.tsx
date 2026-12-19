import Head from "next/head";
import PolowaOS from "../components/os/PolowaOS";

const title = "Kevin Palowa · palowaOS";
const description =
  "palowaOS is the portfolio of Kevin Palowa: a small retro desktop with draggable windows, working menus, a taskbar, and a tiny terminal. Cloud support engineer in the telecommunications sector with frontend roots.";
const url = "https://kevinpalowa.tech/";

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
      <PolowaOS />
    </>
  );
}
