import React from 'react'
import { useParams } from 'react-router-dom'


export default function Form({users, setUsers}) {
    // const {id} = useParams()

    async function handleDelete(id) {
        // Implement delete functionality here
        const res = await fetch(`http://localhost:3000/users/${id}`, {
            method: 'DELETE'
        })
       if(res.ok) {
            // Remove the deleted user from the list
            users = users.filter(user => user.id !== id);
            setUsers(users);
            // location.reload();
        }
    }

  return (
    <>
        <section className="contact-form gen-section">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-8">
                        <div className="form-container">
                            <h2 className="fw-bold mb-4">Get in Touch</h2>
                            <form>
                                <div className="mb-3">
                                    <input type="text" className="form-control" placeholder="Your Name" />
                                </div>
                                <div className="mb-3">
                                    <input type="email" className="form-control" placeholder="name@example.com" />
                                </div>
                                <div className="mb-3">
                                    <textarea className="form-control" rows={4} placeholder="Your Message"></textarea>
                                </div>
                                <button type="submit" className='btn btn-primary' >Send Message</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <table class="table">
                <thead>
                    <tr>
                    <th scope="col">#</th>
                    <th scope="col">First</th>
                    <th scope="col">Email</th>
                    <th scope="col">Description</th>
                    </tr>
                </thead>
                <tbody>
                    
                   {
                    users.map(user => (
                      <tr key={user.id}>
                        <th scope="row">{user.id}</th>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.description}</td>
                        <td> 
                        <button onClick={() => handleDelete(user.id)} type="button" class="btn btn-danger">Delete</button>
                        </td>
                      </tr>
                    ))
                   }
                </tbody>
                </table>
        </section>
    </>
  )
}
