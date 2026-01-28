import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Modal from '@/components/Modal/Modal';

const STATUS_ORDER = ['todo', 'progress', 'done'];

const STATUS_LABEL = {
    todo: 'не выучено',
    progress: 'в процессе',
    done: 'выучено',
};

export default function Box({
    title,
    stackItems,
    onProgressChange,
    className = '',
    modalWidth = '80%',
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [stack, setStack] = useState(
        stackItems.map((item) => ({ ...item, status: item.status || 'todo' }))
    );

    const toggleStatus = (itemTitle) => {
        setStack((prev) =>
            prev.map((item) =>
                item.title !== itemTitle
                    ? item
                    : {
                          ...item,
                          status: STATUS_ORDER[
                              (STATUS_ORDER.indexOf(item.status) + 1) %
                                  STATUS_ORDER.length
                          ],
                      }
            )
        );
    };

    const calculateProgress = () => {
        const doneCount = stack.filter((i) => i.status === 'done').length;
        return Math.round((doneCount / stack.length) * 100);
    };

    useEffect(() => {
        if (onProgressChange) {
            onProgressChange(calculateProgress());
        }
    }, [stack]);

    return (
        <>
            <div className={`box ${className}`} onClick={() => setIsOpen(true)}>
                <Link
                    className="box__info"
                    to={`/frontend/${title.toLowerCase()}`}
                    onClick={(e) => e.stopPropagation()}
                >
                    info
                </Link>
                {title}
                <div className="box__progress">
                    <div
                        className="box__progress-bar"
                        style={{ width: `${calculateProgress()}%` }}
                    />
                </div>
            </div>

            <Modal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                width={modalWidth}
            >
                <div className="stack">
                    {stack.map((item) => (
                        <div
                            key={item.title}
                            className={`box__mini box__mini--${item.status}`}
                        >
                            <span className="box__title">{item.title}</span>
                            <button
                                className="box__status-btn"
                                onClick={() => toggleStatus(item.title)}
                            >
                                {STATUS_LABEL[item.status]}
                            </button>
                        </div>
                    ))}
                </div>
            </Modal>
        </>
    );
}
