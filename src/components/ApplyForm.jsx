import { useState } from "react";

const ApplyForm = () => {

const [form,setForm]=useState({
name:"",
startup:"",
email:"",
category:""
})

const handleChange=(e)=>{
setForm({...form,[e.target.name]:e.target.value})
}

const handleSubmit=async(e)=>{
e.preventDefault()

const res=await fetch("http://localhost:5000/apply",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(form)
})

const data=await res.json()

alert(data.message)

}

return(

<section className="apply">

<h2>Apply to Pitch</h2>

<form onSubmit={handleSubmit}>

<input
name="name"
placeholder="Founder Name"
onChange={handleChange}
/>

<input
name="startup"
placeholder="Startup Name"
onChange={handleChange}
/>

<input
name="email"
placeholder="Email"
onChange={handleChange}
/>

<select name="category" onChange={handleChange}>

<option>D2C</option>
<option>Consumer startups</option>
<option>MSMEs</option>
<option>SaaS startups</option>
<option>Manufacturing businesses</option>
<option>Bharat-focused startups</option>

</select>

<button className="btn-primary">
Submit Application
</button>

</form>

</section>

)

}

export default ApplyForm