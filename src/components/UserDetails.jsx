import React from 'react'
import DeleteAllUsers from '../components/DeleteAllUsers'
import { fakeUserData } from '../api';
import { useDispatch } from 'react-redux';
import {addUser} from '../Store/slices/UserSlices'
import DisplayUsers from '../components/DisplayUsers';


const UserDetails = () => {
  const dispatch = useDispatch();

  const addNewUser = (payload) => {
    console.log(payload);
    dispatch(addUser(payload));


  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="min-h-screen bg-slate-100 px-4 pt-6">
        <div className="mb-6 flex items-center justify-between gap-6 w-full ">
          <h2 className="text-xl font-bold text-slate-900 whitespace-nowrap"> List of users </h2>


          <button className="w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-500"
            onClick={() => addNewUser(fakeUserData())}>
            Add new Users
          </button>
        </div>
        <DisplayUsers/>

      

        <ul className="mt-4 space-y-2 text-slate-700">
          <li>hi</li>
          <li>user2</li>
        </ul>
        <hr />
        <DeleteAllUsers/>
      </div>
    </div>
  )
}

export default UserDetails 
