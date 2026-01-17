import "@/styles/globals.css";
import { MantineProvider, Global } from "@mantine/core";
import type { AppProps } from "next/app";
import Head from "next/head";

export default function App(props: AppProps) {
  const { Component, pageProps } = props;

  return (
    <>
      <Head>
        <title>Project Artisan</title>
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width"
        />
      </Head>

      <Global
        styles={[
          {
            "@font-face": {
              fontFamily: "Proxima Nova",
              src: "url('/assets/fonts/Proxima-Nova-Light.otf')",
              fontWeight: "normal",
              fontStyle: "normal",
            },
          },
        ]}
      />

      <MantineProvider
        withGlobalStyles
        withNormalizeCSS
        theme={{
          /** Put your mantine theme override here */
          colorScheme: "light",
        }}
      >
        <Component {...pageProps} />
      </MantineProvider>
    </>
  );
}
