import { useSelector } from "react-redux"

const DisplayUsers = () => {
const data = useSelector((state) => {
    return state.user;
})
console.log(data);


  return <div>

    {
        data.map((user, id) =>{
            return <li key ={id}>
                    {user}
            </li>
        })
    }
 </div>

}
export default DisplayUsers;
