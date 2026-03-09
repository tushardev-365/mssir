import Hero from '@/components/Hero';
import OverviewSection from '@/components/Overview';
import ParallaxServices from '@/components/ParallaxServices';
import Servicesgrid from '@/components/Servicesgrid';
import ProcessTimeline from '@/components/Processtimeline'; 
import CoreValuesSection from '@/components/Corevaluessection';
import CommunicationBand from '@/components/CommunicationBand';
import LatestArticles from '@/components/LatestArticles';
import GoogleReviews from '@/components/GoogleReviews';
import GetInTouch from '@/components/GetInTouch';

export default function Home() {
  return (
    <>
      <Hero />
      <OverviewSection />
      <ParallaxServices />
      <Servicesgrid />
      <ProcessTimeline />
      <CoreValuesSection />
      <CommunicationBand />
      <LatestArticles />
      <GoogleReviews />
      <GetInTouch />
    </>
  );
}