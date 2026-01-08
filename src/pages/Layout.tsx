import Header from "./Header.tsx";
import Search from "./Search.tsx";
import Note from "./Note.tsx";
import TodoInfo from "./TodoInfo.tsx";
import {useState} from "react";
import ModalButton from "./ModalButton.tsx";
// import {useState} from "react";
// import ModalButton from "./ModalButton.tsx";
export interface ITasks  {
    id : string;
    title : string;

}

const Layout = () => {

    const [tasks, setTasks] = useState<ITasks[]>([
        { id : "task1", title: "eat" },
        { id : "task2", title: "drink" }
    ]);

    const [note, setNote] = useState<string>('')

    const [search , setSearch] = useState<string>("");

    const filteredTasks = tasks.filter(task => task.title.toLowerCase().includes(search.toLowerCase()));


    return (
        <>
            <div className='pt-20'>
                <Header />
                <Search search={search} setSearch = {setSearch} />
                <TodoInfo  setTasks = { setTasks } tasks = {tasks} />
                <Note setTasks = {setTasks} tasks = {filteredTasks} />



                <div className='px-105 flex justify-end pt-10'>
                    <ModalButton note = {note} setNote = {setNote} setTasks = {setTasks} tasks = {tasks} />
                </div>


            </div>
        </>
    );
};

export default Layout;