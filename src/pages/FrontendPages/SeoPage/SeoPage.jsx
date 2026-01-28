import BackButton from '@/components/BackButton/BackButton';
import ScrollToTop from '@/components/ScrollToTop/ScrollToTop';
import '../FrontendPages.scss';

import HtmlHeadSeo from './Components/HtmlHeadSeo';
import HtmlBodySeo from './Components/HtmlBodySeo';
import RobotsSeo from './Components/RobotsSeo';
import SiteMapSeo from './Components/SiteMapSeo';
import WebVitalsSeo from './Components/WebVitalsSeo';
import MicroSeo from './Components/MicroSeo';

export default function SeoPage() {
    return (
        <div className="container lang">
            <BackButton />
            <section className="lang__section">
                <h2 className="lang__header" id="ts">
                    SEO — Полная шпаргалка
                </h2>

                {/* <MiniNavSEO /> */}
                <HtmlHeadSeo />
                <RobotsSeo />
                <SiteMapSeo />
                <WebVitalsSeo />
                <MicroSeo />
                <HtmlBodySeo />
            </section>
            <ScrollToTop />
        </div>
    );
}
