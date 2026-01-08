import FilterButton from "./FilterButton.tsx";
import darkmode from '../icons/darkMode.svg'
import {  Input } from 'antd';

interface SearchProps {
    search: string,
    setSearch: (search: string) => void,
}

const Search = ({search , setSearch} : SearchProps) => {

    return (
        <>
            <div className='max-w-180 m-auto flex gap-x-2 pb-10'>
                <Input.Search value = {search} onChange={e => setSearch(e.target.value)} size="large" placeholder="Search note..." variant="filled" />
                <FilterButton/>
                <button><img src={darkmode} alt="darkmode"/></button>
            </div>

        </>

    );
};

export default Search;