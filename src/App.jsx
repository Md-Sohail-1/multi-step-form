import { useState } from 'react'
import './App.css'

const App = () => {
  const [ step, setStep] = useState(1);
  const [ data, setData] = useState({
    'firstName': '',
    'lastName': '',
    'phoneNo': '',
    'emailId': '',
    'password': '',
    'dateOfBirth': '',
    'message': ''
  })

  const goPrevious = (e) => {
    e.preventDefault()
    step > 1 && setStep(step => step-1);
  }
  const goNext = (e) => {
    e.preventDefault()
    // step < 4 && setStep(step => step+1)
    if(step === 1 ) {
        // setStep(step => step+1);
        if(data.firstName === ''){
          // selecting label of first name input
          e.target.parentElement.previousSibling.previousSibling.previousSibling.previousSibling.style.color="red";
          // selecting first name input for focus
          e.target.parentElement.previousSibling.previousSibling.previousSibling.focus()
        } else if (data.lastName === ''){
           // selecting label of last name input
          e.target.parentElement.previousSibling.previousSibling.style.color="red";
          // selecting last name input for focus
          e.target.parentElement.previousSibling.focus()
        } else {
          setStep(step => step+1)
        }
    }
    if(step === 2 ) {
        // setStep(step => step+1);
        if((data.emailId === '' || !data.emailId.includes("@")) || data.emailId.length < 8){
          // selecting label of email input
          e.target.parentElement.previousSibling.previousSibling.previousSibling.previousSibling.style.color="red";
          // selecting email input for focus
          e.target.parentElement.previousSibling.previousSibling.previousSibling.focus()
        } else if (data.password === '' || data.password.length < 8 ){
           // selecting label of password input
          e.target.parentElement.previousSibling.previousSibling.style.color="red";
          // selecting password input for focus
          e.target.parentElement.previousSibling.focus()
        } else {
          setStep(step => step+1)
        }
    }
    if(step === 3 ) {
        // setStep(step => step+1);
        if(data.phoneNo === '' || data.phoneNo.length <= 9){
          // selecting label of phone number input
          e.target.parentElement.previousSibling.previousSibling.previousSibling.previousSibling.style.color="red";
          // selecting phone number input for focus
          e.target.parentElement.previousSibling.previousSibling.previousSibling.focus()
        } else if (data.dateOfBirth === ''){
           // selecting label of date input
          e.target.parentElement.previousSibling.previousSibling.style.color="red";
          // selecting date input for focus
          e.target.parentElement.previousSibling.focus()
        } else {
          setStep(step => step+1)
        }
    }
  }

  const handleInputs = (e) => {
    const {name, value} = e.target;
    setData({...data, [name]: value})
  }
  
  const handleSubmit = (e) => {
    e.preventDefault;
    e.target.disabled='true';
    e.target.previousSibling.firstElementChild.disabled='true';
    e.target.nextSibling.removeAttribute('hidden')
  }

  return (
    <main>
      <h1>Multi-step Form</h1>
      <div id='meterWrap'>
        <meter value={step} min="0" max="4">
          60% used
        </meter>
        <span>{step * 25 + '%'}</span>
      </div>
      {
        step === 1 && (
          <form>
            <label htmlFor='firstName' >*Enter First Name</label>
            <input onChange={handleInputs} value={data.firstName} type='text' id='firstName' name='firstName' placeholder='Enter Your First Name' required={true}/>
            <label htmlFor='lastName' >*Enter last Name</label>
            <input onChange={handleInputs} value={data.lastName} type='text' id='lastName' name='lastName' placeholder='Enter Your Last Name' required={true}/>
            <div>
              <button type='submit' onClick={(e) => goNext(e)}>Go Next</button>
            </div>
          </form>
        )
      }
      {
        step === 2 && (
          <form>
            <label htmlFor='emailId' >*Enter Email ID</label>
            <input onChange={handleInputs} value={data.emailId} type='email' id='emailId' name='emailId' placeholder='Enter Your Email'/>
            <label htmlFor='password' >*Enter Password</label>
            <input onChange={handleInputs} value={data.password} type='password' id='password' name='password' placeholder='Enter Your Password'/>
            <div>
              <button onClick={goPrevious}>Go Previous</button>
              <button onClick={goNext}>Go Next</button>
            </div>
          </form>
        )
      }
      {
        step === 3 && (
          <form>
            <label htmlFor='phoneNo' >*Enter Your Phone Number</label>
            <input onChange={handleInputs} value={data.phoneNo} minLength={10} maxLength={10} type='tel' pattern="[0-9]{10}" id='phoneNo' name='phoneNo' placeholder='Enter Your Mobile Number'/>
            
            <label htmlFor='dateOfBirth' >*Enter DOB DD-MM-YYYY</label>
            <input 
              onChange={handleInputs} value={data.dateOfBirth}
              type="text" 
              id='dateOfBirth' 
              name='dateOfBirth' 
              onFocus={(e) => e.target.type='date'} 
              onBlur={(e) => !e.target.value && (e.target.type='text')} 
              placeholder='Enter Your Date of Birth' />
            <div>
              <button onClick={goPrevious}>Go Previous</button>
              <button onClick={goNext}>Go Next</button>
            </div>
          </form>
        )
      }
      {
        step === 4 && (
          <form>
            <label htmlFor='message' >Write Your Message</label>
            <textarea onChange={handleInputs} value={data.message} type='text' name='message' placeholder='Write your Message' ></textarea>
            <div>
              <button onClick={goPrevious}>Go Previous</button>
            </div>
            <button onClick={(e) => handleSubmit(e)} type='submit'>Submit Form</button>
            <p style={{textAlign: 'center'}} hidden>Form Submitted!</p>
          </form>
        )
      }
    </main>
  )
}

export default App