import Document, { Head, Html, Main, NextScript } from "next/document";

export default class MyDocument extends Document {
  render() {
    return (
      <Html lang="en" suppressHydrationWarning>
        <Head>
          <meta name="color-scheme" content="light dark" />
          <script
            dangerouslySetInnerHTML={{
              __html:
                "(function(){try{var s=localStorage.getItem('kp-os-color-scheme');if(s==='teal'||s==='midnight'||s==='sunset'||s==='arcade'){document.documentElement.dataset.osScheme=s;}}catch(e){}})();",
            }}
          />
          <link rel="icon" type="image/png" href="/favicon.png" />
        </Head>
        <body className="antialiased">
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
