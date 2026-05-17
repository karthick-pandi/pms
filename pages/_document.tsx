import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.4.3/dist/css/bootstrap.min.css"
          integrity="sha384-7G0iMBz9xj3xGVnT7lvD1R+bcf2tW2nBqZ+5HZR2Y8wNkVt+QyMMn5dIvn4up6hZ"
          crossOrigin="anonymous"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}