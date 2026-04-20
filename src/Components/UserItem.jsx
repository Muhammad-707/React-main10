import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import InfoIcon from '@mui/icons-material/Info';
import { green } from '@mui/material/colors';



export default function UserItem(props) {
    const { user, onDelete, onEdit, onInfo } = props
    return (
        <>
            <div className="w-[300px] m-auto border border-white rounded-[22px]">
                <div>
                    <img className="w-[300px] h-[200px] rounded-t-[22px]" src={user.img} alt="" />
                </div>
                <div className="p-[20px]">
                    <p className="text-[20px] font-normal">{user.name}</p>
                    <div className='flex items-center gap-1 mt-5'>
                        <button onClick={() => onDelete(user.id)} className='flex items-center gap-2 justify-center bg-red-500 text-white w-[100px] p-[5px_10px] rounded-xl'>  <DeleteIcon /> Delete</button>
                        <button onClick={() => onEdit(user)} className='flex items-center gap-2 justify-center bg-blue-500 text-white w-[100px] p-[5px_10px] rounded-xl'> <EditIcon /> Edit</button>
                        <button onClick={() => onInfo(user)} className='flex items-center gap-2 justify-center bg-green-500 text-white w-[100px] p-[5px_10px] rounded-xl'> <InfoIcon /> Info</button>
                    </div>
                </div>
            </div>
        </>
    )
}
