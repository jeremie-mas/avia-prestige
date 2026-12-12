import { useEffect } from 'react';
import Hero from '../sections/Hero';
import Collections, { Marquee } from '../sections/Collections';
import Themes from '../sections/Themes';
import Story from '../sections/Story';
import Configurator from '../sections/Configurator';
import { Journal, Steps, SurMesure } from '../sections/Process';
import Faq from '../sections/Faq';
import Contact from '../sections/Contact';

export default function Home() {
  useEffect(() => { document.title = 'Avia Prestige · Coffrets cadeaux prestige'; }, []);
  return (
    <>
      <Hero />
      <Marquee />
      <Collections />
      <Themes />
      <Story />
      <Configurator />
      <SurMesure />
      <Steps />
      <Journal />
      <Faq />
      <Contact />
    </>
  );
}
