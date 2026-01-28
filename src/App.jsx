import { Routes, Route, Navigate } from 'react-router-dom';

import Header from '@/components/Header/Header';
import NotFound from '@/pages/NotFound/NotFound';
import CreateSection from '@/pages/CreateSection/CreateSection';
import RoadToFrontend from '@/pages/RoadToFrontend/RoadToFrontend';

//pages lang
import TestingPage from '@/pages/FrontendPages/TestingPage/TestingPage';
import JavaScriptPage from '@/pages/FrontendPages/JavaScriptPage/JavaScriptPage';
import ReactPage from '@/pages/FrontendPages/ReactPage/ReactPage';
import TypeScriptPage from '@/pages/FrontendPages/TypeScriptPage/TypeScriptPage';
import SeoPage from '@/pages/FrontendPages/SeoPage/SeoPage';
import GitPage from '@/pages/FrontendPages/GitPage/GitPage';
import NextPage from './pages/FrontendPages/NextPage/NextPage';

function App() {
    return (
        <>
            <Header />
            <Routes>
                <Route path="/" element={<CreateSection />} />
                <Route path="/frontend" element={<RoadToFrontend />} />
                <Route path="/frontend/testing" element={<TestingPage />} />
                <Route
                    path="/frontend/javascript"
                    element={<JavaScriptPage />}
                />
                <Route path="/frontend/react" element={<ReactPage />} />
                <Route
                    path="/frontend/typescript"
                    element={<TypeScriptPage />}
                />
                <Route path="/frontend/seo" element={<SeoPage />} />
                <Route path="/frontend/github" element={<GitPage />} />
                <Route path="/frontend/next" element={<NextPage />} />
                <Route path="/404" element={<NotFound />} />
                <Route path="*" element={<Navigate to="/404" replace />} />
            </Routes>
        </>
    );
}

export default App;
