import '@/styles/globals.css'
import Head from 'next/head'

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="BOO CAPTURE - Photobooth Chuyên Nghiệp" />
        <meta name="theme-color" content="#c0135e" />
        <title>BOO CAPTURE - Photobooth Khai Trương</title>
      </Head>
      <Component {...pageProps} />
    </>
  )
}
