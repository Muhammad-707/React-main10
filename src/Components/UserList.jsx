
let api = "https://69945548fade7a9ec0f50fe4.mockapi.io/users"

import axios from "axios"
import { useState, useEffect } from "react"
import Dialog from "@mui/material/Dialog";

import UserItem from "./UserItem"
import AddModal from "./AddModal"
import EditModal from "./EditModal"



export default function UserList() {
    const [users, setUsers] = useState([])

    async function getUsers() {
        try {
            let { data } = await axios.get(api)
            setUsers(data)
        } catch (error) {
            console.error(error);
        }
    }

    const [open, setOpen] = useState(false)
    const [img, setImg] = useState("")
    const [name, setName] = useState("")

    const [openEdit, setOpenEdit] = useState(false)
    const [imgEdit, setImgEdit] = useState("")
    const [nameEdit, setNameEdit] = useState("")
    const [idx, setIdx] = useState(null)

    const [openInfo, setOpenInfo] = useState(false)
    const [user, setUser] = useState({})

    async function onDelete(id) {
        try {
            await axios.delete(`${api}/${id}`)
            getUsers()
        } catch (error) {
            console.error(error);
        }
    }

    async function addUser() {
        let user = {
            img: img,
            name: name
        }
        try {
            await axios.post(api, user)
            getUsers()
            setOpen(false)
            setImg("")
            setName("")
        } catch (error) {
            console.error(error);
        }
    }

    const onEdit = (user) => {
        setOpenEdit(true);
        setImgEdit(user.img);
        setNameEdit(user.name);
        setIdx(user.id);
    };

    async function editUser() {
        let updatedUser = {
            img: imgEdit,
            name: nameEdit,
        }
        try {
            await axios.put(`${api}/${idx}`, updatedUser)
            getUsers()
            setOpenEdit(false)
        } catch (error) {
            console.error(error);
        }
    }

    const onInfo = (user) => {
        setOpenInfo(true)
        setUser(user)
    }

    useEffect(() => {
        getUsers()
    }, [])

    return (
        <>
            <AddModal open={open} setOpen={setOpen} img={img} setImg={setImg} name={name} setName={setName} addUser={addUser} />
            <EditModal open={openEdit} setOpen={setOpenEdit} img={imgEdit} setImg={setImgEdit} name={nameEdit} setName={setNameEdit} editUser={editUser} />

            <Dialog open={openInfo} onClose={() => setOpenInfo(false)}>
                <div>
                    <div className=" w-[280px] h-[280px] flex flex-col gap-3 justify-center items-center p-[50px_20px] rounded-3xl text-center">
                        <div><img className="w-[400px]" src={user.img} alt="" /></div>
                        <p className="text-[20px] font-normal">{user.name}</p>
                    </div>
                </div>
            </Dialog>

            <button onClick={() => setOpen(true)} className="bg-blue-400 text-white font-bold text-[16px] w-[180px] p-[12px_10px] rounded-2xl">+ Add</button>

            <div className="flex flex-wrap gap-10">
                {users.map((user) => (
                    <UserItem key={user.id} user={user} onDelete={() => onDelete(user.id)} onEdit={() => onEdit(user)} onInfo={() => onInfo(user)} />
                ))}
            </div>
        </>
    )
}

