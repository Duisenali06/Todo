import type {ITasks} from "./Layout.tsx";
import detective from '../icons/detective.svg'
import NoteTask from "./NoteTask.tsx";


interface TaskProps {
    // note: string;
    tasks : ITasks[]
    setTasks : React.Dispatch<React.SetStateAction<ITasks[]>>
}

const Note = ({tasks , setTasks} :TaskProps) => {

    const deleteById = (taskId:string) => (
        setTasks(
            tasks.filter((task) => task.id !== taskId)
        )
    )

    const changeNoteTask = (taskId:string , newTitle : string) => (
        setTasks(prev => prev.map(task =>
            task.id ===taskId ? {...task , title : newTitle} : task))

    )

    if(tasks.length ===0) {
        return (
            <>
                <div className='flex flex-col items-center'>
                    <img src={detective} alt=""/>
                    <p>Empty...</p>
                </div>

            </>
        )
    }



    return (
        <>
            {tasks.map(task => (
                <NoteTask key = {task.id} id={task.id} title = {task.title} deleteById = {deleteById} changeNoteTask = {changeNoteTask} />
            ))}
        </>
    );
};

export default Note;