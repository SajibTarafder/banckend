import React, { use, useState } from 'react';
import { Link } from 'react-router';


const Users = ({userPromise}) => {
    const initialUsers =use(userPromise);
    const [users,setUsers] =useState(initialUsers)
    

    const handleAddUser = e =>{
        e.preventDefault();
        const name =e.target.name.value;
        const email =e.target.email.value;
        console.log(name,email)
        const newUser ={name,email}
        // save this datato the daabase(via server)
        fetch('http://localhost:3000/users',{
            method:'POST',
            headers:{
                "Content-Type": "application/json",
            },
            body:JSON.stringify(newUser)
        })
        .then(res =>res.json())
        .then(data =>{
            console.log('after saving user',data)
            if(data. insertedId){
                newUser._id =data.insertedId;
                const newUsers =[...users,newUser];
                setUsers(newUsers)
                alert('user add sucessfully')
                e.target.reset()
            }
        })
    }
const handleDeleteButton =(id) =>{
    console.log('dekete',id)
    fetch(`http://localhost:3000/users/${id}`,{
        method:'DELETE'
    })
    .then(res=>res.json())
    .then(data =>{
        console.log('after delete',data);
        if(data.deletedCount){
            alert('deleted successfully');
            const remaining =users.filter(user =>user._id !==id);
            setUsers(remaining)
        }
    })
}

    return (
        <div>
            <h2>Users:{users.length}</h2>
          <form onSubmit={handleAddUser}>
            <input type="text" name='name' id='' />
            <br />
            <input type="email" name="email" id="" />
     <br />
     <input type="submit" value="add user" />
            </form>
            <p>................</p>  
            <div>
                {
                    users.map(user=>
                        <p key={user._id}>{user.name}
                         : {user.email}
                         <Link to={`/users/${user._id}`}>Details</Link>
                         <Link  to={`/update/${user._id}`}>Edit</Link>
                         <button onClick={ () =>handleDeleteButton(user._id)}>btn</button>
                         </p>
                         
                    )
                }
            </div>
        </div>
    );
};

export default Users;