import BackButton from '@/components/BackButton/BackButton';
import ScrollToTop from '@/components/ScrollToTop/ScrollToTop';
import '../FrontendPages.scss';

import MiniNavNext from './Components/MiniNavNext';
import IntroNext from './Components/IntroNext';
import AdvantagesNext from './Components/AdvantagesNext';
import PagesNext from './Components/PagesNext';
import Metadata from './Components/Metadata';
import RoutingNext from './Components/RoutingNext';
import DataFetchingNext from './Components/DataFetchingNext';
import ParamsAndSearchParams from './Components/ParamsAndSearchParams';
import HierarchyComponents from './Components/HierarchyComponents';
import ParallelRoutes from './Components/ParallelRoutes';
import InterceptingRoutes from './Components/InterceptingRoutes';
import Caching from './Components/Caching';
import LifeCycleRSC from './Components/LifeCycleRSC';
import GenerateStaticParams from './Components/GenerateStaticParams';
import APIRoutesNext from './Components/APIRoutesNext';
import DeploymentNext from './Components/DeploymentNext';
import TipsNext from './Components/TipsNext';
import ExamplesNext from './Components/ExamplesNext';

export default function NextPage() {
    return (
        <div className="container lang">
            <BackButton />
            <section className="lang__section">
                <h2 className="lang__header" id="NextJS">
                    Next.js — Полная шпаргалка
                </h2>

                <MiniNavNext />
                <IntroNext />
                <AdvantagesNext />
                <PagesNext />
                <Metadata />
                <RoutingNext />
                <DataFetchingNext />
                <ParamsAndSearchParams />
                <HierarchyComponents />
                <ParallelRoutes />
                <InterceptingRoutes />
                <Caching />
                <LifeCycleRSC />
                <GenerateStaticParams />
                <APIRoutesNext />
                <DeploymentNext />
                <TipsNext />
                <ExamplesNext />
            </section>
            <ScrollToTop />
        </div>
    );
}
