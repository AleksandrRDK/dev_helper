import BackButton from '@/components/BackButton/BackButton';
import ScrollToTop from '@/components/ScrollToTop/ScrollToTop';
import '../FrontendPages.scss';

import MiniNavTS from './Components/MiniNavTS';
import WhyTS from './Components/WhyTS';
import BasicTypesTS from './Components/BasicTypesTS';
import TypeInferenceTS from './Components/TypeInferenceTS';
import UnionIntersectionTS from './Components/UnionIntersectionTS';
import TypeAliasesTS from './Components/TypeAliasesTS';
import InterfacesTS from './Components/InterfacesTS';
import EnumsTS from './Components/EnumsTS';
import FunctionsTS from './Components/FunctionsTS';
import ObjectsTS from './Components/ObjectsTS';
import ArraysTuplesTS from './Components/ArraysTuplesTS';
import LiteralTypesTS from './Components/LiteralTypesTS';
import GenericsTS from './Components/GenericsTS';
import UtilityTypesTS from './Components/UtilityTypesTS';
import NarrowingTS from './Components/NarrowingTS';
import TypeGuardsTS from './Components/TypeGuardsTS';
import ClassesTS from './Components/ClassesTS';
import ReadonlyTS from './Components/ReadonlyTS';
import KeyofTS from './Components/KeyofTS';
import IndexSignatureTS from './Components/IndexSignatureTS';
import MappedTypesTS from './Components/MappedTypesTS';
import ConditionalTypesTS from './Components/ConditionalTypesTS';
import ModulesTS from './Components/ModulesTS';
import NamespacesTS from './Components/NamespacesTS';
import DeclarationFilesTS from './Components/DeclarationFilesTS';
import TSConfigTS from './Components/TSConfigTS';
import ReactWithTSTS from './Components/ReactWithTSTS';
import CommonMistakesTS from './Components/CommonMistakesTS';

export default function TypeScriptPage() {
    return (
        <div className="container lang">
            <BackButton />
            <section className="lang__section">
                <h2 className="lang__header" id="ts">
                    TypeScript — Полная шпаргалка
                </h2>

                <MiniNavTS />

                <WhyTS />
                <BasicTypesTS />
                <TypeInferenceTS />
                <UnionIntersectionTS />
                <TypeAliasesTS />
                <InterfacesTS />
                <EnumsTS />
                <FunctionsTS />
                <ObjectsTS />
                <ArraysTuplesTS />
                <LiteralTypesTS />
                <GenericsTS />
                <UtilityTypesTS />
                <NarrowingTS />
                <TypeGuardsTS />
                <ClassesTS />
                <ReadonlyTS />
                <KeyofTS />
                <IndexSignatureTS />
                <MappedTypesTS />
                <ConditionalTypesTS />
                <ModulesTS />
                <NamespacesTS />
                <DeclarationFilesTS />
                <TSConfigTS />
                <ReactWithTSTS />
                <CommonMistakesTS />
            </section>
            <ScrollToTop />
        </div>
    );
}
