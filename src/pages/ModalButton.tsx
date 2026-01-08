import  { useState } from 'react';
import { Button, Modal , Input } from 'antd';
import type {ITasks} from "./Layout.tsx";

interface ModalButtonProps {
    setNote: (note: string) => void;
    setTasks: React.Dispatch<React.SetStateAction<ITasks[]>>
    tasks : ITasks[]
    note : string;
}

const ModalButton = ({note , setNote, tasks, setTasks} : ModalButtonProps) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    // const [query , setQuery] = useState<string>("");

    const onQuery = () => {
        if (note.trim().length ===0 ) return

        const newTask:ITasks = {
            id: crypto.randomUUID() ?? Date.now().toString(),
            title : note

    }

        setTasks([...tasks , newTask]);
        setNote('')
    }

    const showModal = () => {
        setIsModalOpen(true);
    };

    const handleOk = () => {
        setIsModalOpen(false);
        onQuery()
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    return (
        <>
            <Button type="primary" onClick={showModal}>
                ADD
            </Button>
            <Modal
                title="Basic Modal"
                closable={{ 'aria-label': 'Custom Close Button' }}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
            >
                <Input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Input your note..." />
            </Modal>
        </>
    );
};

export default ModalButton;