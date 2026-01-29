import React, { useState } from 'react'
import {Card, CardBody} from "@heroui/react";
import {Form, Input, Button} from "@heroui/react";
import Show from './Show';

const FirstCard = () => {
  const [data,setdata] = useState('')     
  const [drill, setdrill] = useState([])

  const onSubmit = (e) => {
    e.preventDefault();
    const a=[...drill];
    a.push(data);
    setdrill(a);
    //console.log(drill);
    setdata('');
  }
   
   
  return (
    <div className="full h-full w-screen bg-red-500 p-3">
    <Card className='lg:h-1/3 lg:w-1/4 h/4 w-1/2 bg-amber-300'>
  <CardBody >
    <Form className='flex-row gap-2'>
      Text:-<Input
        isRequired
        labelPlacement="outside"
        placeholder="Enter your Topic "
        type="text"
        value={data}
        onChange={(elem)=>(
         setdata(elem.target.value)
        )}
      />
      <div className="btn">
        <Button type="submit" color='success' variant='shadow'   
        className='text-amber-50'
        onClick={onSubmit}
        >Submit</Button>
      </div>
      
    </Form>
  </CardBody>
    </Card>
   <div className="box pt-4">
      <Show data={drill} />
   </div>
  
     
</div>
  )
}

export default FirstCard
