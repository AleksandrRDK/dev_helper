import BackButton from '@/components/BackButton/BackButton';
import ScrollToTop from '@/components/ScrollToTop/ScrollToTop';
import '../FrontendPages.scss';

import MiniNavReact from './Components/MiniNavReact';
import IntroReact from './Components/IntroReact';
import JSXReact from './Components/JSXReact';
import ComponentsReact from './Components/ComponentsReact';
import PropsReact from './Components/PropsReact';
import StateReact from './Components/StateReact';
import EventsReact from './Components/EventsReact';
import ConditionalRenderReact from './Components/ConditionalRenderReact';
import ListsKeysReact from './Components/ListsKeysReact';
import HooksIntroReact from './Components/HooksIntroReact';
import UseStateReact from './Components/UseStateReact';
import UseEffectReact from './Components/UseEffectReact';
import UseRefReact from './Components/UseRefReact';
import UseMemoCallbackReact from './Components/UseMemoCallbackReact';
import ContextReact from './Components/ContextReact';
import CustomHooksReact from './Components/CustomHooksReact';
import FormsReact from './Components/FormsReact';
import ControlledUncontrolledReact from './Components/ControlledUncontrolledReact';
import LiftingStateReact from './Components/LiftingStateReact';
import CompositionReact from './Components/CompositionReact';
import MemoReact from './Components/MemoReact';
import ErrorBoundaryReact from './Components/ErrorBoundaryReact';
import StrictModeReact from './Components/StrictModeReact';
import ReactPatternsReact from './Components/ReactPatternsReact';
import CommonMistakesReact from './Components/CommonMistakesReact';

export default function ReactPage() {
    return (
        <div className="container lang">
            <BackButton />
            <section className="lang__section">
                <h2 className="lang__header" id="react">
                    React — Полная шпаргалка
                </h2>
                <MiniNavReact />

                <IntroReact />
                <JSXReact />
                <ComponentsReact />
                <PropsReact />
                <StateReact />
                <EventsReact />
                <ConditionalRenderReact />
                <ListsKeysReact />
                <HooksIntroReact />
                <UseStateReact />
                <UseEffectReact />
                <UseRefReact />
                <UseMemoCallbackReact />
                <ContextReact />
                <CustomHooksReact />
                <FormsReact />
                <ControlledUncontrolledReact />
                <LiftingStateReact />
                <CompositionReact />
                <MemoReact />
                <ErrorBoundaryReact />
                <StrictModeReact />
                <ReactPatternsReact />
                <CommonMistakesReact />
            </section>
            <ScrollToTop />
        </div>
    );
}
