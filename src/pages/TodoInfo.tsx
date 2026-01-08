import type {ITasks} from "./Layout.tsx";

interface TodoInfoProps {
    // deleteAll: boolean;
    // setDeleteAll: React.Dispatch<React.SetStateAction<boolean>>
    tasks : ITasks[]
    setTasks: React.Dispatch<React.SetStateAction<ITasks[]>>
}

const TodoInfo = ({setTasks , tasks} : TodoInfoProps) => {
    const onDelete = () => {
        if(tasks.length > 0){
            const isConfirm = confirm("Are you sure you want to delete it?");
            if (isConfirm) {
                setTasks([])
            }
        }

    }

    return (
        <>
            <div className='max-w-100 m-auto flex justify-between mb-10'>
                <p className='font-medium' >Total tasks: {tasks.length}</p>
                <button onClick={onDelete} className='font-medium' >Delete all</button>
            </div>

        </>
    );
};

export default TodoInfo;