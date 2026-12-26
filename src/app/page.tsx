import SmoothScroll from "@/components/SmoothScroll";
import Splash from "@/components/Splash";
import Header from "@/components/Header";
import ChapterBar from "@/components/ChapterBar";
import Intro from "@/components/Intro";
import Chapter from "@/components/Chapter";
import SplitHeadline from "@/components/SplitHeadline";
import Panelists from "@/components/Panelists";
import Stats from "@/components/Stats";
import Team from "@/components/Team";
import Merch from "@/components/Merch";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import { chapters, closing, showPanels } from "@/data/site";

export default function Home() {
  return (
    <SmoothScroll>
      <Splash />
      <Header />
      <ChapterBar />
      <main id="top">
        <Intro />
        <Chapter data={chapters[0]} />
        {/* Panels and speakers stay hidden until announced: see showPanels in src/data/site.ts */}
        {showPanels && (
          <>
            <Chapter data={chapters[1]} />
            <SplitHeadline
              id="panel"
              top="Meet"
              bottom="the panel"
              sideLeft="Industry voices"
              sideRight="IIT Patna"
              images={[
                { src: "/images/edition-1/panel-a.jpg", alt: "Panel discussion at InvisionX 2026" },
                { src: "/images/edition-1/felicitation-2.jpg", alt: "Speaker felicitation" },
              ]}
            />
            <Panelists />
          </>
        )}
        <Stats />
        <Team />
        <Merch />
        <Gallery />
        <SplitHeadline
          top={closing.top}
          bottom={closing.bottom}
          sideLeft={closing.sideLeft}
          sideRight={closing.sideRight}
          images={[closing.image]}
        />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
