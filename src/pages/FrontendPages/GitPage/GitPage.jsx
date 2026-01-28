import BackButton from '@/components/BackButton/BackButton';
import ScrollToTop from '@/components/ScrollToTop/ScrollToTop';
import '../FrontendPages.scss';

import MiniNavGit from './Components/MiniNavGit';
import IntroGit from './Components/IntroGit';
import SetupGit from './Components/SetupGit';
import RepoGit from './Components/RepoGit';
import BranchGit from './Components/BranchGit';
import CommitGit from './Components/CommitGit';
import SyncGit from './Components/SyncGit';
import MergeGit from './Components/MergeGit';
import ConflictGit from './Components/ConflictGit';
import GithubGit from './Components/GithubGit';
import TipsGit from './Components/TipsGit';
import ExamplesGit from './Components/ExamplesGit';

export default function GitPage() {
    return (
        <div className="container lang">
            <BackButton />
            <section className="lang__section">
                <h2 className="lang__header" id="Github">
                    Git — Полная шпаргалка
                </h2>

                <MiniNavGit />
                <IntroGit />
                <SetupGit />
                <RepoGit />
                <BranchGit />
                <CommitGit />
                <SyncGit />
                <MergeGit />
                <ConflictGit />
                <GithubGit />
                <TipsGit />
                <ExamplesGit />
            </section>
            <ScrollToTop />
        </div>
    );
}
