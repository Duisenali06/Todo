import {Checkbox, Input, Modal} from "antd";
import pen from "../icons/pen.svg";
import trash from "../icons/trash.svg";
import {useState} from "react";
// import { Modal , Input } from 'antd';


interface NoteTaskProps {
    title: string;
    deleteById : (id : string) => void;
    id :string;
    changeNoteTask : (taskId:string , newTitle : string) => void;
}

const NoteTask = ({title , id , deleteById , changeNoteTask}:NoteTaskProps) => {
    // const noteModalChange = (id: string) => {
    //
    // }

    const [changeNote , setChangeNote ] = useState<string>('');



    const [isModalOpen, setIsModalOpen] = useState(false);

    const showModal = () => {
        setIsModalOpen(true);
    };

    const handleOk = () => {
        setIsModalOpen(false);
        changeNoteTask(id , changeNote)
        setChangeNote('')

    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };



    return (
        <>





                <div className='max-w-60 m-auto flex justify-between'>
                    <Checkbox >{title}</Checkbox>
                    <div className='flex gap-x-2'>
                        <button onClick={showModal} className='pl-20'><img src={pen} alt=""/></button>
                        <button onClick={() => deleteById(id)} ><img src={trash} alt=""/></button>
                    </div>
                </div>
            <div>
                <Modal
                    title= {title}
                    closable={{ 'aria-label': 'Custom Close Button' }}
                    open={isModalOpen}
                    onOk={handleOk}
                    onCancel={handleCancel}

                >
                    <Input value = {changeNote} onChange={(e) => setChangeNote(e.target.value)} placeholder="Input your note..." />
                </Modal>
            </div>

        </>
    );
};

export default NoteTask;