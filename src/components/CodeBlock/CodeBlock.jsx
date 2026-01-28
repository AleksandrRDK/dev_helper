import { useState } from 'react';
import './CodeBlock.scss';

export default function CodeBlock({ code }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="codeblock">
            <button className="codeblock__copy" onClick={handleCopy}>
                {copied ? 'Скопировано!' : 'Копировать'}
            </button>
            <pre>
                <code>{code}</code>
            </pre>
        </div>
    );
}
