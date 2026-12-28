import React from 'react'



export default async function UserList() {
    const getUserList = async () => {
        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/users")
            if (response.status === 200) {
                const data = await response.json();
                return data;
            } else {
                throw new Error("Failed to fetch product")
            }
        } catch (error) {
            console.log(error.message)
        }
    }

    const users = await getUserList();
    console.log("Users", users)
    return (
        <div>
            <h1>User List</h1>
            {
                users.map((i) => (
                    <div key={i.id}>
                        <h3>{i.name}</h3>
                        <p>{i.phone}</p>
                        <hr />
                    </div>
                ))
            }
        </div>
    )
}
