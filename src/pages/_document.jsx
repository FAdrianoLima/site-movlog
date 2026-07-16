import Document, { Html, Head, Main, NextScript } from "next/document";

class DocumentosSite extends Document {
  static async getInitialProps(context) {
    const initialProps = await Document.getInitialProps(context);

    return { ...initialProps };
  }

  render() {
    return (
      <Html>
        <Head>
          <title>Mov.Log | Transporte e Logística</title>

          <meta name="description" content="" />

          <meta
            name="keywords"
            content="Mov.Log, transporte, logística, Caxias do Sul"
          />

          <meta name="author" content="Mov.Log" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />

          <meta property="og:type" content="website" />
          <meta
            property="og:title"
            content="Mov.Log | Transporte e Logística"
          />
          <meta
            property="og:description"
            content="Soluções de transporte e logística para sua empresa."
          />
          <meta property="og:url" content="https://www.movlog.com.br" />
          <meta
            property="og:image"
            content="https://www.movlog.com.br/og.jpg"
          />

          <meta name="twitter:card" content="summary_large_image" />

          <link rel="canonical" href="https://www.movlog.com.br/" />

          <link rel="icon" href="/favicon.png" />

          <link rel="preconnect" href="https://fonts.googleapis.com" />

          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="anonymous"
          />

          <link
            href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&family=Syne:wght@400;500;600;700;800&display=swap"
            rel="stylesheet"
          />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/icon?family=Material+Icons"
          />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default DocumentosSite;
