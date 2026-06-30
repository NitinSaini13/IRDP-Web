import './App.css'
import record from "./records.json"

function App() {

  return (
<div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-pink-700 p-10">
<div className='max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8'>

   <h1 className="text-5xl font-extrabold text-center mb-8 text-green-600">
  Employee Dashboard
</h1>

      <h2 className='text-2xl font-semibold'>
        {record.personal_details.first_name}
      </h2>

      <h2 className='text-2xl font-semibold mb-4'>
        {record.personal_details.last_name}
      </h2>

      <p className='mb-2'><span className='font-bold'>Employee Id:</span> {record.employee_id}</p>

      <p className='mb-2'><span className='font-bold'>Gender:</span> {record.personal_details.gender}</p>

      <p className='mb-2'><span className='font-bold'>Email:</span> {record.personal_details.contact.email}</p>

      <p className='mb-4'><span className='font-bold'>Phone:</span> {record.personal_details.contact.phone}</p>

      <hr className='my-6 border-gray-300' />

      <h3 className='text-xl font-bold text-green-600 mb-4'>
        Employment Details
      </h3>

      <p className='mb-2'><span className='font-bold'>Job Title:</span> {record.employment_details.job_title}</p>

      <p className='mb-2'><span className='font-bold'>Date of Joining:</span> {record.employment_details.date_of_joining}</p>

      <p className='mb-4'><span className='font-bold'>Salary:</span> ${record.employment_details.salary}</p>

      <h4 className='text-lg font-bold text-purple-600 mb-2'>
        Department
      </h4>

      <p className='mb-2'>
        <span className='font-bold'>Department Name:</span>{" "}
        {record.employment_details.department.name}
      </p>

      <p className='mb-4'>
        <span className='font-bold'>Manager Id:</span>{" "}
        {record.employment_details.department.manager_id}
      </p>

      <hr className='my-6 border-gray-300' />

      <h3 className='text-xl font-bold text-red-600 mb-4'>
        Address
      </h3>

      {record.addresses.map((address) => (
        <div
          key={address.type}
          className='bg-gray-50 border rounded-lg p-4 mb-4 shadow'
        >
          <h4 className='font-bold text-lg text-blue-600'>
            {address.type} Address
          </h4>

          <p>{address.street}</p>
          <p>{address.city}</p>
          <p>{address.state}</p>
          <p>{address.zip_code}</p>
          <p>{address.country}</p>
        </div>
      ))}

      <hr className='my-6 border-gray-300' />

      <h3 className='text-xl font-bold text-orange-600 mb-4'>
        Skills
      </h3>

      {record.skills.map((skill) => (
        <div
          key={skill.name}
          className='bg-blue-100 text-blue-700 px-4 py-2 rounded-full inline-block mr-3 mb-3'
        >
          {skill.name} - {skill.level}
        </div>
      ))}

    </div>
   </div>
  )
}

export default App