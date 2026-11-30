import Head from "next/head";
import { useRouter } from "next/router";
import { GetStaticProps } from "next";
import { getContent } from "@/content";
import { Content } from "@/content/types";
import { useScrollEffects } from "@/hooks/useScrollEffects";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

interface Props {
  locale: string;
  content: Content;
}

export default function Home({ locale, content }: Props) {
  const router = useRouter();
  useScrollEffects([locale]);

  const switchLocale = () => {
    const next = locale === "en-US" ? "pt-BR" : "en-US";
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000`;
    router.push(router.asPath, router.asPath, { locale: next, scroll: false });
  };

  return (
    <>
      <Head>
        <title>{content.meta.title}</title>
        <meta name="description" content={content.meta.description} />
        <meta property="og:title" content={content.meta.title} />
        <meta property="og:description" content={content.meta.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Nav nav={content.nav} onSwitchLocale={switchLocale} />
      <main>
        <Hero hero={content.hero} />
        <Work work={content.work} />
        <Experience experience={content.experience} />
        <About about={content.about} />
        <Contact contact={content.contact} resumeLabel={content.nav.resume} />
      </main>
      <Footer footer={content.footer} />
    </>
  );
}

export const getStaticProps: GetStaticProps<Props> = async ({ locale }) => ({
  props: { locale: locale ?? "pt-BR", content: getContent(locale) },
});
