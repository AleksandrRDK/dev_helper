import BackButton from '@/components/BackButton/BackButton';
import ScrollToTop from '@/components/ScrollToTop/ScrollToTop';
import '../FrontendPages.scss';

import MiniNavJS from './Components/MiniNavJS';
import TypesJS from './Components/TypesJS';
import VariablesJS from './Components/VariablesJS';
import CoercionJS from './Components/CoercionJS';
import EqualityJS from './Components/EqualityJS';
import ConditionsJS from './Components/ConditionsJS';
import LoopsJS from './Components/LoopsJS';
import FunctionJS from './Components/FunctionJS';
import ScopeJS from './Components/ScopeJS';
import ThisJS from './Components/ThisJS';
import MethodsJS from './Components/MethodsJS';
import MapSetJS from './Components/MapSetJS';
import WeakMapSetJS from './Components/WeakMapSetJS';
import JsonJS from './Components/JsonJs';
import PromisesJS from './Components/PromisesJS';
import EventLoopJS from './Components/EventLoopJS';
import MemoryLeaksJS from './Components/MemoryLeaksJS';
import HttpCodesJS from './Components/HttpCodesJS';
import WebStorageJS from './Components/WebStorageJS';

export default function JavaScriptPage() {
    return (
        <div className="container lang">
            <BackButton />
            <section className="lang__section">
                <h2 className="lang__header" id="js">
                    JavaScript — Полная шпаргалка
                </h2>
                <MiniNavJS />
                <TypesJS />
                <VariablesJS />
                <CoercionJS />
                <EqualityJS />
                <ConditionsJS />
                <LoopsJS />
                <FunctionJS />
                <ScopeJS />
                <ThisJS />
                <MethodsJS />
                <MapSetJS />
                <WeakMapSetJS />
                <JsonJS />
                <PromisesJS />
                <EventLoopJS />
                <MemoryLeaksJS />
                <HttpCodesJS />
                <WebStorageJS />
            </section>
            <ScrollToTop />
        </div>
    );
}
